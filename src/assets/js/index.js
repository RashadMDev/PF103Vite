const baseURL = 'http://localhost:3000';
const cards = document.querySelector('.card-wrapper');
const searchInput = document.querySelector('#search-input');
const noResults = document.createElement('div');
const registerLink = document.querySelector('.register');
const loginLink = document.querySelector('.login');
const test = document.querySelector('.test');
const logout = document.querySelector('.logout');
noResults.innerText = 'No results found';
cards.appendChild(noResults);


async function getMovies() {
      try {
            const movies = await axios.get(`${baseURL}/movies`)
            const movieData = movies.data;
            movieData.forEach(movie => {
                  const card = document.createElement('div');
                  card.classList.add('card')
                  card.innerHTML = `<div class="img-wrapper">
                                    <img src="${movie.poster}" alt="${movie.title}">
                              </div>
                              <div class="card-info">
                                    <h3>
                                          ${movie.title}
                                    </h3>
                                    <p>Directed by ${movie.director}</p>
                                    <p>Year: ${movie.year}</p>
                                    <p>Genre: ${movie.genre}</p>
                                    <p>Rating: ${movie.rating}</p>
                              </div>`
                  cards.appendChild(card);
            });
      } catch (error) {
            console.error(error);
      }
}

function searchMovies() {
      const movieCards = document.querySelectorAll('.card');
      const inputQuery = searchInput.value.toLowerCase();
      let isFound = false;

      movieCards.forEach(card => {
            const movieTitle = card.querySelector('h3').innerText.toLowerCase();
            if (movieTitle.includes(inputQuery)) {
                  card.style.display = 'block';
                  isFound = true;
            } else {
                  card.style.display = 'none';
            }
      });

      if (!isFound) {
            noResults.style.display = 'block';
      }
      else {
            noResults.style.display = 'none';
      }
}

searchInput.addEventListener('input', searchMovies);

window.addEventListener('load', () => {
      getMovies();
      function getLoggedInUser() {
            return JSON.parse(localStorage.getItem('loggedInUser'));
      }
      const user = getLoggedInUser();
      if (user === null) {
            test.style.display = 'flex';
            logout.style.display = 'none';
      } else {
            test.style.display = 'none';
            logout.style.display = 'block';
      }
      if (user && user.username) {
            const capitalize = str => str.charAt(0).toUpperCase() + str.slice(1);
            const userInfo = document.createElement('div');
            userInfo.classList.add('user-info');
            userInfo.innerHTML = `<p>Hello, <span class="username">${capitalize(user.username)}</span></p>`;
            document.querySelector('.nav-items').prepend(userInfo);
            console.log(user);
      }
});

logout.addEventListener('click', () => {
      localStorage.removeItem('loggedInUser');
      location.reload();
});
