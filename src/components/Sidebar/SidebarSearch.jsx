import React from 'react';
import { Search } from 'lucide-react';
import './SidebarSearch.css';

export default function SidebarSearch({ placeholder = "Search threads..." }) {
  return (
    <div className="sidebar-search-container">
      <div className="sidebar-search-icon">
        <Search size={14} strokeWidth={2} />
      </div>
      <input 
        type="text" 
        className="sidebar-search-input" 
        placeholder={placeholder}
      />
      <div className="sidebar-search-shortcut">⌘K</div>
    </div>
  );
}
