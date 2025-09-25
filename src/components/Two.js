// import React, { useState } from "react";

// const Two = () => {
//   const [movie, setMovie] = useState(null);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(false);

//   const fetchMovie = async () => {
//     if (!search.trim()) {
//       alert("Please enter a movie name");
//       return;
//     }

//     setLoading(true);
//     try {
//       const res = await fetch(
//        ` https://www.omdbapi.com/?apikey=47b5e622&t=${search}`
//       );
//       const data = await res.json();
//       setMovie(data);
//     } catch (error) {
//       console.error("Error fetching movie:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <h2>Movie Search (OMDb API)</h2>

//       <input
//         type="text"
//         placeholder="Enter movie name..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//       />
//       <button onClick={fetchMovie}>Search</button>

//       {loading && <p>Loading...</p>}

//       {movie && movie.Response !== "False" && (
//         <div>
//           <h3>
//             {movie.Title} ({movie.Year})
//           </h3>
//           <img src={movie.Poster} alt={movie.Title} />
//           <p>
//             <b>Genre:</b> {movie.Genre}
//           </p>
//           <p>
//             <b>Plot:</b> {movie.Plot}
//           </p>
//           <p>
//             <b>IMDB Rating:</b> {movie.imdbRating}
//           </p>
//           <p>
//             <b>Director:</b> {movie.Director}
//           </p>
//           <p>
//             <b>Actors:</b> {movie.Actors}
//           </p>
//           <p>
//             <b>Language:</b> {movie.Language}
//           </p>
//         </div>
//       )}

//       {movie && movie.Response === "False" && <p>Movie not found</p>}
//     </div>
//   );
// };

// export default Two;


import React from 'react'

const Two = () => {
  return (
    <div>Two</div>
  )
}

export default Two