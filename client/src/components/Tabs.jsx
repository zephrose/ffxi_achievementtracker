import React from 'react';

export default function Tabs({ categories = [], active, onChange, className = '' }) {
  return (
    <div className={`tabs ${className}`}>
      {categories.map(cat => (
        <button
          key={cat}
          className={"tab" + (cat === active ? ' active' : '')}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
