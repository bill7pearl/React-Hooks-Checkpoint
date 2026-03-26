import React from 'react';

const Filter = ({ filterTitle, setFilterTitle, filterRate, setFilterRate }) => {
  return (
    <div className="filter-container" style={styles.filterBar}>
      <input
        type="text"
        placeholder="Search by title..."
        value={filterTitle}
        onChange={(e) => setFilterTitle(e.target.value)}
        style={styles.input}
      />
      <input
        type="number"
        placeholder="Min Rating"
        min="0"
        max="10"
        value={filterRate}
        onChange={(e) => setFilterRate(e.target.value)}
        style={styles.input}
      />
    </div>
  );
};

const styles = {
  filterBar: { display: 'flex', gap: '10px', marginBottom: '20px', justifyContent: 'center' },
  input: { padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }
};

export default Filter;