import Button from "@mui/material/Button";
const movies = [
{
  name : 'L2:Empuraan',
  image : 'movie_13.jpg',
  hero: 'Mohanlal',
  heroine: 'Caroline Koziol', 
  link: 'https://www.imdb.com/title/tt10505918/'
  },
{
  name : 'Thudarum',
  image : 'movie_14.jpg',
  hero: 'Mohanlal',
  heroine: 'Shobana', 
  link: 'https://www.dailymotion.com/video/x9litqo'
},
{
  name : 'Rekhachithram',
  image : 'movie_15.jpg',
  hero: ' Asif Ali',
  heroine: 'Anaswara Rajan', 
  link: 'https://www.imdb.com/hi/title/tt32284154/'
}

];
// const movie13 = {
//   name : 'L2:Empuraan',
//   color : 'brown'
// }
// const movie14 = {
//   name : 'Thudarum',
//   color : 'brown'
// }
// const movie15 = {
//   name : 'Rekhachithram',
//   color : 'brown'
// }
function Mollywood(){
    return(
        <>
        <div className='container'>
      <div style={{ float: 'left' }}>
        {/* <h1 style={{ color: '#4fa3bf', paddingLeft: '15px' }}>{movie13.name}</h1>
        <img src="/movie 13.jpg" style={{ width: '350px', height: '250px', display: 'block' }} alt="movie" />
        <ul>
          <li>Hero : Mohanlal</li>
          <li>Hero : Prithviraj Sukumaran</li>
          <li>Heroine : Caroline Koziol</li>
        </ul>
        <button className="btn" onClick={() => window.location.href = "https://www.5movierulz.sarl/sankranthiki-vasthunam-2025-telugu/movie-watch-online-free-4351.html"}>Watch Now!</button>
      </div>

      <div style={{ paddingTop: '3px' }}>
        <h1 style={{ color: '#4fa3bf', paddingLeft: '50px' }}>{movie14.name}</h1>
        <img src="/movie 14.jpg" style={{ width: '350px', height: '250px', display: 'block', paddingLeft: '60px' }} alt="movie" />
        <ul>
          <li style={{ marginLeft: '50px' }}>Hero : Mohanlal</li>
          <li style={{ marginLeft: '50px' }}>Hero : Prakash Varma</li>
          <li style={{ marginLeft: '50px' }}>Heroine : Shobana</li>
        </ul>
        <button style={{ marginTop: '28px', marginLeft: '170px' }} onClick={() => window.location.href = "https://www.youtube.com/watch?v=qvRPG-uWA0M"}>Watch Now!</button>
      </div>

      <div style={{ paddingTop: '3px' }}>
        <h1 style={{ color: '#4fa3bf', paddingLeft: '70px' }}>{movie15.name}</h1>
        <img src="/movie 15.jpg" style={{ width: '350px', height: '250px', display: 'block', paddingLeft: '70px' }} alt="movie" />
        <ul>
          <li style={{ marginLeft: '70px' }}>Hero : Asif Ali</li>
          <li style={{ marginLeft: '70px' }}>Hero : Mammootty</li>
          <li style={{ marginLeft: '70px' }}>Heroine : Anaswara Rajan</li>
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
export default Mollywood;