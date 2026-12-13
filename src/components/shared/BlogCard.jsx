import './BlogCard.css';

const images = import.meta.glob('../../assets/images/*.jpg', {
  eager: true,
  import: 'default',
});

function resolveImage(filename) {
  const match = Object.entries(images).find(([path]) => path.endsWith(filename));
  return match ? match[1] : undefined;
}

export default function BlogCard({ post }) {
  return (
    <a
      className="blog-card"
      href={`https://himon.framer.website/blog/${post.slug}`}
      target="_blank"
      rel="noreferrer"
    >
      <div className="blog-card__image">
        <img src={resolveImage(post.image)} alt={post.title} />
      </div>
      <span className="eyebrow">{post.category}</span>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <span className="blog-card__link">Read more →</span>
    </a>
  );
}
