import React from 'react';
import type { AppData } from '../types';
import NewsletterItem from './NewsletterItem';
import SourceList from './SourceList';
import { CalendarIcon, NewsIcon, RssIcon } from './Icons';
import { generateRssFeed } from '../utils/rssGenerator';

interface NewsletterDisplayProps {
  data: AppData;
}

const NewsletterDisplay: React.FC<NewsletterDisplayProps> = ({ data }) => {
  const { summary, events, news, sources } = data;
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleDownloadRss = () => {
    const rssContent = generateRssFeed(data);
    const blob = new Blob([rssContent], { type: 'application/rss+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'local-pulse-feed.xml';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-lg shadow-xl p-6 sm:p-10 animate-fade-in">
      
      {/* Newsletter Header */}
      <header className="text-center pb-8 border-b border-slate-200 dark:border-slate-700">
        <h1 className="text-4xl font-extrabold font-serif text-slate-900 dark:text-white">El Dorado Hills Local Pulse</h1>
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
          <p className="text-slate-500 dark:text-slate-400">Your briefing for {today}</p>
          <span className="hidden sm:inline text-slate-400 dark:text-slate-600">•</span>
          <button
            onClick={handleDownloadRss}
            className="inline-flex items-center text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-800"
            title="Download RSS Feed"
            aria-label="Download RSS Feed"
          >
            <RssIcon className="w-5 h-5 mr-1.5" />
            <span>Download RSS</span>
          </button>
        </div>
      </header>
      
      {/* Introduction / The Pulse */}
      <section className="mt-8">
        <p className="text-lg text-slate-600 dark:text-slate-300 border-l-4 border-indigo-500 pl-4 italic">
          {summary}
        </p>
      </section>

      {/* Events Section */}
      {events.length > 0 && (
        <section className="mt-12">
          <h2 className="flex items-center text-3xl font-bold font-serif text-slate-800 dark:text-slate-100 mb-6">
            <CalendarIcon className="w-8 h-8 mr-3 text-indigo-500"/>
            Upcoming Events
          </h2>
          <div className="space-y-8">
            {events.map((item, index) => (
              <NewsletterItem key={`event-${index}`} item={item} />
            ))}
          </div>
        </section>
      )}

      {/* News Section */}
      {news.length > 0 && (
        <section className="mt-12">
          <h2 className="flex items-center text-3xl font-bold font-serif text-slate-800 dark:text-slate-100 mb-6">
            <NewsIcon className="w-8 h-8 mr-3 text-indigo-500"/>
            In The News
          </h2>
          <div className="space-y-8">
            {news.map((item, index) => (
              <NewsletterItem key={`news-${index}`} item={item} />
            ))}
          </div>
        </section>
      )}

      {/* Sources */}
      {sources.length > 0 && (
         <SourceList sources={sources} />
      )}
    </div>
  );
};

export default NewsletterDisplay;