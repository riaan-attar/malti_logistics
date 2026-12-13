// Plain DOM replacements for what Framer's runtime scripts did on the page.
import { useEffect } from 'react';
import config from './appear.json';
import effects from './effects.json';

const transformOf = (s) =>
  `translate(${s.x ?? 0}px, ${s.y ?? 0}px) scale(${s.scale ?? 1}) rotate(${s.rotate ?? 0}deg)`;

/* Page-load animations (values taken from the site's own settings). */
function playAppear() {
  const active = config.breakpoints.filter((b) => window.matchMedia(b.mediaQuery).matches).map((b) => b.hash);
  document.querySelectorAll('[data-framer-appear-id]').forEach((el) => {
    const variants = config.animations[el.dataset.framerAppearId];
    if (!variants) return;
    const hash = active.find((h) => variants[h]);
    const { initial, animate } = variants[hash] ?? variants.default ?? {};
    if (!initial || !animate) return;
    const t = animate.transition ?? {};
    el.style.opacity = animate.opacity;
    el.style.transform = 'none';
    el.animate(
      [
        { opacity: initial.opacity, transform: transformOf(initial) },
        { opacity: animate.opacity, transform: transformOf(animate) },
      ],
      {
        duration: (t.duration ?? 0.8) * 1000,
        delay: (t.delay ?? 0) * 1000,
        easing: t.ease ? `cubic-bezier(${t.ease.join(',')})` : 'cubic-bezier(.22,1,.36,1)',
        fill: 'backwards',
      },
    );
  });
}

const EASE = 'cubic-bezier(.22,1,.36,1)'; // stands in for Framer's bounce-free spring
const easing = (ease) => (ease ? `cubic-bezier(${ease.join(',')})` : EASE);
const byClass = (table) =>
  Object.entries(table).flatMap(([cls, cfg]) => [...document.querySelectorAll(`#main .${cls}`)].map((el) => [el, cfg]));
const isHidden = (el) => el.style.opacity === '0' || el.style.opacity === '0.001';
// Keep centring such as translate(-50%, -50%); drop the pixel offsets the animation starts from.
const settled = (transform) => transform.match(/translate[XY]?\([^)]*%[^)]*\)/g)?.join(' ') ?? 'none';

function onView(el, threshold, run) {
  const io = new IntersectionObserver(
    ([entry]) => {
      // Elements taller than the screen can never reach a high ratio.
      const tall = entry.intersectionRect.height >= window.innerHeight * 0.5;
      if (!entry.isIntersecting || (entry.intersectionRatio < threshold - 0.01 && !tall)) return;
      io.disconnect();
      run();
    },
    { threshold: [0, threshold] },
  );
  io.observe(el);
  return () => io.disconnect();
}

function show(el, from, { duration, delay = 0, ease }) {
  el.style.opacity = '1';
  // Scroll-linked elements own their transform, so only the separate `translate` property is animated.
  if (!el.dataset.scrub) el.style.transform = settled(el.style.transform);
  el.animate(
    [
      { opacity: 0, translate: `${from.x ?? 0}px ${from.y ?? 0}px` },
      { opacity: 1, translate: '0px 0px' },
    ],
    { duration: duration * 1000, delay: delay * 1000, easing: easing(ease), fill: 'backwards' },
  );
}

/* Fade/slide-in of blocks, per element settings. */
function reveals() {
  const offs = byClass(effects.appear).map(([el, cfg]) => {
    const target = isHidden(el) ? el : null;
    return target && onView(target, cfg.threshold, () => show(target, cfg, cfg));
  });
  return () => offs.forEach((off) => off?.());
}

/* Headings and paragraphs appear one rendered line at a time. */
function textLines() {
  const narrow = window.matchMedia('(max-width: 1199.98px)').matches;
  const blocks = new Map();
  document.querySelectorAll('#main [data-framer-component-type="RichTextContainer"] span[style]').forEach((span) => {
    if (!isHidden(span)) return;
    const box = span.closest('[data-framer-component-type="RichTextContainer"]');
    if (!blocks.has(box)) blocks.set(box, []);
    blocks.get(box).push(span);
  });
  const fallback = { y: 12, start: 0, gap: 0.1, duration: 0.5, ease: [0.13, 0.29, 0.56, 1], threshold: 0.5 };
  const offs = [...blocks].map(([box, spans]) => {
    const cls = Object.keys(effects.text).find((c) => box.classList.contains(c));
    let cfg = effects.text[cls] ?? fallback;
    if (narrow && cfg.narrow) cfg = cfg.narrow;
    return onView(box, cfg.threshold, () => {
      let line = -1;
      let lineBottom = -Infinity;
      // Measure before touching styles so every letter uses its starting position.
      const rows = spans.map((span) => {
        const { top, height } = span.getBoundingClientRect();
        if (top > lineBottom - height / 2) {
          line += 1;
          lineBottom = top + height;
        }
        return line;
      });
      spans.forEach((span, i) =>
        show(span, { y: cfg.y }, { duration: cfg.duration, ease: cfg.ease, delay: cfg.start + rows[i] * cfg.gap }),
      );
    });
  });
  return () => offs.forEach((off) => off());
}

