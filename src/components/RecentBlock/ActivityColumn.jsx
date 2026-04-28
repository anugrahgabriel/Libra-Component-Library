import React from 'react';
import RecentBlock, { RecentBlockGroup } from './RecentBlock';

const ActivityColumn = ({ data = {} }) => {
  const { upcoming = [], toolNotifications = [], recentFiles = [] } = data;

  return (
    <div className="activity-column-root" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '40px', 
      width: '289px',
      padding: '20px'
    }}>
      {/* Upcoming Group */}
      {upcoming.length > 0 && (
        <RecentBlockGroup title="Upcoming">
          {upcoming.map((item, idx) => (
            <RecentBlock key={`upcoming-${idx}`} {...item} />
          ))}
        </RecentBlockGroup>
      )}

      {/* Tool Notifications Group */}
      {toolNotifications.length > 0 && (
        <RecentBlockGroup title="Tool Notifications">
          {toolNotifications.map((item, idx) => (
            <RecentBlock key={`tool-${idx}`} {...item} />
          ))}
        </RecentBlockGroup>
      )}

      {/* Recent Files Group */}
      {recentFiles.length > 0 && (
        <RecentBlockGroup title="Recent Files">
          {recentFiles.map((item, idx) => (
            <RecentBlock key={`file-${idx}`} {...item} />
          ))}
        </RecentBlockGroup>
      )}
    </div>
  );
};

export default ActivityColumn;
