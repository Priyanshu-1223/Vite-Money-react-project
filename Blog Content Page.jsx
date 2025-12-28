import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';

const Blog = () => {
  // Mock blog posts - will be replaced with real content management later
  const blogPosts = [
    {
      id: 1,
      title: '10 Apps That Actually Help Teens Save Money',
      excerpt: 'Discover the best mobile apps for budgeting, saving, and earning cashback as a teenager. All free or affordable options!',
      category: 'Tools',
      readTime: '5 min read',
      date: 'August 10, 2025',
      featured: true
    },
    {
      id: 2,
      title: 'How I Saved $2,000 in One Year as a High School Student',
      excerpt: 'Real story from a teen who saved over $2,000 while still having fun. Learn the exact strategies that worked.',
      category: 'Success Story',
      readTime: '7 min read',
      date: 'August 8, 2025',
      featured: true
    },
    {
      id: 3,
      title: 'Summer Job Guide: Best Opportunities for Teens 2025',
      excerpt: 'Complete guide to finding summer jobs, including online opportunities, local gigs, and how to apply successfully.',
      category: 'Earning',
      readTime: '10 min read',
      date: 'August 5, 2025',
      featured: false
    },
    {
      id: 4,
      title: 'Teen Budget Template: Free Download and Guide',
      excerpt: 'Get our free budget template designed specifically for teens. Includes step-by-step instructions.',
      category: 'Budgeting',
      readTime: '4 min read',
      date: 'August 3, 2025',
      featured: false
    },
    {
      id: 5,
      title: 'The Psychology of Saving: Why Teens Struggle with Money',
      excerpt: 'Understanding why saving is hard and proven techniques to overcome common psychological barriers.',
      category: 'Psychology',
      readTime: '8 min read',
      date: 'August 1, 2025',
      featured: false
    },
    {
      id: 6,
      title: '5 Side Hustles You Can Start This Weekend',
      excerpt: 'Quick-start side hustles that require minimal investment. Perfect for teens wanting to earn extra cash fast.',
      category: 'Earning',
      readTime: '6 min read',
      date: 'July 28, 2025',
      featured: false
    }
  ];

  const categories = ['All', 'Saving', 'Earning', 'Budgeting', 'Tools', 'Success Story'];

  return (
    <div style={{ paddingTop: '7rem' }}>
      {/* Hero Section */}
      <section className="py-12 md:py-20" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <BookOpen className="w-16 h-16 mx-auto mb-6" style={{ color: 'var(--accent-strong)' }} />
            <h1 className="heading-1 mb-6">Money Blog for Teens</h1>
            <p className="body-large" style={{ color: 'var(--text-secondary)' }}>
              Real stories, practical tips, and expert advice to help you master your money. Updated weekly with fresh content!
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8" style={{ background: 'var(--bg-page)' }}>
        <div className="container">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  index === 0 ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-12">
        <div className="container">
          <h2 className="heading-2 mb-8">Featured Articles</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {blogPosts.filter(post => post.featured).map((post) => (
              <article key={post.id} className="content-card group">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-sm font-medium" style={{ backgroundColor: 'var(--accent-wash)', color: 'var(--accent-text)' }}>
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                    <Clock className="w-4 h-4" />
                    <span className="body-small">{post.readTime}</span>
                  </div>
                </div>
                <h3 className="heading-3 mb-3 group-hover:text-green-600 transition-colors">{post.title}</h3>
                <p className="body-medium mb-4" style={{ color: 'var(--text-secondary)' }}>
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="body-small" style={{ color: 'var(--text-muted)' }}>{post.date}</span>
                  <Link to={`/blog/${post.id}`} className="flex items-center font-medium" style={{ color: 'var(--accent-text)' }}>
                    Read more
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-12" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <h2 className="heading-2 mb-8">Recent Articles</h2>
          <div className="content-grid">
            {blogPosts.filter(post => !post.featured).map((post) => (
              <article key={post.id} className="content-card group">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-sm font-medium" style={{ backgroundColor: 'var(--accent-wash)', color: 'var(--accent-text)' }}>
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                    <Clock className="w-4 h-4" />
                    <span className="body-small">{post.readTime}</span>
                  </div>
                </div>
                <h3 className="heading-3 mb-3 group-hover:text-green-600 transition-colors">{post.title}</h3>
                <p className="body-medium mb-4" style={{ color: 'var(--text-secondary)' }}>
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="body-small" style={{ color: 'var(--text-muted)' }}>{post.date}</span>
                  <Link to={`/blog/${post.id}`} className="flex items-center font-medium" style={{ color: 'var(--accent-text)' }}>
                    Read more
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto bg-white border border-gray-200 rounded-2xl p-8 md:p-12 shadow-lg text-center">
            <h2 className="heading-2 mb-4">Never Miss a Post</h2>
            <p className="body-large mb-6" style={{ color: 'var(--text-secondary)' }}>
              Get weekly money tips and new articles delivered to your inbox. No spam, unsubscribe anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-400"
                style={{ color: 'var(--text-body)' }}
              />
              <button className="btn-primary">
                Subscribe
              </button>
            </div>
            <p className="body-small mt-3" style={{ color: 'var(--text-muted)' }}>
              Join 1,000+ teens already learning smart money habits
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;