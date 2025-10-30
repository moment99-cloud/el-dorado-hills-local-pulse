import React from 'react';
import type { GroundingSource } from '../types';

interface SourceListProps {
  sources: GroundingSource[];
}

const SourceList: React.FC<SourceListProps> = ({ sources }) => {
  return (
    <section className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-700">
      <h3 className="text-lg font-semibold mb-3 text-slate-600 dark:text-slate-400 font-serif">Information Sources</h3>
      <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg">
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
          This content was generated using information from the following web pages:
        </p>
        <ul className="space-y-1.5">
          {sources.map((source, index) => (
            <li key={index} className="text-xs">
              <a 
                href={source.uri} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-indigo-600 dark:text-indigo-400 hover:underline break-all"
              >
                {source.title || source.uri}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default SourceList;