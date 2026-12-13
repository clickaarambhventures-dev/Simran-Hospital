import { BLOG_POSTS, BlogPost, NEWS_EVENTS, NewsItem } from '../data/news';

export const NEWS_STORAGE_KEY = 'simran_demo_news';
export const BLOGS_STORAGE_KEY = 'simran_demo_blogs';

export function getNewsItems(): NewsItem[] {
  if (typeof window === 'undefined') return NEWS_EVENTS;
  try {
    const raw = window.localStorage.getItem(NEWS_STORAGE_KEY);
    if (!raw) return NEWS_EVENTS;
    const custom: NewsItem[] = JSON.parse(raw);
    return Array.isArray(custom) ? [...custom, ...NEWS_EVENTS] : NEWS_EVENTS;
  } catch {
    return NEWS_EVENTS;
  }
}

export function addNewsItem(
  item: Omit<NewsItem, 'id'>
): NewsItem {
  const newItem: NewsItem = {
    ...item,
    id: `news-${Date.now()}`,
  };
  if (typeof window !== 'undefined') {
    const raw = window.localStorage.getItem(NEWS_STORAGE_KEY);
    const existing: NewsItem[] = raw ? JSON.parse(raw) : [];
    const updated = [newItem, ...(Array.isArray(existing) ? existing : [])];
    window.localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('simran-news-updated'));
  }
  return newItem;
}

export function deleteCustomNewsItem(id: string): void {
  if (typeof window === 'undefined') return;
  const raw = window.localStorage.getItem(NEWS_STORAGE_KEY);
  if (!raw) return;
  const existing: NewsItem[] = JSON.parse(raw);
  const updated = existing.filter((i) => i.id !== id);
  window.localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new CustomEvent('simran-news-updated'));
}

export function getBlogPosts(): BlogPost[] {
  if (typeof window === 'undefined') return BLOG_POSTS;
  try {
    const raw = window.localStorage.getItem(BLOGS_STORAGE_KEY);
    if (!raw) return BLOG_POSTS;
    const custom: BlogPost[] = JSON.parse(raw);
    return Array.isArray(custom) ? [...custom, ...BLOG_POSTS] : BLOG_POSTS;
  } catch {
    return BLOG_POSTS;
  }
}

export function addBlogPost(post: Omit<BlogPost, 'id'>): BlogPost {
  const newPost: BlogPost = {
    ...post,
    id: `blog-${Date.now()}`,
  };
  if (typeof window !== 'undefined') {
    const raw = window.localStorage.getItem(BLOGS_STORAGE_KEY);
    const existing: BlogPost[] = raw ? JSON.parse(raw) : [];
    const updated = [newPost, ...(Array.isArray(existing) ? existing : [])];
    window.localStorage.setItem(BLOGS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('simran-news-updated'));
  }
  return newPost;
}

export function deleteCustomBlogPost(id: string): void {
  if (typeof window === 'undefined') return;
  const raw = window.localStorage.getItem(BLOGS_STORAGE_KEY);
  if (!raw) return;
  const existing: BlogPost[] = JSON.parse(raw);
  const updated = existing.filter((i) => i.id !== id);
  window.localStorage.setItem(BLOGS_STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new CustomEvent('simran-news-updated'));
}
