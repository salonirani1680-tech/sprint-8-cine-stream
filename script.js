
const movies = [
  {
    id: 1, title: "Inception", year: 2010, genre: "Sci-Fi",
    rating: 8.8, trending: true,
    poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    description: "A skilled thief enters people's dreams to steal secrets and faces a mission that challenges reality itself."
  },
  {
    id: 2, title: "Interstellar", year: 2014, genre: "Sci-Fi",
    rating: 8.7, trending: true,
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description: "A team of explorers travels beyond this galaxy to discover whether humanity has a future among the stars."
  },
  {
    id: 3, title: "The Dark Knight", year: 2008, genre: "Action",
    rating: 9.0, trending: true,
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description: "Batman faces a dangerous criminal who pushes Gotham City into chaos and tests its moral limits."
  },
  {
    id: 4, title: "Avatar", year: 2009, genre: "Adventure",
    rating: 7.9, trending: true,
    poster: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    description: "A former Marine joins an extraordinary world on Pandora and must choose where his loyalties lie."
  },
  {
    id: 5, title: "The Matrix", year: 1999, genre: "Sci-Fi",
    rating: 8.7, trending: false,
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    description: "A computer programmer discovers that the world he knows may be an elaborate artificial reality."
  },
  {
    id: 6, title: "Gladiator", year: 2000, genre: "Action",
    rating: 8.5, trending: false,
    poster: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    description: "A betrayed Roman general fights his way through the arena seeking justice and revenge."
  },
  {
    id: 7, title: "The Shawshank Redemption", year: 1994, genre: "Drama",
    rating: 9.3, trending: false,
    poster: "https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
    description: "Two prisoners form a powerful friendship while holding on to hope inside a harsh prison."
  },
  {
    id: 8, title: "Spider-Man: Into the Spider-Verse", year: 2018,
    genre: "Animation", rating: 8.4, trending: true,
    poster: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    description: "Miles Morales discovers his powers and meets Spider-heroes from different dimensions."
  },
  {
    id: 9, title: "The Avengers", year: 2012, genre: "Action",
    rating: 8.0, trending: false,
    poster: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
    description: "Earth's mightiest heroes unite to defend the planet from a powerful invading force."
  },
  {
    id: 10, title: "Joker", year: 2019, genre: "Thriller",
    rating: 8.4, trending: false,
    poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    description: "A troubled comedian in Gotham City descends into a dark transformation."
  },
  {
    id: 11, title: "Dune", year: 2021, genre: "Adventure",
    rating: 8.0, trending: true,
    poster: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    description: "A young noble travels to a dangerous desert planet that holds the key to humanity's future."
  },
  {
    id: 12, title: "Coco", year: 2017, genre: "Animation",
    rating: 8.4, trending: false,
    poster: "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
    description: "A young musician enters the Land of the Dead and uncovers surprising truths about his family."
  },
  {
    id: 13, title: "Titanic", year: 1997, genre: "Drama",
    rating: 7.9, trending: false,
    poster: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    description: "Two people from different backgrounds fall in love aboard a famous ocean liner."
  },
  {
    id: 14, title: "John Wick", year: 2014, genre: "Action",
    rating: 7.4, trending: false,
    poster: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
    description: "A retired assassin returns to the criminal underworld and faces dangerous enemies."
  },
  {
    id: 15, title: "The Conjuring", year: 2013, genre: "Thriller",
    rating: 7.5, trending: false,
    poster: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    description: "Paranormal investigators help a family confronting frightening supernatural events."
  }
];

const $ = (selector) => document.querySelector(selector);

const movieGrid = $("#movieGrid");
const trendingGrid = $("#trendingGrid");
const watchlistGrid = $("#watchlistGrid");
const searchInput = $("#searchInput");
const genreFilter = $("#genreFilter");
const sortFilter = $("#sortFilter");
const modal = $("#movieModal");

let activeGenre = "All";
let currentMovieId = null;
let toastTimer;

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved === null ? fallback : JSON.parse(saved);
  } catch {
    return fallback;
  }
}

let watchlist = readStorage("cinestream-watchlist", []);
if (!Array.isArray(watchlist)) watchlist = [];

