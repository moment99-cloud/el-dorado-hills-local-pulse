
import React from 'react';
import type { NewsItem } from '../types';
import { LinkIcon } from './Icons';

interface NewsCardProps {
  newsItem: NewsItem;
}

const NewsCard: React.FC<NewsCardProps> = ({ newsItem }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 transition-shadow duration-300 hover:shadow-xl">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{newsItem.title}</h3>
      <p className="text-slate-600 dark:text-slate-400 mb-4">{newsItem.summary}</p>
      <div className="flex items-center text-sm">
        <LinkIcon className="w-5 h-5 mr-2 text-indigo-500" />
        <a 
          href={newsItem.source} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-indigo-600 dark:text-indigo-400 hover:underline break-all"
        >
          Read More
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
