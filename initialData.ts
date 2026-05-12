import { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Article } from '../types';

interface SEOHeadProps {
  article?: Article;
  pageTitle?: string;
  pageDescription?: string;
  pageKeywords?: string;
}

/**
 * Dynamically updates <title> and <meta> tags in <head>.
 * Falls back to global SEO settings when article-specific data is missing.
 */
export default function SEOHead({ article, pageTitle, pageDescription, pageKeywords }: SEOHeadProps) {
  const { state } = useApp();
  const g = state.globalSEO;
  const s = state.settings;

  useEffect(() => {
    // ── TITLE ──
    let title = g.siteTitle || s.siteName || 'Ayb Economy';
    if (article) {
      title = article.seoTitle || article.title || title;
      if (!article.seoTitle) {
        title = title + ' | ' + (s.siteName || 'Ayb Economy');
      }
    } else if (pageTitle) {
      title = pageTitle + ' | ' + (s.siteName || 'Ayb Economy');
    }
    document.title = title;

    // ── DESCRIPTION ──
    let desc = g.siteDescription || s.siteDescription || '';
    if (article) {
      desc = article.seoDescription || article.excerpt || desc;
    } else if (pageDescription) {
      desc = pageDescription;
    }
    setMeta('description', desc);

    // ── KEYWORDS ──
    let kw = g.globalKeywords || '';
    if (article) {
      kw = article.seoKeywords || article.tags?.join(', ') || kw;
    } else if (pageKeywords) {
      kw = pageKeywords;
    }
    setMeta('keywords', kw);

    // ── OG TAGS ──
    setMeta('og:title', title);
    setMeta('og:description', desc);
    setMeta('og:type', article ? 'article' : 'website');
    if (article?.coverImage) setMeta('og:image', article.coverImage);

    // ── CANONICAL ──
    let canonical = window.location.href.split('?')[0].split('#')[0];
    setLink('canonical', canonical);

    // ── FAVICON ──
    if (g.favicon) {
      setLink('icon', g.favicon);
    }

    // Cleanup
    return () => {
      // no-op, meta tags are replaced not removed
    };
  }, [article?.id, pageTitle]);

  return null; // This component renders nothing visually
}

function setMeta(name: string, content: string) {
  if (!content) return;
  // Try attribute="name" first, then attribute="property" (for OG)
  let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
  if (!el) el = document.querySelector(`meta[property="${name}"]`) as HTMLMetaElement | null;
  if (el) {
    el.setAttribute('content', content);
  } else {
    const attr = name.startsWith('og:') ? 'property' : 'name';
    const meta = document.createElement('meta');
    meta.setAttribute(attr, name);
    meta.setAttribute('content', content);
    document.head.appendChild(meta);
  }
}

function setLink(rel: string, href: string) {
  if (!href) return;
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (el) {
    el.setAttribute('href', href);
  } else {
    const link = document.createElement('link');
    link.setAttribute('rel', rel);
    link.setAttribute('href', href);
    document.head.appendChild(link);
  }
}
