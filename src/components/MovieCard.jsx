import React from 'react';

// Destructuring props directly for cleaner code
const MovieCard = ({ movie }) => {
  const { title, description, posterURL, rating } = movie;

  return (
    <div className="movie-card" style={styles.card}>
      <img src={posterURL} alt={title} style={styles.image} />
      <div style={styles.content}>
        <h3>{title}</h3>
        <p style={styles.description}>{description}</p>
        <div style={styles.rating}>⭐ {rating}/10</div>
      </div>
    </div>
  );
};

const styles = {
  card: { width: '250px', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', margin: '10px', backgroundColor: '#fff', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
  image: { width: '100%', height: '350px', objectFit: 'cover' },
  content: { padding: '15px' },
  description: { fontSize: '14px', color: '#555', height: '60px', overflow: 'hidden' },
  rating: { fontWeight: 'bold', marginTop: '10px', color: '#f39c12' }
};

export default MovieCard;