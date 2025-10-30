import React from 'react';
import { NewspaperIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
      <div className="container mx-auto px-4 py-4 md:px-8 flex items-center justify-center">
        <NewspaperIcon className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
        <h1 className="ml-3 text-2xl md:text-3xl font-bold font-serif text-slate-900 dark:text-white tracking-tight">
          El Dorado Hills <span className="text-indigo-600 dark:text-indigo-400">Local Pulse</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;