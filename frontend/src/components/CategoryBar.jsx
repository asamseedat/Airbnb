import { useState } from 'react';
import './CategoryBar.css';

const categories = [
  {
    name: 'Beach',
    icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M27 30H5a1 1 0 01-.92-1.39L12 12.34V3a1 1 0 011-1h2a1 1 0 010 2h-1v8.5a1 1 0 01-.08.39L6.56 28H25.44l-4.75-11.38A6.06 6.06 0 0120 14V7a1 1 0 012 0v7a4.08 4.08 0 00.47 1.7l5.45 13.08A1 1 0 0127 30z" fill="currentColor"/><path d="M19.5 6a4.5 4.5 0 110-9 4.5 4.5 0 010 9zm0-7a2.5 2.5 0 100 5 2.5 2.5 0 000-5z" fill="currentColor"/></svg>
    ),
  },
  {
    name: 'Mountain',
    icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M30.94 27.75L20.7 2.9a2 2 0 00-3.72 0L12.24 14l-3-4.5a2 2 0 00-3.32 0L1.06 27.75A1 1 0 002 29h28a1 1 0 00.94-1.25zM7.1 11.5L11 18l1.56-3.75L16 7l3.46 8.27L22 18l2.64-4.14L28.4 27H3.6z" fill="currentColor"/></svg>
    ),
  },
  {
    name: 'City',
    icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M24 2H8a2 2 0 00-2 2v26h2V4h16v26h2V4a2 2 0 00-2-2zM10 8h4v2h-4zm8 0h4v2h-4zm-8 6h4v2h-4zm8 0h4v2h-4zm-8 6h4v2h-4zm8 0h4v2h-4zM13 26h6v4h-6z" fill="currentColor"/></svg>
    ),
  },
  {
    name: 'Countryside',
    icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M16 2l14 14h-4v14H6V16H2L16 2zm0 3.41L8 13.41V28h16V13.41L16 5.41z" fill="currentColor"/><path d="M13 20h6v8h-6z" fill="currentColor"/></svg>
    ),
  },
  {
    name: 'Lake',
    icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M28 22c-2.2 0-3.3 1-4.1 1.8-.7.7-1.1 1.2-2.4 1.2s-1.8-.5-2.5-1.2c-.8-.8-1.9-1.8-4-1.8s-3.2 1-4 1.8c-.7.7-1.2 1.2-2.5 1.2-1.4 0-1.8-.5-2.5-1.2-.8-.8-1.9-1.8-4-1.8v2c1.3 0 1.7.5 2.4 1.2.8.8 1.9 1.8 4.1 1.8s3.3-1 4-1.8c.7-.7 1.2-1.2 2.5-1.2 1.4 0 1.8.5 2.5 1.2.8.8 1.9 1.8 4 1.8s3.2-1 4-1.8c.7-.7 1.1-1.2 2.4-1.2v-2zM16 20a8 8 0 100-16 8 8 0 000 16zm0-14a6 6 0 110 12 6 6 0 010-12z" fill="currentColor"/></svg>
    ),
  },
  {
    name: 'Ski',
    icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M22.5 8a3.5 3.5 0 110-7 3.5 3.5 0 010 7zm0-5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM26.17 28.17L18 20V14l5.24-3.66a1 1 0 00-.57-1.82 1 1 0 00-.57.18L16 13.14 9.9 8.7a1 1 0 00-1.17 0 1 1 0 00-.03 1.6L14 14v6l-8.17 8.17a1 1 0 001.41 1.41L16 20.83l8.76 8.76a1 1 0 001.41-1.41z" fill="currentColor"/></svg>
    ),
  },
  {
    name: 'Tropical',
    icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2zm0 26c-3.037 0-5.789-1.147-7.89-3.02C9.97 22.46 12.82 21 16 21s6.03 1.46 7.89 3.98A11.93 11.93 0 0116 28zm10.42-5.15C24.15 20 20.28 19 16 19s-8.15 1-10.42 3.85A11.95 11.95 0 014 16c0-6.617 5.383-12 12-12s12 5.383 12 12c0 2.56-.805 4.93-2.17 6.88zM16 8a5 5 0 00-5 5 5 5 0 005 5 5 5 0 005-5 5 5 0 00-5-5zm0 8a3 3 0 110-6 3 3 0 010 6z" fill="currentColor"/></svg>
    ),
  },
  {
    name: 'Desert',
    icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M30 28H2v-2h2v-6a6 6 0 016-6c.68 0 1.34.12 1.95.33A8 8 0 0120 8a8 8 0 018 8v12h2v2zM6 26h20V16a6 6 0 00-6-6 6 6 0 00-5.78 4.39l-.67 2.33-2.1-1.22A3.94 3.94 0 0010 15a4 4 0 00-4 4v7z" fill="currentColor"/></svg>
    ),
  },
  {
    name: 'Islands',
    icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M16 2a14 14 0 100 28 14 14 0 000-28zm0 26a12 12 0 01-9.53-4.72c2.08-2.93 5.55-4.78 9.53-4.78s7.45 1.85 9.53 4.78A12 12 0 0116 28zM9 12a7 7 0 1114 0 7 7 0 01-14 0z" fill="currentColor"/></svg>
    ),
  },
  {
    name: 'Camping',
    icon: (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M28 29H4a1 1 0 01-.85-1.53l12-20a1 1 0 011.7 0l12 20A1 1 0 0128 29zM5.78 27h20.44L16 9.47 5.78 27z" fill="currentColor"/><path d="M16 29a1 1 0 01-1-1v-8a1 1 0 012 0v8a1 1 0 01-1 1z" fill="currentColor"/></svg>
    ),
  },
];

export default function CategoryBar({ selectedCategory, onSelectCategory }) {
  return (
    <div className="category-bar">
      <div className="category-bar-inner">
        {categories.map((cat) => (
          <button
            key={cat.name}
            className={`category-item ${selectedCategory === cat.name ? 'category-item-active' : ''}`}
            onClick={() => onSelectCategory(selectedCategory === cat.name ? null : cat.name)}
          >
            <div className="category-icon">{cat.icon}</div>
            <span className="category-label">{cat.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
