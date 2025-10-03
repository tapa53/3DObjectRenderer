import React from 'react';
import '../styles/InfoBlock.css';

const InfoBlock = ({ title, children }) => {
  return (
    <div className="info-block">
      {title && <p className="info-block-title">{title}</p>}
      {children}
    </div>
  );
};

export default InfoBlock;