/* Endlessly repeating arrows, dots and circles. */
function loops() {
  const running = byClass(effects.loop).map(([el, c]) =>
    el.animate(
      [
        { transform: 'translate(0px, 0px) rotate(0deg) scale(1)' },
        { transform: `translate(${c.x}px, ${c.y}px) rotate(${c.rotate}deg) scale(${c.scale})` },
      ],
      {
        duration: c.duration * 1000,
        delay: c.delay * 1000,
        easing: easing(c.ease),
        iterations: Infinity,
        direction: c.mirror ? 'alternate' : 'normal',
        composite: 'add',
      },
    ),
  );
  return () => running.forEach((a) => a.cancel());
}

/* Parallax and the transforms that follow the scroll position. */
function scrollEffects() {
  const clamp = (n) => Math.min(1, Math.max(0, n));
  const mix = (a, b, t) => a + (b - a) * t;
  const layers = byClass(effects.parallax);
  const scrubbed = byClass(effects.scrub).map(([el, cfg]) => ({
    el,
    ...cfg,
    base: settled(el.style.transform),
    shift: 0,
  }));
  scrubbed.forEach(({ el }) => (el.dataset.scrub = 'true'));
  let frame = 0;
  const update = () => {
    frame = 0;
    const vh = window.innerHeight;
    layers.forEach(([el, speed]) => {
      el.style.transform = `translateY(${window.scrollY * (1 - speed / 100)}px)`;
    });
    scrubbed.forEach((item) => {
      const { el, keys, refs, base } = item;
      if (!el.offsetParent) return;
      // How far each step has progressed, from 0 to 1.
      const progress = refs
        ? refs.map((ref) => {
            const mark = ref.startsWith('.') ? document.querySelector(ref) : document.getElementById(ref);
            if (!mark) return 0;
            const { top, height } = mark.getBoundingClientRect();
            if (ref === 'change-header-to-white-bg') return clamp(window.scrollY / (vh * 0.5));
            if (ref.startsWith('.')) return clamp((vh * 0.5 - top) / height);
            return clamp((vh - top) / Math.min(height || vh, vh));
          })
        : [null];
      if (!refs) {
        const rect = el.getBoundingClientRect();
        const top = rect.top - item.shift;
        progress[0] = clamp((vh - top) / (vh / 2 + rect.height / 2));
      }
      const state = { ...keys[0] };
      progress.forEach((t, i) => {
        const next = keys[i + 1];
        if (next) Object.keys(state).forEach((k) => (state[k] = mix(state[k], next[k], t)));
      });
      item.shift = state.y;
      el.style.opacity = state.opacity;
      el.style.transform = `${base === 'none' ? '' : base} translate(${state.x}px, ${state.y}px) scale(${state.scale}) rotateX(${state.rotateX}deg)`;
    });
  };
  const queue = () => {
    frame ||= requestAnimationFrame(update);
  };
  update();
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', queue);
    window.removeEventListener('resize', queue);
  };
}

/* Infinite horizontal tickers. */
function tickers() {
  const cleanups = [];
  document.querySelectorAll('#main li.ticker-item:first-child').forEach((first) => {
    const list = first.parentElement;
    const items = [...list.children];
    const clones = items.map((li) => {
      const copy = li.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      list.appendChild(copy);
      return copy;
    });
    items.concat(clones).forEach((li) => (li.style.transform = 'none'));
    list.style.opacity = '1';
    let offset = 0;
    let last;
    let frame = requestAnimationFrame(function step(now) {
      const period = clones[0].offsetLeft - items[0].offsetLeft;
      if (period > 0 && last) offset = (offset + ((now - last) / 1000) * 80) % period;
      last = now;
      list.style.transform = `translateX(${-offset}px)`;
      frame = requestAnimationFrame(step);
    });
    cleanups.push(() => {
      cancelAnimationFrame(frame);
      clones.forEach((c) => c.remove());
    });
  });
  return () => cleanups.forEach((fn) => fn());
}

