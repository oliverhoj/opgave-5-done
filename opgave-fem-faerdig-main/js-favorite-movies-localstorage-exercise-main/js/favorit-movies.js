"use strict";

const movies = [
    {
        id: 1,
        title: "Inception",
        genre: "science-fiction",
        year: 2010,
        duration: 2.28,
        img: "img/inception.webp",
        url: "https://www.imdb.com/title/tt1375666/"
    },
    {
        id: 2,
        title: "The Dark Knight",
        genre: "action",
        year: 2008,
        duration: 2.32,
        img: "img/the-dark-knight.webp",
        url: "https://www.imdb.com/title/tt0468569/"
    },
    {
        id: 3,
        title: "Forrest Gump",
        genre: "drama",
        year: 1994,
        duration: 2.22,
        img: "img/forrest-gump.webp",
        url: "https://www.imdb.com/title/tt0109830/"
    },
    {
        id: 4,
        title: "Superbad",
        genre: "comedy",
        year: 2007,
        duration: 1.53,
        img: "img/superbad.webp",
        url: "https://www.imdb.com/title/tt0829482/"
    },
    {
        id: 5,
        title: "It",
        genre: "horror",
        year: 2017,
        duration: 2.15,
        img: "img/it.webp",
        url: "https://www.imdb.com/title/tt1396484/"
    },
    {
        id: 6,
        title: "The Hangover",
        genre: "comedy",
        year: 2009,
        duration: 1.4,
        img: "img/the-hangover.webp",
        url: "https://www.imdb.com/title/tt1119646/"
    },
    {
        id: 7,
        title: "The Conjuring",
        genre: "horror",
        year: 2013,
        duration: 1.52,
        img: "img/the-conjuring.webp",
        url: "https://www.imdb.com/title/tt1457767/"
    },
    {
        id: 8,
        title: "Interstellar",
        genre: "science-fiction",
        year: 2014,
        duration: 2.55,
        img: "img/interstellar.jpg",
        url: "https://www.imdb.com/title/tt0816692/"
    },
    {
        id: 9,
        title: "The Matrix",
        genre: "science-fiction",
        year: 1999,
        duration: 3.02,
        img: "img/the-matrix.webp",
        url: "https://www.imdb.com/title/tt0133093/"
    },
    {
        id: 10,
        title: "Pulp Fiction",
        genre: "drama",
        year: 1994,
        duration: 1.39,
        img: "img/pulp-fiction.webp",
        url: "https://www.imdb.com/title/tt0110912/"
    }
];

const favoritesContainer = document.querySelector("#favorites-container");

// brug samme nøgle som på forsiden
let favoriteIds = JSON.parse(localStorage.getItem("favoriteMovies")) || [];

// filter det lokale movies-array (ikke exhibitions)
const favoriteMovies = movies.filter((item) => {
  return favoriteIds.includes(item.id);
});

function displaymovies(moviesList) {
  if (!moviesList || moviesList.length === 0) {
    favoritesContainer.innerHTML =
      "<p>Du har ingen favorit film endnu. Gå til <a href='index.html'>film</a> og vælg dine favoritter!</p>";
    return;
  }

  const html = moviesList
    .map((item) => {
      // her skal jeg indsætte noget jS kode
      return `
        <article>
            <img class="movie-img" src="${item.img}" alt="${item.title}">
            <h2>${item.title}</h2>
            <h3><span id="year">Year: </span> ${item.year}</h3>
            <h3><span id="duration">Duration: </span> ${item.duration} hours</h3>
            <p><span id="description">Description: </span> ${item.description}</p>
            <p>Movie URL: <a href="${item.url}" target="_blank">${item.url}</a></p>
        </article>
        `;
    })
    .join("");

  favoritesContainer.innerHTML = html;
} // her slutter funktionen

// kald med den korrekte variabel
displaymovies(favoriteMovies);