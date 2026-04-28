import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import './AIResponse.css';

const CalendarDayHeader = ({ date, day }) => (
  <div className="calendar-day-header">
    <div className="day-block">
      <span className="day-date">{date}</span>
      <span className="day-name">{day}</span>
    </div>
  </div>
);

const CalendarTimeRow = ({ time }) => (
  <div className="calendar-time-row">
    <div className="time-block">
      <span className="time-label">{time}</span>
    </div>
  </div>
);

const ResponseCalendar = () => {
  const days = [
    { date: '20', day: 'Mon' },
    { date: '21', day: 'Tue' },
    { date: '22', day: 'Wed' },
    { date: '24', day: 'Thu' },
    { date: '25', day: 'Fri' },
    { date: '26', day: 'Sat' },
    { date: '27', day: 'Sun' },
  ];

  const times = [
    "1:00 AM", "2:00 AM", "3:00 AM", "4:00 AM", "5:00 AM", "6:00 AM",
    "7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM",
    "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM", "11:00 PM", "12:00 AM"
  ];

  return (
    <div className="calendar-component">
      <div className="calendar-inner-content">
        <div className="calendar-header">
          <div className="ai-label-group">
            <Sparkles size={12} className="ai-sparkle-hidden" />
            <div className="ai-label-text">
              <span className="ai-label-span">AI Label</span>
            </div>
          </div>
        </div>
        
        <div className="calendar-grid-container">
          <div className="calendar-view-viewport">
            <div className="calendar-scroller">
              <div className="timezone-header">
                <div className="gmt-block">
                  <span className="gmt-text">GMT +5:30</span>
                </div>
                <div className="day-headers-row">
                  {days.map((d, i) => (
                    <CalendarDayHeader key={i} date={d.date} day={d.day} />
                  ))}
                </div>
              </div>
              
              <div className="calendar-body">
                {times.map((t, i) => (
                  <CalendarTimeRow key={i} time={t} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="calendar-actions">
          <div className="auto-label-btn review-btn">
            <span className="btn-label">Review Auto-Draft</span>
            <ArrowRight size={16} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResponseCalendar;
