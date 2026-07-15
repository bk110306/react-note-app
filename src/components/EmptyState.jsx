import React from 'react';

const EmptyState = ({ isSearch }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="bg-slate-100 dark:bg-slate-800 rounded-full p-6 mb-4">
        {isSearch ? (
          <svg className="w-12 h-12 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ) : (
          <svg className="w-12 h-12 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        )}
      </div>
      <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
        {isSearch ? "No matching notes found" : "No notes yet"}
      </h3>
      <p className="text-slate-500 dark:text-slate-400 max-w-sm">
        {isSearch 
          ? "Try adjusting your search query to find what you're looking for."
          : "Add a note using the form above to get started. Your notes will be saved locally."}
      </p>
    </div>
  );
};

export default EmptyState;
