import React from 'react';
import './ActionChips.css';

const ActionChips = ({ chips, onClick }) => {
  return (
    <div className="action-chips-container">
      {chips.map((chip, index) => (
        <button 
          key={index} 
          className="action-chip"
          onClick={() => onClick(chip)}
        >
          {chip}
        </button>
      ))}
    </div>
  );
};

export default ActionChips;
