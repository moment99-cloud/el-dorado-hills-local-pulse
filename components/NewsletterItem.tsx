import React from 'react';
import type { DisplayItem, EventItem } from '../types';
import { CalendarIcon, LocationMarkerIcon, LinkIcon } from './Icons';

interface NewsletterItemProps {
  item: DisplayItem;
}

const NewsletterItem: React.FC<NewsletterItemProps> = ({ item }) => {
  const isEvent = (item: DisplayItem): item is EventItem => item.type === 'event';

  return (
    <article className="border-b border-slate-200 dark:border-slate-700 pb-8 last:border-b-0 last:pb-0">
      <h3 className="text-2xl font-bold font-serif text-slate-900 dark:text-white mb-2">{item.title}</h3>
      <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">{item.summary}</p>
      
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
        {isEvent(item) && (
          <>
            <div className="flex items-center">
              <CalendarIcon className="w-4 h-4 mr-1.5 text-indigo-500" />
              <span>{item.date}</span>
            </div>
            <div className="flex items-center">
              <LocationMarkerIcon className="w-4 h-4 mr-1.5 text-indigo-500" />
              <span>{item.location}</span>
            </div>
          </>
        )}
        <div className="flex items-center">
          <LinkIcon className="w-4 h-4 mr-1.5 text-indigo-500" />
          <a 
            href={item.source} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-indigo-600 dark:text-indigo-400 hover:underline break-all"
          >
            {isEvent(item) ? 'View Event Source' : 'Read More'}
          </a>
        </div>
      </div>
    </article>
  );
};

export default NewsletterItem;