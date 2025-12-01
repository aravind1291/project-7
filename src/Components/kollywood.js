import Button from "@mui/material/Button";
const movies = [
{
  name : 'Tourist Family',
  image : 'movie_10.jpg',
  hero: 'M Sasikumar',
  heroine: 'Yogalakshmi', 
  link: 'https://www.primevideo.com/detail/Tourist-Family/0R8KLPBLA06IINZ3MD1489CJ6A'
  },
{
  name : '3 BHK',
  image : 'movie_11.jpg',
  hero: 'Siddharth',
  heroine: 'Chaitra J Achar', 
  link: 'https://www.youtube.com/watch?v=839ihSTv-V4'
},
{
  name : 'Dragon',
  image : 'movie_12.jpg',
  hero: ' Pradeep Ranganathan',
  heroine: 'Anupama Parameshwaran', 
  link: 'https://www.dailymotion.com/video/x9ign8a'
}

];
// const movie10 = {
//   name : 'Tourist Family',
//   color : 'brown'
// }
// const movie11 = {
//   name : '3 BHK',
//   color : 'brown'
// }
// const movie12 = {
//   name : 'Dragon',
//   color : 'brown'
// }
function Kollywood(){
    return(
        <>
        <div className='container'>
      <div style={{ float: 'left' }}>
        {/* <h1 style={{ color: '#4fa3bf', paddingLeft: '15px' }}>{movie10.name}</h1>
        <img src="/movie 10.jpg" style={{ width: '350px', height: '250px', display: 'block' }} alt="movie" />
        <ul>
          <li>Hero : M Sasikumar</li>
          <li>Heroine : Yogalakshmi</li>
        </ul>
        <button className="btn" onClick={() => window.location.href = "https://www.5movierulz.sarl/sankranthiki-vasthunam-2025-telugu/movie-watch-online-free-4351.html"}>Watch Now!</button>
      </div>

      <div style={{ paddingTop: '3px' }}>
        <h1 style={{ color: '#4fa3bf', paddingLeft: '50px' }}>{movie11.name}</h1>
        <img src="/movie 11.jpg" style={{ width: '350px', height: '250px', display: 'block', paddingLeft: '60px' }} alt="movie" />
        <ul>
          <li style={{ marginLeft: '50px' }}>Hero : Siddharth</li>
          <li style={{ marginLeft: '50px' }}>Heroine : Chaitra J Achar</li>
        </ul>
        <button style={{ marginTop: '28px', marginLeft: '170px' }} onClick={() => window.location.href = "https://www.youtube.com/watch?v=qvRPG-uWA0M"}>Watch Now!</button>
      </div>

      <div style={{ paddingTop: '3px' }}>
        <h1 style={{ color: '#4fa3bf', paddingLeft: '70px' }}>{movie12.name}</h1>
        <img src="/movie 12.jpg" style={{ width: '350px', height: '250px', display: 'block', paddingLeft: '70px' }} alt="movie" />
        <ul>
          <li style={{ marginLeft: '70px' }}>Hero : Pradeep Ranganathan</li>
          <li style={{ marginLeft: '70px' }}>Heroine : Anupama Parameshwaran</li>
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
export default Kollywood;