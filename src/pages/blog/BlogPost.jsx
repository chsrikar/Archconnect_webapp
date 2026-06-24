// FILE: src/pages/blog/BlogPost.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlogPostBySlug } from '../../data';
import { formatDate } from '../../utils/formatters';

const BlogPost = () => {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-text-base mb-2">Post Not Found</h2>
          <Link to="/blog" className="text-primary hover:underline">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface py-12">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/blog" className="text-primary hover:text-primary-dark mb-6 inline-block">
          ← Back to Blog
        </Link>

        <span className="badge badge-primary mb-4 inline-block">{post.category}</span>

        <h1 className="text-5xl font-display font-bold text-text-base mb-6">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 mb-8">
          <img
            src={post.authorAvatar}
            alt={post.author}
            className="w-12 h-12 rounded-full"
          />
          <div>
            <p className="font-semibold text-text-base">{post.author}</p>
            <p className="text-sm text-text-muted">
              {formatDate(post.publishedAt)} · {post.readTime} min read
            </p>
          </div>
        </div>

        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-96 object-cover rounded-lg mb-8"
        />

        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-text-muted mb-8">{post.excerpt}</p>
          <div className="text-text-base leading-relaxed whitespace-pre-line">
            {post.content}
          </div>
        </div>
      </article>
    </div>
  );
};

export default BlogPost;
