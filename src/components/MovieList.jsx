import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies }) => {
  return (
    <div style={styles.list}>
      {movies.map((movie) => (
        // Always use a unique ID for keys, not array index, for better reconciliation performance
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

const styles = {
  list: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }
};

export default MovieList;