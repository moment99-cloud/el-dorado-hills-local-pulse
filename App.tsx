import React, { useState, useCallback } from 'react';
import { fetchLocalNews } from './services/geminiService';
import type { AppData } from './types';
import Header from './components/Header';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorDisplay from './components/ErrorDisplay';
import NewsletterDisplay from './components/NewsletterDisplay';
import { SparklesIcon } from './components/Icons';

const App: React.FC = () => {
  const [data, setData] = useState<AppData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setData(null);
    try {
      const result = await fetchLocalNews();
      setData(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center p-12">
           <div className="inline-flex items-center justify-center px-8 py-4 bg-indigo-600 text-white font-bold rounded-lg shadow-lg">
             <LoadingSpinner />
             <span>Fetching Local Pulse...</span>
           </div>
        </div>
      );
    }
    if (error) {
       return (
        <div className="max-w-4xl mx-auto p-4">
            <ErrorDisplay message={error} />
        </div>
       );
    }
    if (data) {
      return <NewsletterDisplay data={data} />;
    }
    return (
      <div className="max-w-4xl mx-auto text-center">
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
          Click the button below to generate a beautiful, up-to-the-minute newsletter on local news and events in El Dorado Hills, CA.
        </p>
        <div className="mt-8">
          <button
            onClick={handleFetch}
            disabled={isLoading}
            className="inline-flex items-center justify-center px-8 py-4 bg-indigo-600 text-white font-bold rounded-lg shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800 transition-all duration-300 disabled:bg-indigo-400 disabled:cursor-not-allowed transform hover:scale-105"
          >
            <SparklesIcon className="w-6 h-6 mr-2" />
            Generate Newsletter
          </button>
        </div>
      </div>
    );
  };


  return (
    <div className="min-h-screen font-sans text-slate-800 dark:text-slate-200">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        {renderContent()}
      </main>
      <footer className="text-center p-4 text-sm text-slate-500 dark:text-slate-400">
        <p>&copy; {new Date().getFullYear()} Local Pulse. All data is retrieved in real-time.</p>
      </footer>
    </div>
  );
};

export default App;