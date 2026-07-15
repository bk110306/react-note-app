import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import NoteForm from './components/NoteForm';
import NoteCard from './components/NoteCard';
import EmptyState from './components/EmptyState';
import Footer from './components/Footer';
import useLocalStorage from './hooks/useLocalStorage';

function App() {
  const [notes, setNotes] = useLocalStorage('react-notes-app-data', []);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNote, setEditingNote] = useState(null);
  const [isDarkTheme, setIsDarkTheme] = useLocalStorage('react-notes-theme-dark', false);
  const [sortBy, setSortBy] = useLocalStorage('react-notes-sort', 'newest'); // 'newest' or 'oldest'

  // Apply dark mode class to html element
  useEffect(() => {
    if (isDarkTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkTheme]);

  const toggleTheme = () => setIsDarkTheme(!isDarkTheme);

  const handleSaveNote = (note) => {
    if (editingNote) {
      setNotes(notes.map((n) => (n.id === note.id ? note : n)));
      setEditingNote(null);
    } else {
      setNotes([note, ...notes]);
    }
  };

  const handleEditNote = (note) => {
    setEditingNote(note);
    // Scroll to top where form is
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const handleCancelEdit = () => {
    setEditingNote(null);
  };

  const toggleSort = () => {
    setSortBy(sortBy === 'newest' ? 'oldest' : 'newest');
  };

  const filteredNotes = notes.filter((note) => {
    const query = searchQuery.toLowerCase();
    return (
      note.title.toLowerCase().includes(query) ||
      note.description.toLowerCase().includes(query)
    );
  });

  const sortedNotes = [...filteredNotes].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return sortBy === 'newest' ? dateB - dateA : dateA - dateB;
  });

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-300 bg-background dark:bg-slate-900 text-text dark:text-slate-50">
      <Navbar toggleTheme={toggleTheme} isDarkTheme={isDarkTheme} />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-4 lg:col-start-1">
            <div className="sticky top-8">
              <NoteForm 
                onSaveNote={handleSaveNote} 
                editingNote={editingNote} 
                onCancelEdit={handleCancelEdit} 
              />
            </div>
          </div>
          
          <div className="lg:col-span-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
              
              {notes.length > 0 && (
                <button
                  onClick={toggleSort}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm whitespace-nowrap"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                  </svg>
                  Sort: {sortBy === 'newest' ? 'Newest First' : 'Oldest First'}
                </button>
              )}
            </div>

            {sortedNotes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={handleEditNote}
                    onDelete={handleDeleteNote}
                  />
                ))}
              </div>
            ) : (
              <EmptyState isSearch={searchQuery.length > 0} />
            )}
          </div>
          
        </div>
      </main>

      <Footer notesCount={notes.length} />
    </div>
  );
}

export default App;