/* "145 .K" counter: 80 to 145, one step every 40 ms. */
function counters() {
  const cleanups = [];
  document.querySelectorAll('#main span + span + span').forEach((suffix) => {
    if (suffix.textContent !== '.K') return;
    const number = suffix.previousElementSibling;
    let value = 80;
    let timer;
    number.textContent = value;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      timer = setInterval(() => {
        number.textContent = ++value;
        if (value >= 145) clearInterval(timer);
      }, 40);
    });
    io.observe(number);
    cleanups.push(() => {
      io.disconnect();
      clearInterval(timer);
    });
  });
  return () => cleanups.forEach((fn) => fn());
}

/* Large quotes that light up word by word as you scroll. */
function textReveal() {
  const blocks = [...document.querySelectorAll('#main [data-tr-text]')].map((el) => {
    const text = el.textContent;
    el.replaceChildren(
      ...text.split(/(\s+)/).map((part) => {
        if (!part.trim()) return document.createTextNode(part);
        const span = document.createElement('span');
        span.textContent = part;
        return span;
      }),
    );
    return { el, text, words: el.querySelectorAll('span') };
  });
  const update = () => {
    blocks.forEach(({ el, words }) => {
      const { top, height } = el.getBoundingClientRect();
      const progress = (window.innerHeight * 0.85 - top) / (height + window.innerHeight * 0.35);
      words.forEach((w, i) => (w.style.opacity = i / words.length < progress ? '1' : '0.3'));
    });
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
  return () => {
    window.removeEventListener('scroll', update);
    blocks.forEach(({ el, text }) => (el.textContent = text));
  };
}

/* Desktop header: transparent over the hero, hides on scroll down. Phone header: menu. */
function header() {
  const desktop = document.querySelector('header[data-framer-name="Desktop - White background"]');
  const trigger = [...document.querySelectorAll('[data-framer-name="Trigger change header to white BG"]')];
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    const mark = trigger.find((t) => t.offsetParent);
    const limit = mark ? mark.getBoundingClientRect().top + y : window.innerHeight;
    desktop?.toggleAttribute('data-top', y + 80 < limit);
    document.querySelectorAll('.framer-1bdoi7c-container').forEach((box) => {
      box.style.transition = 'transform .4s';
      box.style.transform = y > lastY && y > 80 && !box.querySelector('.framer-v-9bc7rz') ? 'translateY(-100%)' : 'none';
    });
    lastY = y;
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const added = new Map();
  const close = (head) => {
    added.get(head)?.forEach((n) => n.remove());
    added.delete(head);
    head.classList.replace('framer-v-9bc7rz', 'framer-v-uljjam');
  };
  const onClick = (e) => {
    const button = e.target.closest('header button[data-framer-name="Open"]');
    if (!button || !desktop) return;
    const head = button.closest('header');
    if (added.has(head)) return close(head);
    const nodes = ['nav', '[data-framer-name="Contact"].framer-g3klem-container'].map((sel) => desktop.querySelector(sel).cloneNode(true));
    nodes.forEach((n) => n.querySelectorAll('[style]').forEach((el) => {
      if (el.dataset.framerName === 'DOT') return;
      el.style.opacity = '1';
      el.style.transform = 'none';
    }));
    head.querySelector('.framer-1rbkkgx').append(...nodes);
    head.classList.replace('framer-v-uljjam', 'framer-v-9bc7rz');
    added.set(head, nodes);
  };
  document.addEventListener('click', onClick);
  return () => {
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('click', onClick);
    [...added.keys()].forEach(close);
  };
}

/* Framer's hover styles are keyed on a "hover" class. */
function hover() {
  const toggle = (on) => (e) => e.currentTarget.classList.toggle('hover', on);
  const enter = toggle(true);
  const leave = toggle(false);
  const nodes = document.querySelectorAll('#main [data-highlight]');
  nodes.forEach((n) => {
    n.addEventListener('mouseenter', enter);
    n.addEventListener('mouseleave', leave);
  });
  return () => nodes.forEach((n) => {
    n.removeEventListener('mouseenter', enter);
    n.removeEventListener('mouseleave', leave);
  });
}

export default function useFramerBehaviors() {
  useEffect(() => {
    playAppear();
    const cleanups = [reveals(), textLines(), loops(), scrollEffects(), tickers(), counters(), textReveal(), header(), hover()];
    return () => cleanups.forEach((fn) => fn());
  }, []);
}
