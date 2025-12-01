import Button from "@mui/material/Button";
const movies = [
{
  name : 'Sarzameen',
  image : 'movie_4.jpg',
  hero: 'Ibrahim Ali Khan',
  heroine: 'Kajol', 
  link: 'https://www.airtelxstream.in/movies/sarzameen/HOTSTAR_DTH_MOVIE_1271428997'
  },
{
  name : 'Murderbaad',
  image : 'movie_5.jpg',
  hero: 'Sharib Hashmi',
  heroine: 'Saloni Bhatra', 
  link: 'https://www.imdb.com/title/tt37392885/'
},
{
  name : 'Sitaare zameen par',
  image : 'movie_6.jpg',
  hero: 'Aamir khan',
  heroine: 'Simran Mangeshka', 
  link: 'https://www.imdb.com/hi/title/tt29471573/'
}

];
// const movie4 = {
//   name : 'Sarzameen',
//   color : 'brown'
// }
// const movie5 = {
//   name : 'Murderbaad',
//   color : 'brown'
// }
// const movie6 = {
//   name : 'Sitaare zameen par',
//   color : 'brown'
// }
function Bollywood(){
    return(
        <>
        <div className='container'>
      <div style={{ float: 'left' }}>
        {/* <h1 style={{ color: '#4fa3bf', paddingLeft: '15px' }}>{movie4.name}</h1>
        <img src="/movie 4.jpg" style={{ width: '350px', height: '250px', display: 'block' }} alt="movie" />
        <ul>
          <li>Hero : Ibrahim Ali Khan</li>
          <li>Heroine : Kajol</li>
        </ul>
        <button className="btn" onClick={() => window.location.href = "https://www.5movierulz.sarl/sankranthiki-vasthunam-2025-telugu/movie-watch-online-free-4351.html"}>Watch Now!</button>
      </div>

      <div style={{ paddingTop: '3px' }}>
        <h1 style={{ color: '#4fa3bf', paddingLeft: '50px' }}>{movie5.name}</h1>
        <img src="/movie 5.jpg" style={{ width: '350px', height: '250px', display: 'block', paddingLeft: '60px' }} alt="movie" />
        <ul>
          <li style={{ marginLeft: '50px' }}>Hero : Sharib Hashmi</li>
          <li style={{ marginLeft: '50px' }}>Heroine : Saloni Batra</li>
        </ul>
        <button style={{ marginTop: '28px', marginLeft: '170px' }} onClick={() => window.location.href = "https://www.youtube.com/watch?v=qvRPG-uWA0M"}>Watch Now!</button>
      </div>

      <div style={{ paddingTop: '3px' }}>
        <h1 style={{ color: '#4fa3bf', paddingLeft: '70px' }}>{movie6.name}</h1>
        <img src="/movie 6.jpg" style={{ width: '350px', height: '250px', display: 'block', paddingLeft: '70px' }} alt="movie" />
        <ul>
          <li style={{ marginLeft: '70px' }}>Hero : Aamir khan</li>
          <li style={{ marginLeft: '70px' }}>Heroine : Simran Mangeshkar</li>
          <li style={{ marginLeft: '70px' }}>Heroine : Genelia</li>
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
    </>
    )
}
export default Bollywood;