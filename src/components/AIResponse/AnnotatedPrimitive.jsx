import React from 'react';

export const PaddingLabel = ({ value, top, right, bottom, left, horizontal }) => {
  const style = {
    top: top,
    right: right,
    bottom: bottom,
    left: left,
  };
  
  return (
    <div className="dev-annotation padding" style={style}>
      <span className="padding-text">{value}</span>
      <div className="padding-marker" style={{ width: horizontal ? '16px' : '0px', height: horizontal ? '0px' : '16px' }} />
    </div>
  );
};

export const GapLabel = ({ value, top, left }) => {
  return (
    <div className="dev-annotation gap" style={{ top, left }}>
       <span className="gap-text">gap: {value}</span>
    </div>
  );
};

const AnnotatedPrimitive = ({ children, annotations }) => {
  return (
    <div style={{ position: 'relative', width: 'fit-content' }}>
      {children}
      {annotations.map((ann, i) => (
        <ann.Type key={i} {...ann.props} />
      ))}
    </div>
  );
};

export default AnnotatedPrimitive;
