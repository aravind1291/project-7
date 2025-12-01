import React from 'react';
import Button from "@mui/material/Button";
const movies = [
{
  name : 'Sankranthiki vasthunnam',
  image : 'movie.jpg',
  hero: 'Venkatesh',
  heroine: 'Meenakshi Chaudhary', 
  link: 'https://www.5movierulz.sarl/sankranthiki-vasthunam-2025-telugu/movie-watch-online-free-4351.html'
  },
{
  name : 'Chhaava',
  image : 'movie_2.jpg',
  hero: 'Vikki Kaushal',
  heroine: 'Rashmika Mandanna', 
  link: 'https://www.youtube.com/watch?v=qvRPG-uWA0M'
},
{
  name : 'Kuberaa',
  image : 'movie_3.jpg',
  hero: 'Nagarjuna Akkineni,Dhanush',
  heroine: 'Rashmika Mandanna', 
  link: 'https://www.youtube.com/watch?v=osBdlymT9qI'
}
];
function Home() {
  return (
    <div className='container'>
      <div style={{ float: 'left' }}>
        {movies.map((movie,index) => (
          <div key={index} style={{ paddingTop: '3px', float: 'left', paddingLeft: `${15 + index * 50}px` }}>
          <h1 style={{ color: '#4fa3bf' }}>{movie.name}</h1>
          <img
            src={`/${movie.image}`}
            alt={movie.name}
            style={{ width: '300px', height: '250px', display: 'block' }}
          />
          <ul>
            <li>Hero : {movie.hero.split(',').join(', ')}</li>
            {movie.heroine.split(',').map((h, i) => (
              <li key={i}>Heroine : {h.trim()}</li>
            ))}
          </ul>
          {/* <button
            style={{ marginTop: '10px' }}
            onClick={() => window.location.href = movie.link}
          >
            Watch Now!
          </button> */}
          <Button className="btn btn-primary" variant="contained" style={{margin:'0 70px'}} onClick={() => window.open(movie.link, '_blank')}>Watch Now!</Button>
        </div>
      ))}
      </div>
    </div>
  );
}
        /* ))
        <h1 style={{ color: '#4fa3bf', paddingLeft: '15px' }}>{movie1.name}</h1>
        <img src="/movie.jpg" style={{ width: '350px', height: '250px', display: 'block' }} alt="movie" />
        <ul>
          <li>Hero : Venkatesh</li>
          <li>Heroine : Meenakshi Chaudhary</li>
          <li>Heroine : Aishwarya Rajesh</li>
        </ul>
        <button onClick={() => window.location.href = "https://www.5movierulz.sarl/sankranthiki-vasthunam-2025-telugu/movie-watch-online-free-4351.html"}>Watch Now!</button>
      </div>

      <div style={{ paddingTop: '3px' }}>
        <h1 style={{ color: '#4fa3bf', paddingLeft: '50px' }}>{movie2.name}</h1>
        <img src="/movie 2.jpg" style={{ width: '350px', height: '250px', display: 'block', paddingLeft: '60px' }} alt="movie" />
        <ul>
          <li style={{ marginLeft: '50px' }}>Hero : Vikki Kaushal</li>
          <li style={{ marginLeft: '50px' }}>Heroine : Rashmika Mandanna</li>
        </ul>
        <button style={{ marginTop: '28px', marginLeft: '170px' }} onClick={() => window.location.href = "https://www.youtube.com/watch?v=qvRPG-uWA0M"}>Watch Now!</button>
      </div>

      <div style={{ paddingTop: '3px' }}>
        <h1 style={{ color: '#4fa3bf', paddingLeft: '70px' }}>{movie3.name}</h1>
        <img src="/movie 3.jpg" style={{ width: '350px', height: '250px', display: 'block', paddingLeft: '70px' }} alt="movie" />
        <ul>
          <li style={{ marginLeft: '70px' }}>Hero : Nagarjuna Akkineni</li>
          <li style={{ marginLeft: '70px' }}>Hero : Dhanush</li>
          <li style={{ marginLeft: '70px' }}>Heroine : Rashmika Mandanna</li>
        </ul>
        <button style={{ marginTop: '5px', marginLeft: '190px' }} onClick={() => window.location.href = "https://www.youtube.com/watch?v=osBdlymT9qI"}>Watch Now!</button>
      </div>
    </div>
  );
} */

export default Home;