function saveWatchlist() {
  try {
    localStorage.setItem("cinestream-watchlist", JSON.stringify(watchlist));
  } catch {
    showToast("Could not save watchlist in this browser.");
  }
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function isSaved(id) {
  return watchlist.includes(id);
}

function createMovieCard(movie) {
  const saved = isSaved(movie.id);

  return `
    <article class="movie-card">
      <div class="poster-wrap">
        <img src="${movie.poster}" alt="${movie.title} poster"
             loading="lazy"
             onerror="this.onerror=null;this.src='https://placehold.co/400x570/191923/ff4267?text=CineStream'">
        <span class="rating">★ ${movie.rating}</span>
        <button class="heart-btn ${saved ? "saved" : ""}"
          data-action="toggle" data-id="${movie.id}"
          aria-label="${saved ? "Remove from" : "Add to"} watchlist"
          aria-pressed="${saved}">${saved ? "♥" : "♡"}</button>
      </div>
      <div class="movie-info">
        <h3 class="movie-title" title="${movie.title}">${movie.title}</h3>
        <p class="movie-meta">${movie.year} · ${movie.genre}</p>
        <button class="details-btn" data-action="details"
          data-id="${movie.id}">View Details →</button>
      </div>
    </article>
  `;
}

function renderMovies() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedGenre = genreFilter.value;
  let filtered = movies.filter(movie => {
    const matchesText =
      movie.title.toLowerCase().includes(query) ||
      movie.genre.toLowerCase().includes(query) ||
      String(movie.year).includes(query);

    const matchesGenre =
      selectedGenre === "All" || movie.genre === selectedGenre;

    const matchesChip =
      activeGenre === "All" || movie.genre === activeGenre;

    return matchesText && matchesGenre && matchesChip;
  });

  if (sortFilter.value === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortFilter.value === "year") {
    filtered.sort((a, b) => b.year - a.year);
  } else if (sortFilter.value === "az") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  movieGrid.innerHTML = filtered.map(createMovieCard).join("");
  $("#resultLabel").textContent = `${filtered.length} movies found`;
  $("#emptyState").classList.toggle("hidden", filtered.length > 0);

  const trending = movies.filter(movie => movie.trending);
  trendingGrid.innerHTML = trending.map(createMovieCard).join("");

  renderWatchlist();
}

function renderWatchlist() {
  const savedMovies = movies.filter(movie => isSaved(movie.id));

  $("#watchCount").textContent = savedMovies.length;
  watchlistGrid.innerHTML = savedMovies.map(createMovieCard).join("");
  $("#watchlistEmpty").classList.toggle("hidden", savedMovies.length > 0);
}

function toggleWatchlist(id) {
  if (isSaved(id)) {
    watchlist = watchlist.filter(movieId => movieId !== id);
    showToast("Removed from your watchlist.");
  } else {
    watchlist.push(id);
    showToast("Added to your watchlist!");
  }

  saveWatchlist();
  renderMovies();

  if (currentMovieId === id && !modal.classList.contains("hidden")) {
    $("#modalWatchBtn").textContent =
      isSaved(id) ? "♥ In Watchlist" : "+ Watchlist";
  }
}

function openDetails(id) {
  const movie = movies.find(item => item.id === id);
  if (!movie) return;

  currentMovieId = id;
  $("#modalPoster").src = movie.poster;
  $("#modalPoster").alt = `${movie.title} poster`;
  $("#modalPoster").onerror = function () {
    this.onerror = null;
    this.src = "https://placehold.co/400x570/191923/ff4267?text=CineStream";
  };

  $("#modalTitle").textContent = movie.title;
  $("#modalMeta").textContent =
    `${movie.year} · ${movie.genre} · ★ ${movie.rating}/10`;
  $("#modalDescription").textContent = movie.description;
  $("#modalWatchBtn").textContent =
    isSaved(id) ? "♥ In Watchlist" : "+ Watchlist";

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  $("#closeModal").focus();
}

function closeDetails() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
  currentMovieId = null;
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  if (button.dataset.action === "toggle") toggleWatchlist(id);
  if (button.dataset.action === "details") openDetails(id);
});

searchInput.addEventListener("input", renderMovies);
genreFilter.addEventListener("change", () => {
  activeGenre = "All";
  document.querySelectorAll(".chip").forEach(chip => {
    chip.classList.toggle("active", chip.dataset.genre === "All");
  });
  renderMovies();
});
sortFilter.addEventListener("change", renderMovies);

$("#genreChips").addEventListener("click", event => {
  const chip = event.target.closest("[data-genre]");
  if (!chip) return;

  activeGenre = chip.dataset.genre;
  genreFilter.value = "All";

  document.querySelectorAll(".chip").forEach(item => {
    item.classList.toggle("active", item === chip);
  });

  renderMovies();
});

$("#closeModal").addEventListener("click", closeDetails);

modal.addEventListener("click", event => {
  if (event.target === modal) closeDetails();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.classList.contains("hidden")) {
    closeDetails();
  }
});

$("#modalWatchBtn").addEventListener("click", () => {
  if (currentMovieId !== null) toggleWatchlist(currentMovieId);
});

$("#trailerBtn").addEventListener("click", () => {
  const movie = movies.find(item => item.id === currentMovieId);
  if (!movie) return;

  const url = "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(movie.title + " official trailer");

  window.open(url, "_blank", "noopener,noreferrer");
});

// Theme preference
const savedTheme = readStorage("cinestream-theme", "dark");
if (savedTheme === "light") document.body.classList.add("light");

function updateThemeButton() {
  $("#themeBtn").textContent =
    document.body.classList.contains("light") ? "☾" : "☀";
}

$("#themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("light");

  const theme = document.body.classList.contains("light") ? "light" : "dark";

  try {
    localStorage.setItem("cinestream-theme", JSON.stringify(theme));
  } catch {
    // Theme still works for the current page session.
  }

  updateThemeButton();
});

updateThemeButton();
renderMovies();
