// =========================================
// 1. MOVIE DATA
// To use real posters, add an "image" line to a movie, for example:
//   image: "images/dune.jpg"
// If there is no image, a colored box with the title is shown instead.
// =========================================
const movies = [
  {
    id: 1, title: "Dune: Part Two", year: 2024, genres: ["Sci-Fi", "Action"], rating: 8.9,
    trending: false, popular: false, colors: ["#3b2a1a", "#c27a2c"],
    director: "Denis Villeneuve", runtime: "2h 46m", cast: ["Timothée Chalamet", "Zendaya"],
    synopsis: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family."
  },
  {
    id: 2, title: "Blade Runner 2099", year: 2024, genres: ["Sci-Fi"], rating: 8.6,
    trending: true, popular: false, colors: ["#0b3b4f", "#1fb5c9"],
    director: "Maya Lin", runtime: "2h 05m", cast: ["Ren Okada", "Sofia Reyes"],
    synopsis: "A rogue android hunter uncovers a secret that could reignite a war between humans and machines."
  },
  {
    id: 3, title: "Midnight Protocol", year: 2024, genres: ["Thriller"], rating: 8.2,
    trending: true, popular: false, colors: ["#101820", "#2a6f7f"],
    director: "Jonas Stark", runtime: "1h 52m", cast: ["Hannah Cole", "Eli Varga"],
    synopsis: "A cybersecurity analyst has until dawn to stop a hidden program from shutting down the city."
  },
  {
    id: 4, title: "Velvet Horizon", year: 2023, genres: ["Romance"], rating: 7.9,
    trending: true, popular: false, colors: ["#4a1d3d", "#d9689a"],
    director: "Clara Bennett", runtime: "1h 48m", cast: ["Luca Moreno", "Ines Park"],
    synopsis: "Two strangers meet on a cross-country train and must decide if one week is enough to fall in love."
  },
  {
    id: 5, title: "Apex Velocity", year: 2024, genres: ["Action"], rating: 8.4,
    trending: true, popular: false, colors: ["#0d0d0d", "#f08a24"],
    director: "Ryan Holt", runtime: "2h 12m", cast: ["Dev Malhotra", "Kai Brooks"],
    synopsis: "A retired race driver is pulled back onto the track for one last high-stakes championship."
  },
  {
    id: 6, title: "The Last Encore", year: 2023, genres: ["Drama"], rating: 8.7,
    trending: true, popular: false, colors: ["#1c1c2b", "#8a6f5a"],
    director: "Isabel Duarte", runtime: "2h 02m", cast: ["Nora Hale", "Samuel Greene"],
    synopsis: "An aging opera singer returns to the stage for one final performance in the theater where she began."
  },
  {
    id: 7, title: "Night Shift Chaos", year: 2024, genres: ["Comedy"], rating: 7.8,
    trending: true, popular: false, colors: ["#2b1f10", "#e0b04a"],
    director: "Tom Riley", runtime: "1h 39m", cast: ["Jake Olsen", "Priya Shah"],
    synopsis: "Two hapless security guards accidentally lock themselves inside a museum on the busiest night of the year."
  },
  {
    id: 8, title: "Eclipse", year: 2022, genres: ["Sci-Fi"], rating: 8.8,
    trending: false, popular: true, colors: ["#05070d", "#3c7fb8"],
    director: "Helena Vos", runtime: "2h 20m", cast: ["Mateo Ruiz", "Ada Lind"],
    synopsis: "When a crew loses contact with Earth during a solar eclipse, they must repair their ship in total darkness."
  },
  {
    id: 9, title: "Crown Ashes", year: 2021, genres: ["Drama"], rating: 8.0,
    trending: false, popular: true, colors: ["#1a1410", "#7a4a2b"],
    director: "Owen Carter", runtime: "2h 31m", cast: ["Liam Brandt", "Amara Okoye"],
    synopsis: "Rival heirs fight for a throne that is slowly burning down around them."
  },
  {
    id: 10, title: "Nightfall Protocol", year: 2023, genres: ["Thriller"], rating: 7.6,
    trending: false, popular: true, colors: ["#071a1f", "#0e7c86"],
    director: "Sarah Quinn", runtime: "1h 58m", cast: ["Ben Adler", "Julia Ng"],
    synopsis: "A secret agent is framed for a crime and has one night to clear her name."
  },
  {
    id: 11, title: "Pharos", year: 2022, genres: ["Thriller"], rating: 7.4,
    trending: false, popular: true, colors: ["#0e1418", "#4f6d7a"],
    director: "Marco Bellini", runtime: "1h 44m", cast: ["Ana Costa", "Felix Hahn"],
    synopsis: "Two lighthouse keepers begin to suspect that something is hunting them from the sea."
  },
  {
    id: 12, title: "Les Amants de Paris", year: 2020, genres: ["Romance"], rating: 7.7,
    trending: false, popular: true, colors: ["#2a1a22", "#c9826b"],
    director: "Chloé Martin", runtime: "1h 36m", cast: ["Antoine Lefèvre", "Mina Ito"],
    synopsis: "A painter and a poet fall in love over a single rainy summer in the streets of Paris."
  },
  {
    id: 13, title: "The Gilded Alibi", year: 2023, genres: ["Thriller", "Comedy"], rating: 7.5,
    trending: false, popular: true, colors: ["#1c1a10", "#b89a4a"],
    director: "Victor Hale", runtime: "1h 50m", cast: ["Grace Ellis", "Théo Laurent"],
    synopsis: "A con artist with a perfect alibi must prove his innocence before the auction ends."
  },
  {
    id: 14, title: "Solaris: Echoes of Titan", year: 2024, genres: ["Sci-Fi", "Action", "Drama"], rating: 8.9,
    trending: false, popular: false, colors: ["#1a1f2e", "#d19a5b"],
    director: "Elena Rostova", runtime: "2h 28m", cast: ["Clara Thorne", "Marcus Chen"],
    synopsis: "When a deep-space telemetry station orbiting Saturn's largest moon goes dark, former mission commander Aria Vance is dispatched to recover the crew."
  },
  {
    id: 15, title: "Orbital Drift", year: 2023, genres: ["Sci-Fi"], rating: 8.4,
    trending: false, popular: false, colors: ["#050914", "#2b6cb0"],
    director: "Noah Brandt", runtime: "2h 03m", cast: ["Ivy Torres", "Oscar Lund"],
    synopsis: "A satellite engineer drifts off course and must find her way home before her oxygen runs out."
  },
  {
    id: 16, title: "Neon Meridian", year: 2022, genres: ["Action"], rating: 8.1,
    trending: false, popular: false, colors: ["#160a1f", "#e0457b"],
    director: "Kenji Sato", runtime: "2h 09m", cast: ["Rina Mori", "Daniel Cho"],
    synopsis: "A courier races through a neon-lit city while hunted by a rival syndicate."
  },
  {
    id: 17, title: "The Last Horizon", year: 2024, genres: ["Drama"], rating: 7.9,
    trending: false, popular: false, colors: ["#0f1620", "#5b7a99"],
    director: "Ella Brooks", runtime: "2h 15m", cast: ["Sam Owens", "Leila Haddad"],
    synopsis: "A family reunites on their late father's farm to decide what to do with the land."
  },
  {
    id: 18, title: "Cryo-Sleep", year: 2023, genres: ["Sci-Fi"], rating: 8.6,
    trending: false, popular: false, colors: ["#081822", "#3ea6c4"],
    director: "Ingrid Solberg", runtime: "1h 57m", cast: ["Tara Quinn", "Jonas Berg"],
    synopsis: "A sleeping crew wakes forty years early, and only one of them remembers why."
  },
  {
    id: 19, title: "Aetherius", year: 2021, genres: ["Sci-Fi"], rating: 8.2,
    trending: false, popular: false, colors: ["#1a1208", "#f0a040"],
    director: "Hiro Tanaka", runtime: "2h 06m", cast: ["Yuki Adachi", "Mark Feld"],
    synopsis: "Scientists discover a giant ring orbiting the sun and race to learn what it is for."
  }
];

