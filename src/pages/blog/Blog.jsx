// FILE: src/pages/blog/Blog.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../../data';
import { formatDate, formatTimeAgo } from '../../utils/formatters';

const Blog = () => {
  const categories = ['All', 'Architecture', 'Interior', 'Tech', 'Sustainability', 'Business'];
  const [activeCategory, setActiveCategory] = React.useState('All');

  const filteredPosts = activeCategory === 'All'
    ? blogPosts
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <div className="min-h-screen bg-surface py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-display font-bold text-text-base mb-4">
            Ideas that build spaces
          </h1>
          <p className="text-xl text-text-muted">
            Insights, trends, and stories from the world of design
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-white text-text-muted hover:text-text-base'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {filteredPosts.length > 0 && (
          <Link
            to={`/blog/${filteredPosts[0].slug}`}
            className="block mb-12 card-hover overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <img
                src={filteredPosts[0].coverImage}
                alt={filteredPosts[0].title}
                className="w-full h-full object-cover"
              />
              <div className="p-8 flex flex-col justify-center">
                <span className="badge badge-primary mb-3 inline-block w-fit">
                  {filteredPosts[0].category}
                </span>
                <h2 className="text-3xl font-display font-bold text-text-base mb-4">
                  {filteredPosts[0].title}
                </h2>
                <p className="text-text-muted mb-4">{filteredPosts[0].excerpt}</p>
                <div className="flex items-center gap-3">
                  <img
                    src={filteredPosts[0].authorAvatar}
                    alt={filteredPosts[0].author}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-medium text-text-base">{filteredPosts[0].author}</p>
                    <p className="text-sm text-text-muted">
                      {filteredPosts[0].readTime} min read
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.slice(1).map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="card-hover overflow-hidden"
            >
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <span className="badge badge-primary mb-3 inline-block">
                  {post.category}
                </span>
                <h3 className="text-xl font-semibold text-text-base mb-2">
                  {post.title}
                </h3>
                <p className="text-text-muted mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-text-muted">
                  <span>{post.readTime} min read</span>
                  <span>{formatTimeAgo(post.publishedAt)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
