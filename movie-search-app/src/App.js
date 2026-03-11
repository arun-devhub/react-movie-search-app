import './App.css';
import { useState } from "react";

function App() {

  const [movie, setMovie] = useState("");
  const [movies, setMovies] = useState([]);

  const searchMovie = async () => {

    const url = `https://www.omdbapi.com/?apikey=dc2a9439&s=${movie}`;

    const response = await fetch(url);
    const data = await response.json();

    setMovies(data.Search);

  };

  return (
    <div className="App">

      <h1>Movie Search App</h1>

      <input
        type="text"
        placeholder="Search movies..."
        onChange={(e) => setMovie(e.target.value)}
      />

      <button onClick={searchMovie}>Search</button>

      <div className="movie-container">
        {movies && movies.map((m) => (
          <div className="movie-card" key={m.imdbID}>
            <img src={m.Poster} alt={m.Title} />
            <h3>{m.Title}</h3>
            <p>{m.Year}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;