// List of genre buttons shown on the page
const genres = ["All", "Action", "Comedy", "Romance", "Thriller", "Sci-Fi", "Drama"];

// =========================================
// 2. PAGE ELEMENTS (grabbed once so we can reuse them)
// =========================================
const searchInput = document.getElementById("search-input");
const genreChips = document.getElementById("genres");
const resultsSection = document.getElementById("results-section");
const resultsTitle = document.getElementById("results-title");
const resultsGrid = document.getElementById("results-grid");
const resultsEmpty = document.getElementById("results-empty");
const trendingSection = document.getElementById("trending-section");
const popularSection = document.getElementById("popular-section");
const trendingGrid = document.getElementById("trending-grid");
const popularGrid = document.getElementById("popular-grid");
const watchlistGrid = document.getElementById("watchlist-grid");
const watchlistEmpty = document.getElementById("watchlist-empty");
const detailsContent = document.getElementById("details-content");
const similarGrid = document.getElementById("similar-grid");

// =========================================
// 3. APP STATE (values that change while the user uses the site)
// =========================================
let currentGenre = "All";     // genre picked with the chips
let currentSearch = "";       // text typed in the search box
let currentDetailsId = null;  // movie currently open on the details page

// Watchlist is a list of movie ids, saved in the browser's localStorage
// so it stays even after the page is refreshed.
let watchlist = JSON.parse(localStorage.getItem("cinescope-watchlist")) || [];

