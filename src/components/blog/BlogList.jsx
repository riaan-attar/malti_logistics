import { useState } from 'react';
import BlogCard from '../shared/BlogCard';
import { BLOG_POSTS } from '../../data/blogPosts';
import './BlogList.css';

const CATEGORIES = ['All', 'Company News', 'Technology', 'Market Trends'];

export default function BlogList() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts =
    activeCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  const [featuredPost, ...restPosts] =
    activeCategory === 'All' ? filteredPosts : [null, ...filteredPosts];

  return (
    <section className="blog-list">
      <div className="container">
        <div className="blog-list__filters">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={
                'blog-list__filter' +
                (activeCategory === category ? ' blog-list__filter--active' : '')
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {featuredPost && (
          <div className="blog-list__featured">
            <span className="blog-list__highlight">Highlight</span>
            <BlogCard post={featuredPost} />
          </div>
        )}

        <div className="blog-list__grid">
          {restPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
