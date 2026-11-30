let api_key ='ecf12222f42b7a95166a8d833ab6d097'
let url_base ='https://api.themoviedb.org/3/search/movie?query='
let url_image = 'https://image.tmdb.org/t/p/w500'

document.getElementById('searchButton').addEventListener('click', searchMovies)

function searchMovies(){
    let seachInput = document.getElementById('searchInput').value

    fetch(`${url_base}${seachInput}&api_key=${api_key}`)
    .then(response=>response.json())
    .then(response=>displayMovies(response.results))
}

function displayMovies(movies){
    let resultContainer=document.getElementById('results')
    resultContainer.innerHTML=''

    if (movies.length === 0){
        resultContainer.innerHTML='<p>no se encontraron resultados para esa pelicula</p>'
        return
    }

    movies.forEach(movie=>{
        let movieDiv=document.createElement('div')
        movieDiv.classList.add('movie')
        let title=document.createElement('h2')
        title.textContent=movie.title
        let releaseDate=document.createElement('p')
        releaseDate.textContent='La fecha de lanzamiento fue: '+movie.release_date
        let overview= document.createElement('p')
        overview.textContent=movie.overview
        let posterPath=url_image+movie.poster_path
        let poster=document.createElement('img')
        poster.src=posterPath

        movieDiv.appendChild(poster)
        movieDiv.appendChild(title)
        movieDiv.appendChild(releaseDate)
        movieDiv.appendChild(overview)

        resultContainer.appendChild(movieDiv)
    });
}