// =========================================
// 4. WATCHLIST HELPERS
// =========================================
function saveWatchlist() {
  localStorage.setItem("cinescope-watchlist", JSON.stringify(watchlist));
}

function isInWatchlist(id) {
  return watchlist.includes(id);
}

function toggleWatchlist(id) {
  if (isInWatchlist(id)) {
    watchlist = watchlist.filter(savedId => savedId !== id); // remove it
  } else {
    watchlist.push(id); // add it
  }
  saveWatchlist();
  refreshAll();
}

// =========================================
// 5. DRAWING MOVIE CARDS
// =========================================

// Returns the poster HTML: a real image if provided, otherwise a colored box
function getPosterHTML(movie) {
  if (movie.image) {
    return `<img src="${movie.image}" alt="${movie.title} poster">`;
  }
  return `<div class="poster-placeholder" style="background: linear-gradient(160deg, ${movie.colors[0]}, ${movie.colors[1]});">${movie.title}</div>`;
}

// Builds one movie card (the box with poster, rating and title)
function createMovieCard(movie) {
  const saved = isInWatchlist(movie.id);
  const card = document.createElement("article");
  card.className = "movie-card";

  card.innerHTML = `
    <div class="poster">
      ${getPosterHTML(movie)}
      <span class="rating-badge">⭐ ${movie.rating}</span>
      <button class="watch-btn ${saved ? "saved" : ""}" title="${saved ? "Remove from watchlist" : "Add to watchlist"}">
        ${saved ? "✔" : "🔖"}
      </button>
    </div>
    <div class="card-info">
      <h3>${movie.title}</h3>
      <p>${movie.year} • ${movie.genres[0]}</p>
    </div>
  `;

  // Clicking the card opens the details page
  card.addEventListener("click", () => openDetails(movie.id));

  // Clicking the bookmark button saves/removes the movie
  // stopPropagation stops the click from also opening the details page
  card.querySelector(".watch-btn").addEventListener("click", (event) => {
    event.stopPropagation();
    toggleWatchlist(movie.id);
  });

  return card;
}

// Puts a list of movies into a grid container
function renderGrid(container, movieList) {
  container.innerHTML = "";
  movieList.forEach(movie => container.appendChild(createMovieCard(movie)));
}

// =========================================
// 6. GENRE FILTER BUTTONS
// =========================================
function renderGenreChips() {
  genreChips.innerHTML = "";

  genres.forEach(genre => {
    const chip = document.createElement("button");
    chip.className = "chip" + (genre === currentGenre ? " active" : "");
    chip.textContent = genre;

    chip.addEventListener("click", () => {
      currentGenre = genre;
      renderGenreChips(); // redraw so the active chip changes
      renderHome();
    });

    genreChips.appendChild(chip);
  });
}

// =========================================
// 7. SEARCH + FILTER LOGIC
// =========================================

// Returns only the movies that match BOTH the genre and the search text
function getFilteredMovies() {
  const searchTerm = currentSearch.trim().toLowerCase();

  return movies.filter(movie => {
    const matchesGenre = currentGenre === "All" || movie.genres.includes(currentGenre);
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm);
    return matchesGenre && matchesSearch;
  });
}

// Shows either the Trending/Popular sections (no filter)
// or the search results (when searching or a genre is picked)
function renderHome() {
  const isFiltering = currentGenre !== "All" || currentSearch.trim() !== "";

  trendingSection.classList.toggle("hidden", isFiltering);
  popularSection.classList.toggle("hidden", isFiltering);
  resultsSection.classList.toggle("hidden", !isFiltering);

  if (isFiltering) {
    const results = getFilteredMovies();
    resultsTitle.textContent = `Showing ${results.length} movie${results.length === 1 ? "" : "s"}`;
    renderGrid(resultsGrid, results);
    resultsEmpty.classList.toggle("hidden", results.length > 0);
  } else {
    renderGrid(trendingGrid, movies.filter(movie => movie.trending));
    renderGrid(popularGrid, movies.filter(movie => movie.popular));
  }
}

