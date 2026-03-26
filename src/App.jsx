import React, { useState, useMemo } from 'react';
import MovieList from './components/MovieList';
import Filter from './components/Filter';

const App = () => {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      description: "A thief who steals corporate secrets through the use of dream-sharing technology.",
      posterURL: "https://image.tmdb.org/t/p/w500/edv5CZvnc0U9YvO679IqCglvFLg.jpg",
      rating: 9
    },
    {
      id: 2,
      title: "Interstellar",
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      posterURL: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6vCU6mG2vI3jd.jpg",
      rating: 8
    }
  ]);

  const [filterTitle, setFilterTitle] = useState('');
  const [filterRate, setFilterRate] = useState('');

  // Performance optimization: useMemo prevents filtering on every unrelated re-render
  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      return (
        movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
        (filterRate === '' || movie.rating >= parseFloat(filterRate))
      );
    });
  }, [movies, filterTitle, filterRate]);

  const addMovie = (newMovie) => {
    // Immutable update: always create a new array
    setMovies([...movies, { ...newMovie, id: Date.now() }]);
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center' }}>My Movie App</h1>
      
      <Filter 
        filterTitle={filterTitle} 
        setFilterTitle={setFilterTitle} 
        filterRate={filterRate} 
        setFilterRate={setFilterRate} 
      />

      {/* Basic UI for adding a movie - keeping it simple for YAGNI */}
      <button 
        onClick={() => addMovie({
          title: prompt("Enter Title:"),
          description: prompt("Enter Description:"),
          posterURL: prompt("Enter Image URL:"),
          rating: Number(prompt("Enter Rating (0-10):"))
        })}
        style={styles.addButton}
      >
        + Add New Movie
      </button>

      <MovieList movies={filteredMovies} />
    </div>
  );
};

const styles = {
  addButton: { display: 'block', margin: '20px auto', padding: '10px 20px', cursor: 'pointer', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '5px' }
};

export default App;