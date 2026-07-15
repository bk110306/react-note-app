import React from 'react';

const Footer = ({ notesCount }) => {
  return (
    <footer className="mt-auto py-6 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          React Notes App © {new Date().getFullYear()}
        </p>
        <div className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300">
          Total Notes: {notesCount}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
