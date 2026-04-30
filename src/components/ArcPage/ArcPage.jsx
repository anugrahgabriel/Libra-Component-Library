import React from 'react';
import { Plus, Upload } from 'lucide-react';
import './ArcPage.css';

const ArcPage = () => {
  return (
    <section className="arc-body">
      <div className="arc-empty-state">
        <div className="empty-state-illustration">
          <div className="illustration-box"></div>
        </div>
        <div className="empty-state-text">
          <h2 className="empty-title">Oh no, it’s empty here</h2>
          <p className="empty-desc">Your library of generated and uploaded <br /> artifacts, all in one place.</p>
        </div>
        <div className="empty-state-buttons">
          <button className="btn-secondary">
            <Upload size={16} color="#7B7A7A" />
            <span>Upload</span>
          </button>
          <button className="btn-primary">
            <div className="plus-circle"><Plus size={10} strokeWidth={3} /></div>
            <span>Create with Libra</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ArcPage;
