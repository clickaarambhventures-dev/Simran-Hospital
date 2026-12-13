import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Newspaper,
  Plus,
  Trash2,
} from 'lucide-react';
import { SimranLogo } from '../components/SimranLogo';
import { BlogPost, NewsItem } from '../data/news';
import {
  addBlogPost,
  addNewsItem,
  deleteCustomBlogPost,
  deleteCustomNewsItem,
  getBlogPosts,
  getNewsItems,
} from '../utils/newsStorage';

export const NewsPortalPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'news' | 'blogs'>('news');
  const [newsList, setNewsList] = useState<NewsItem[]>(() => getNewsItems());
  const [blogList, setBlogList] = useState<BlogPost[]>(() => getBlogPosts());
  const [toast, setToast] = useState('');

  // News form
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCategory, setNewsCategory] = useState('Hospital Update');
  const [newsLocation, setNewsLocation] = useState('Simran Hospital, Barauni');
  const [newsSummary, setNewsSummary] = useState('');

  // Blog form
  const [blogTitle, setBlogTitle] = useState('');
  const [blogCategory, setBlogCategory] = useState('General Healthcare');
  const [blogAuthor, setBlogAuthor] = useState('Simran Hospital Medical Desk');
  const [blogExcerpt, setBlogExcerpt] = useState('');

  useEffect(() => {
    const sync = () => {
      setNewsList(getNewsItems());
      setBlogList(getBlogPosts());
    };
    window.addEventListener('simran-news-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('simran-news-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handlePublishNews = (e: React.FormEvent) => {
    e.preventDefault();
    const todayLabel = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    addNewsItem({
      type: 'news',
      title: newsTitle,
      date: todayLabel,
      category: newsCategory,
      summary: newsSummary,
      fullContent: newsSummary,
      location: newsLocation,
      imageTheme: 'camp',
    });
    setNewsTitle('');
    setNewsSummary('');
    showToast('Published news update to main website.');
  };

  const handlePublishBlog = (e: React.FormEvent) => {
    e.preventDefault();
    const todayLabel = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    addBlogPost({
      title: blogTitle,
      date: todayLabel,
      author: blogAuthor,
      readTime: '3 min read',
      category: blogCategory,
      excerpt: blogExcerpt,
      content: blogExcerpt,
    });
    setBlogTitle('');
    setBlogExcerpt('');
    showToast('Published health blog article to main website.');
  };

  return (
    <div className="min-h-screen bg-[#f4faf5] flex flex-col">
      {/* Standalone Window Header */}
      <header className="bg-white border-b border-black/8 sticky top-0 z-30">
        <div className="max-w-[1240px] mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SimranLogo compact />
            <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[#006c28]/10 text-[#006c28] text-xs font-bold">
              News &amp; Media Window
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/news-and-media"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-black/10 text-xs font-bold text-[#004448] hover:border-[#006c28]"
            >
              View Public News Page <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/"
              className="px-4 py-2 rounded-full bg-[#006c28] text-white text-xs font-bold hover:bg-[#004448]"
            >
              Main Website
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 py-8 sm:py-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#004448]">
              Simran Hospital — News &amp; Media Publishing Window
            </h1>
            <p className="text-xs text-[#666666] mt-0.5">
              Publish announcements, health camp updates, or medical articles — synced live to the main website.
            </p>
          </div>

          <div className="inline-flex bg-white p-1 rounded-full border border-black/8">
            <button
              type="button"
              onClick={() => setActiveTab('news')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                activeTab === 'news' ? 'bg-[#006c28] text-white' : 'text-[#666666]'
              }`}
            >
              News &amp; Events ({newsList.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('blogs')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                activeTab === 'blogs' ? 'bg-[#006c28] text-white' : 'text-[#666666]'
              }`}
            >
              Health Blogs ({blogList.length})
            </button>
          </div>
        </div>

        {toast && (
          <div className="bg-white border border-[#006c28]/30 rounded-2xl px-4 py-3 flex items-center gap-2 text-xs font-bold text-[#006c28] shadow-sm">
            <CheckCircle2 className="w-4 h-4" />
            {toast}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Publish Form */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-black/6 p-6 shadow-2xs">
            {activeTab === 'news' ? (
              <form onSubmit={handlePublishNews} className="space-y-4">
                <h2 className="text-base font-bold text-[#004448] flex items-center gap-2">
                  <Newspaper className="w-5 h-5 text-[#006c28]" />
                  Publish News / Event
                </h2>
                <div>
                  <label className="block text-xs font-bold text-[#004448] mb-1">
                    Headline *
                  </label>
                  <input
                    type="text"
                    required
                    value={newsTitle}
                    onChange={(e) => setNewsTitle(e.target.value)}
                    placeholder="e.g. Free Health Screening Camp this Sunday"
                    className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#004448] mb-1">
                      Category
                    </label>
                    <input
                      type="text"
                      value={newsCategory}
                      onChange={(e) => setNewsCategory(e.target.value)}
                      className="w-full border border-black/10 rounded-xl px-3 py-2 text-xs bg-[#f8fafb]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#004448] mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      value={newsLocation}
                      onChange={(e) => setNewsLocation(e.target.value)}
                      className="w-full border border-black/10 rounded-xl px-3 py-2 text-xs bg-[#f8fafb]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#004448] mb-1">
                    Announcement Details *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={newsSummary}
                    onChange={(e) => setNewsSummary(e.target.value)}
                    placeholder="Write details for patients & visitors..."
                    className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#006c28] hover:bg-[#004448] text-white text-xs font-bold uppercase inline-flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Publish News Update
                </button>
              </form>
            ) : (
              <form onSubmit={handlePublishBlog} className="space-y-4">
                <h2 className="text-base font-bold text-[#004448] flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#006c28]" />
                  Publish Health Article
                </h2>
                <div>
                  <label className="block text-xs font-bold text-[#004448] mb-1">
                    Article Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={blogTitle}
                    onChange={(e) => setBlogTitle(e.target.value)}
                    placeholder="e.g. Seasonal Hydration & Fever Prevention"
                    className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#004448] mb-1">
                      Department
                    </label>
                    <input
                      type="text"
                      value={blogCategory}
                      onChange={(e) => setBlogCategory(e.target.value)}
                      className="w-full border border-black/10 rounded-xl px-3 py-2 text-xs bg-[#f8fafb]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#004448] mb-1">
                      Author
                    </label>
                    <input
                      type="text"
                      value={blogAuthor}
                      onChange={(e) => setBlogAuthor(e.target.value)}
                      className="w-full border border-black/10 rounded-xl px-3 py-2 text-xs bg-[#f8fafb]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#004448] mb-1">
                    Article Content *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={blogExcerpt}
                    onChange={(e) => setBlogExcerpt(e.target.value)}
                    placeholder="Write patient health advice..."
                    className="w-full border border-black/10 rounded-xl px-3.5 py-2.5 text-sm bg-[#f8fafb]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#006c28] hover:bg-[#004448] text-white text-xs font-bold uppercase inline-flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Publish Blog Article
                </button>
              </form>
            )}
          </div>

          {/* Live Feed */}
          <div className="lg:col-span-7 space-y-3.5">
            {activeTab === 'news'
              ? newsList.map((n) => (
                  <div
                    key={n.id}
                    className="bg-white rounded-2xl border border-black/6 p-5 flex items-start justify-between gap-4 shadow-2xs"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-[11px] font-bold">
                        <span className="text-[#006c28] uppercase">{n.category}</span>
                        <span className="text-[#868686] inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {n.date}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#004448]">{n.title}</h3>
                      <p className="text-xs text-[#666666] leading-relaxed">{n.summary}</p>
                    </div>
                    {n.id.startsWith('news-') && (
                      <button
                        type="button"
                        onClick={() => deleteCustomNewsItem(n.id)}
                        title="Delete custom post"
                        className="p-2 rounded-full bg-[#f1f1f1] text-[#666666] hover:text-[#e53d34] shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))
              : blogList.map((b) => (
                  <div
                    key={b.id}
                    className="bg-white rounded-2xl border border-black/6 p-5 flex items-start justify-between gap-4 shadow-2xs"
                  >
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-[#006c28] uppercase">
                        {b.category} • {b.date}
                      </span>
                      <h3 className="text-sm font-bold text-[#004448]">{b.title}</h3>
                      <p className="text-xs text-[#666666] leading-relaxed">{b.excerpt}</p>
                    </div>
                    {b.id.startsWith('blog-') && (
                      <button
                        type="button"
                        onClick={() => deleteCustomBlogPost(b.id)}
                        title="Delete custom article"
                        className="p-2 rounded-full bg-[#f1f1f1] text-[#666666] hover:text-[#e53d34] shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
          </div>
        </div>
      </main>
    </div>
  );
};
