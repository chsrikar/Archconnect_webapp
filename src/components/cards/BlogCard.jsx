// FILE: src/components/cards/BlogCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiClock, FiUser } from 'react-icons/fi';

const BlogCard = ({ post, index = 0, featured = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link
        to={`/blog/${post.slug}`}
        className={`card-hover group overflow-hidden flex ${featured ? 'flex-col md:flex-row' : 'flex-col'}`}
        id={`blog-card-${post.slug}`}
      >
        {/* Cover Image */}
        <div className={`overflow-hidden ${featured ? 'md:w-1/2' : ''}`}>
          <img
            src={post.coverImage}
            alt={post.title}
            className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
              featured ? 'h-64 md:h-full' : 'h-48'
            }`}
          />
        </div>

        {/* Content */}
        <div className={`flex flex-col ${featured ? 'md:w-1/2 p-6 md:p-8' : 'p-0 pt-4'}`}>
          {/* Category */}
          <span className="badge badge-primary text-xs w-fit mb-3">
            {post.category}
          </span>

          <h3 className={`font-semibold text-text-base mb-2 group-hover:text-primary transition-colors ${
            featured ? 'text-2xl' : 'text-lg'
          }`}>
            {post.title}
          </h3>

          <p className={`text-text-muted mb-4 ${featured ? 'text-base' : 'text-sm line-clamp-2'}`}>
            {post.excerpt}
          </p>

          <div className="mt-auto flex items-center justify-between text-sm text-text-muted">
            <div className="flex items-center gap-3">
              <img
                src={post.authorAvatar}
                alt={post.author}
                className="w-7 h-7 rounded-full"
              />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <FiClock size={13} />
              <span>{post.readTime} min read</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default BlogCard;
