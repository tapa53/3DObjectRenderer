import React from 'react';
import '../styles/DataGrid.css';

const DataGrid = ({ items = [] }) => {
  const midpoint = Math.ceil(items.length / 2);
  const leftItems = items.slice(0, midpoint);
  const rightItems = items.slice(midpoint);

  const renderColumnItems = (columnItems) =>
    columnItems.map((item) => (
      <React.Fragment key={item.label}>
        <p className="data-grid-label">{item.label}</p>
        <p className="data-grid-value">{item.value}</p>
      </React.Fragment>
    ));

  return (
    <div className="data-grid-container">
      <div className="data-grid-column">{renderColumnItems(leftItems)}</div>
      <div className="data-grid-column">{renderColumnItems(rightItems)}</div>
    </div>
  );
};

export default DataGrid;