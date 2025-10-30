
import React from 'react';
import type { AppData } from '../types';
import EventCard from './EventCard';
import NewsCard from './NewsCard';
import SourceList from './SourceList';
import { InfoIcon } from './Icons';

interface ResultsDisplayProps {
  data: AppData;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ data }) => {
  const { summary, events, news, sources } = data;

  return (
    <div className="space-y-12 animate-fade-in">
      <section>
        <div className="bg-indigo-50 dark:bg-slate-800 border border-indigo-200 dark:border-slate-700 p-6 rounded-xl shadow-sm">
           <div className="flex items-start">
            <InfoIcon className="w-6 h-6 text-indigo-500 dark:text-indigo-400 mr-4 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">The Pulse of El Dorado Hills</h2>
              <p className="text-slate-600 dark:text-slate-300 italic">
                "{summary}"
              </p>
            </div>
          </div>
        </div>
      </section>

      {events.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white border-b-2 border-indigo-500 pb-2">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((event, index) => (
              <EventCard key={index} event={event} />
            ))}
          </div>
        </section>
      )}

      {news.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white border-b-2 border-indigo-500 pb-2">Local News</h2>
          <div className="space-y-6">
            {news.map((newsItem, index) => (
              <NewsCard key={index} newsItem={newsItem} />
            ))}
          </div>
        </section>
      )}

      {sources.length > 0 && (
         <SourceList sources={sources} />
      )}
    </div>
  );
};

export default ResultsDisplay;
