
import React, { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Modal from '../components/ui/Modal';
import publicService from '../services/publicservice';
import { SkeletonCard } from "../components/ui/skeleton"

const BlogPage = () => {
  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    setLoading(true);
    publicService
      .getPosts(category)
      .then(setPosts)
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="min-h-screen bg-[#0B0F19]">
      <Navbar />
      <main className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-rose-500">Knowledge Base</span>
            <h1 className="text-4xl font-black text-white mt-2">IronForge Training Journal</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {['All', 'Workout', 'Nutrition', 'Recovery', 'Lifestyle'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${
                  category === cat ? 'bg-rose-600 text-white' : 'bg-white/5 text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => <SkeletonCard key={i} className="h-72" />)}
          </div>
        ) : posts.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center text-slate-400">
            No articles published in this category yet.
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {posts.map((post) => (
              <article
                key={post._id}
                onClick={() => setSelectedPost(post)}
                className="glass-card rounded-2xl overflow-hidden cursor-pointer hover:border-rose-500/40 transition group"
              >
                <img
                  src={post.image || 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80'}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-rose-400 font-semibold">
                    <span>{post.category}</span>
                    <span className="text-slate-400">{post.readTime || '5 min'}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mt-2">{post.title}</h3>
                  <p className="text-sm text-slate-400 mt-2 line-clamp-3">{post.content}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <Modal open={Boolean(selectedPost)} onClose={() => setSelectedPost(null)} title={selectedPost?.title} maxWidth="max-w-2xl">
        {selectedPost && (
          <div className="space-y-4">
            <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-60 object-cover rounded-xl" />
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="text-rose-400 font-semibold">{selectedPost.category}</span>
              <span>By {selectedPost.author?.name || 'IronForge Coach'} · {selectedPost.readTime}</span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">{selectedPost.content}</p>
          </div>
        )}
      </Modal>
      <Footer />
    </div>
  );
};

export default BlogPage;