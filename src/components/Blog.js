import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaCalendar, FaClock, FaTag, FaArrowRight } from 'react-icons/fa';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogPosts();
  }, []);

  const fetchBlogPosts = async () => {
    try {
      // In production, use your actual backend URL
      // const response = await axios.get('http://localhost:5000/api/blog');
      
      // For now, using mock data
      const mockPosts = [
        {
          _id: '1',
          title: 'The Role of Technology in Modern Public Health',
          excerpt: 'How digital tools are transforming healthcare delivery and public health monitoring systems...',
          content: 'Full content here...',
          tags: ['Health Tech', 'Digital Health', 'Public Health'],
          readTime: 5,
          createdAt: '2024-01-15T10:30:00Z'
        },
        {
          _id: '2',
          title: 'Building Secure Health Data APIs with Node.js',
          excerpt: 'Best practices for creating secure and HIPAA-compliant APIs for healthcare applications...',
          content: 'Full content here...',
          tags: ['Node.js', 'Security', 'Health Data', 'API'],
          readTime: 8,
          createdAt: '2024-01-10T14:20:00Z'
        },
        {
          _id: '3',
          title: 'UX Principles for Healthcare Applications',
          excerpt: 'Designing user-friendly interfaces for healthcare professionals and patients...',
          content: 'Full content here...',
          tags: ['UX Design', 'Healthcare', 'User Experience'],
          readTime: 6,
          createdAt: '2024-01-05T09:15:00Z'
        }
      ];
      
      setPosts(mockPosts);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <section id="blog" className="blog-section">
      <div className="container">
        <div className="section-title">
          <h2>Blog & Insights</h2>
          <p>Sharing knowledge at the intersection of technology and public health</p>
        </div>

        {loading ? (
          <div className="loading">Loading articles...</div>
        ) : (
          <div className="blog-grid">
            {posts.map((post, index) => (
              <motion.article
                key={post._id}
                className="blog-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="blog-card-header">
                  <div className="blog-meta">
                    <span className="meta-item">
                      <FaCalendar /> {formatDate(post.createdAt)}
                    </span>
                    <span className="meta-item">
                      <FaClock /> {post.readTime} min read
                    </span>
                  </div>
                  <h3 className="blog-title">{post.title}</h3>
                </div>

                <div className="blog-card-body">
                  <p className="blog-excerpt">{post.excerpt}</p>
                  
                  <div className="blog-tags">
                    {post.tags.map((tag, i) => (
                      <span key={i} className="blog-tag">
                        <FaTag /> {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="blog-card-footer">
                  <button className="read-more-btn">
                    Read More <FaArrowRight />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        <div className="blog-cta">
          <p>Interested in more articles about health technology?</p>
          <button className="btn btn-primary">
            View All Articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default Blog;