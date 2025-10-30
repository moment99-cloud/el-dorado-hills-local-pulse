
import React from 'react';
import type { EventItem } from '../types';
import { CalendarIcon, LocationMarkerIcon, LinkIcon } from './Icons';

interface EventCardProps {
  event: EventItem;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{event.title}</h3>
        <p className="text-slate-600 dark:text-slate-400 mb-4">{event.summary}</p>
        <div className="space-y-3 text-sm">
          <div className="flex items-center text-slate-500 dark:text-slate-300">
            <CalendarIcon className="w-5 h-5 mr-2 text-indigo-500" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center text-slate-500 dark:text-slate-300">
            <LocationMarkerIcon className="w-5 h-5 mr-2 text-indigo-500" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center">
            <LinkIcon className="w-5 h-5 mr-2 text-indigo-500" />
            <a 
              href={event.source} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-indigo-600 dark:text-indigo-400 hover:underline break-all"
            >
              View Source
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
