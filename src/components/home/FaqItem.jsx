import { useState } from 'react';

// Answers come from the site's FAQ component; the static HTML only holds the questions.
const ANSWERS = {
  'What types of transportation services does Himon provide?':
    'Our AI uses predictive analytics and real-time data to optimize routes, preempt delays, and provide dynamic transit adjustments for maximum punctuality.',
  'Can I track my shipments in real time?':
    'Yes. Our dashboard provides real-time tracking, live ETAs, shipment status updates, and delivery confirmations for full visibility.',
  'What regions does Himon operate in?':
    'We operate nationwide with cross-border capabilities, covering ports, industrial zones, warehouses, and major distribution routes.',
  'How do you ensure cargo safety and on-time delivery?':
    'We use modern vehicles, trained drivers, optimized routing, and strict safety protocols to protect cargo and meet delivery timelines.',
  'How can I get a quote or start working with Himon?':
    'Simply contact our team with your shipment details, and we will provide a fast, transparent quote tailored to your logistics needs.',
};

const DARK = 'var(--token-8669b887-9863-405f-937a-d94bb40227d5, rgb(28, 28, 28))';
const MUTED = 'var(--token-f728664a-7a7b-4851-84ff-2344b5200642, rgb(74, 79, 89))';

export default function FaqItem({ question, style }) {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((v) => !v);

  return (
    <div
      className={`framer-gUEQT framer-3eVUf framer-f5dVI framer-3lc6w0 ${open ? 'framer-v-1w417ob' : 'framer-v-3lc6w0'}`}
      data-border="true"
      data-framer-name={open ? 'Desktop - Expand' : 'Desktop'}
      data-highlight="true"
      role="button"
      aria-expanded={open}
      tabIndex={0}
      style={style}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      }}
    >
      <div className="framer-kb5fvu" data-framer-name="Title">
        <div className="framer-xo7s5b" data-framer-name="Title" data-framer-component-type="RichTextContainer">
          <h3 className="framer-text framer-styles-preset-ntvdc8" data-styles-preset="AXQjY8cY9" dir="auto">
            {question}
          </h3>
        </div>
        <div className="framer-22im6g" data-framer-name="Icon Frame">
          {!open && <div className="framer-1yds53n" data-framer-name="Line 2" style={{ backgroundColor: DARK, transform: 'rotate(90deg)' }} />}
          <div className="framer-1nkj5as" data-framer-name="Line 1" style={{ backgroundColor: DARK }} />
        </div>
      </div>
      {open && (
        <div className="framer-1z05pbp faq-answer" data-framer-name="Description" data-framer-component-type="RichTextContainer">
          <p className="framer-text framer-styles-preset-c9ki3c" data-styles-preset="Wz8qfY2x2" dir="auto" style={{ '--framer-text-color': MUTED }}>
            {ANSWERS[question]}
          </p>
        </div>
      )}
    </div>
  );
}
