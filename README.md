# React Notes App

A modern, responsive, client-side Notes Application built to demonstrate the fundamental concepts of React. It features a clean UI designed with Tailwind CSS, supporting comprehensive CRUD operations, local storage persistence, searching, sorting, and dynamic Light/Dark mode themes.

## 🚀 Features

- **Create, Read, Update, Delete (CRUD)**: Full control over your notes.
- **Local Storage Persistence**: Notes and themes are saved in the browser's local storage.
- **Search Functionality**: Instantly filter notes by title or description.
- **Sorting**: Order your notes by Newest or Oldest.
- **Light/Dark Mode**: Built-in toggle to switch themes, persisting your preference.
- **Character Counter**: Real-time character tracking on the note description field.
- **Responsive Design**: Beautiful "mobile-first" interface adapting to all screen sizes.

## 🛠️ Tech Stack

- **React 18** (using Vite for lightning-fast bundling)
- **JavaScript (ES6+)**
- **Tailwind CSS v3** (Utility-first styling, Grid/Flexbox layouts)
- **React Hooks**: `useState`, `useEffect`, and custom `useLocalStorage`

## 📁 Project Structure

```text
src/
├── components/
│   ├── EmptyState.jsx    # Displayed when there are no notes/search results
│   ├── Footer.jsx        # App footer with dynamic notes counter
│   ├── Navbar.jsx        # Top navigation with Dark Mode toggle
│   ├── NoteCard.jsx      # Individual note component with Edit/Delete actions
│   ├── NoteForm.jsx      # Form for adding/updating notes
│   └── SearchBar.jsx     # Search input component
├── hooks/
│   └── useLocalStorage.js# Custom hook for persistent state management
├── App.jsx               # Main application logic and state orchestration
├── index.css             # Global Tailwind imports and base styles
└── main.jsx              # React entry point
```

## 💻 Getting Started

### Prerequisites

- Node.js (v16.0.0 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/bk110306/react-note-app.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd react-note-app
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```

### Running the App

Start the development server:
```bash
npm run dev
```
The app will typically be available at `http://localhost:5173`.

### Building for Production

To create a production-ready build:
```bash
npm run build
```
The optimized files will be generated in the `dist` directory.

## 💡 Key React Concepts Demonstrated

- **Component-Based Architecture**: Separation of concerns using functional components.
- **Props**: Passing state and handlers down the component tree.
- **State Management**: Using `useState` for local component state (form inputs, search).
- **Side Effects**: Using `useEffect` for DOM manipulation (Dark Mode class).
- **Custom Hooks**: Abstracting complex local storage logic into `useLocalStorage`.
- **Conditional Rendering**: Displaying empty states and dynamic UI elements based on data.
- **List Rendering**: Mapping over arrays of objects to render components efficiently.

---
*Developed as part of a React Fundamentals showcase.*