// Search box: update results every time the user types
searchInput.addEventListener("input", () => {
  currentSearch = searchInput.value;
  renderHome();
});

// =========================================
// 8. WATCHLIST PAGE
// =========================================
function renderWatchlist() {
  const savedMovies = movies.filter(movie => isInWatchlist(movie.id));
  renderGrid(watchlistGrid, savedMovies);
  watchlistEmpty.classList.toggle("hidden", savedMovies.length > 0);
}

// =========================================
// 9. MOVIE DETAILS PAGE
// =========================================

// Fills the details page with one movie's information
function renderDetails(id) {
  const movie = movies.find(item => item.id === id);
  const saved = isInWatchlist(id);
  const trailerUrl = "https://www.youtube.com/results?search_query=" + encodeURIComponent(movie.title + " trailer");

  detailsContent.innerHTML = `
    <div class="details-grid">
      <div class="details-poster poster">${getPosterHTML(movie)}</div>

      <div class="details-info">
        <div class="meta-row">
          <span class="pill">${movie.year}</span>
          <span class="pill rating">⭐ ${movie.rating} / 10</span>
        </div>

        <h1>${movie.title}</h1>

        <div class="genre-row">
          ${movie.genres.map(genre => `<span class="genre-tag">${genre}</span>`).join("")}
        </div>

        <p class="synopsis">${movie.synopsis}</p>

        <div class="action-row">
          <button class="btn primary" id="details-watch-btn">
            ${saved ? "✔ In Watchlist" : "🔖 Add to Watchlist"}
          </button>
          <a class="btn outline" href="${trailerUrl}" target="_blank" rel="noopener">▶ Watch Trailer</a>
        </div>

        <div class="facts">
          <div><span>DIRECTOR</span><strong>${movie.director}</strong></div>
          <div><span>RUNTIME</span><strong>${movie.runtime}</strong></div>
          <div><span>TOP CAST</span><strong>${movie.cast.join(", ")}</strong></div>
        </div>
      </div>
    </div>
  `;

  // Button inside the details page
  document.getElementById("details-watch-btn").addEventListener("click", () => {
    toggleWatchlist(id);
  });

  // "Similar movies": other movies that share at least one genre (up to 5)
  const similar = movies
    .filter(item => item.id !== id && item.genres.some(genre => movie.genres.includes(genre)))
    .slice(0, 5);
  renderGrid(similarGrid, similar);
}

function openDetails(id) {
  currentDetailsId = id;
  renderDetails(id);
  showView("details");
}

// =========================================
// 10. SWITCHING BETWEEN PAGES (views)
// The site has three "views": home, details and watchlist.
// Only one is visible at a time.
// =========================================
const views = {
  home: "home-view",
  details: "details-view",
  watchlist: "watchlist-view"
};

function showView(name) {
  // Hide every view
  Object.values(views).forEach(viewId => {
    document.getElementById(viewId).classList.add("hidden");
  });

  // Show the one we want
  document.getElementById(views[name]).classList.remove("hidden");

  // Highlight the matching menu link
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.nav === name);
  });

  window.scrollTo(0, 0);
}

// Links with data-view jump to a view (and scroll to a section if they have an #id)
document.querySelectorAll("[data-view]").forEach(link => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showView(link.dataset.view);

    const target = link.getAttribute("href");
    if (target && target.length > 1) {
      document.querySelector(target).scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Hero buttons
document.getElementById("explore-btn").addEventListener("click", () => {
  showView("home");
  document.getElementById("discover").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("hero-watchlist-btn").addEventListener("click", () => {
  showView("watchlist");
});

// Search icon in the navbar: go home and focus the search box
document.getElementById("search-toggle").addEventListener("click", () => {
  showView("home");
  document.getElementById("discover").scrollIntoView({ behavior: "smooth" });
  searchInput.focus();
});

// Back button on the details page
document.getElementById("back-btn").addEventListener("click", () => {
  showView("home");
});

// =========================================
// 11. REFRESH AND START THE APP
// =========================================

// Redraws everything that depends on the watchlist
function refreshAll() {
  renderHome();
  renderWatchlist();

  const detailsOpen = !document.getElementById("details-view").classList.contains("hidden");
  if (detailsOpen && currentDetailsId !== null) {
    renderDetails(currentDetailsId);
  }
}

// Start-up code: runs once when the page loads
renderGenreChips();
renderHome();
renderWatchlist();
showView("home");
