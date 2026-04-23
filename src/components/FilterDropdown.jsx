import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import './FilterDropdown.css';

const FilterDropdown = ({ selectedFilters, setSelectedFilters }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const statuses = ['draft', 'pending', 'paid'];

  const toggleFilter = (status) => {
    setSelectedFilters(prev => 
      prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
    );
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="filter-dropdown" ref={dropdownRef}>
      <button className="filter-btn" onClick={() => setIsOpen(!isOpen)}>
        Filter<span className="hide-mobile"> by status</span> <ChevronDown size={14} className={isOpen ? 'open' : ''} color="#7C5DFA" />
      </button>
      
      {isOpen && (
        <div className="filter-menu">
          {statuses.map(status => (
            <label key={status} className="filter-option">
              <input 
                type="checkbox" 
                checked={selectedFilters.includes(status)} 
                onChange={() => toggleFilter(status)} 
              />
              <span className="checkbox-custom"></span>
              <span className="label-text">{status}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
