import Button from "@mui/material/Button";
const movies = [
{
  name : 'The Brutalist',
  image : 'movie_7.jpg',
  hero: 'Adrien Brody',
  heroine: 'Felicity Jones', 
  link: 'https://www.hungama.com/movie/the-brutalist/124391073/'
  },
{
  name : 'Nickel Boys',
  image : 'movie_8.jpg',
  hero: 'Ethan Herisse',
  heroine: 'Daveed Diggs', 
  link: 'https://www.primevideo.com/detail/NICKEL-BOYS/0LWUYJ7R6EK2KQN2O07XA1CLI3'
},
{
  name : 'Civil War',
  image : 'movie_9.jpg',
  hero: 'Wagner Moura',
  heroine: 'Cailee Sapeny', 
  link: 'https://www.imdb.com/title/tt17279496/'
}

];
// const movie7 = {
//   name : 'The Brutalist',
//   color : 'brown'
// }
// const movie8 = {
//   name : 'Nickel Boys',
//   color : 'brown'
// }
// const movie9 = {
//   name : 'Civil War',
//   color : 'brown'
// }
function Hollywood(){
    return(
        <>
        <div className='container'>
      <div style={{ float: 'left' }}>
        {/* <h1 style={{ color: '#4fa3bf', paddingLeft: '15px' }}>{movie7.name}</h1>
        <img src="/movie 7.jpg" style={{ width: '350px', height: '250px', display: 'block' }} alt="movie" />
        <ul>
          <li>Hero : Adrien Brody</li>
          <li>Heroine : Felicity Jones</li>
          </ul>
        <button className="btn" onClick={() => window.location.href = "https://www.5movierulz.sarl/sankranthiki-vasthunam-2025-telugu/movie-watch-online-free-4351.html"}>Watch Now!</button>
      </div>

      <div style={{ paddingTop: '3px' }}>
        <h1 style={{ color: '#4fa3bf', paddingLeft: '50px' }}>{movie8.name}</h1>
        <img src="/movie 8.jpg" style={{ width: '350px', height: '250px', display: 'block', paddingLeft: '60px' }} alt="movie" />
        <ul>
          <li style={{ marginLeft: '50px' }}>Hero : Ethan Herisse</li>
          <li style={{ marginLeft: '50px' }}>Hero : Daveed Diggs</li>
        </ul>
        <button style={{ marginTop: '28px', marginLeft: '170px' }} onClick={() => window.location.href = "https://www.youtube.com/watch?v=qvRPG-uWA0M"}>Watch Now!</button>
      </div>

      <div style={{ paddingTop: '3px' }}>
        <h1 style={{ color: '#4fa3bf', paddingLeft: '70px' }}>{movie9.name}</h1>
        <img src="/movie 9.jpg" style={{ width: '350px', height: '250px', display: 'block', paddingLeft: '70px' }} alt="movie" />
        <ul>
          <li style={{ marginLeft: '70px' }}>Hero : Wagner Moura</li>
          <li style={{ marginLeft: '70px' }}>Heroine : Cailee Sapeny</li>
        </ul>
        <button style={{ marginTop: '5px', marginLeft: '190px' }} onClick={() => window.location.href = "https://www.youtube.com/watch?v=osBdlymT9qI"}>Watch Now!</button>
      </div>
    </div>
        </> */}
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
          <Button className="btn btn-primary" variant="contained" style={{margin:'0 70px'}} onClick={() => window.open(movie.link, '_blank')}>Watch Now!</Button>
        </div>
      ))}
      </div>
    </div>
    </>
    )
}
export default Hollywood;