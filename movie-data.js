(function () {
  const ALLOWED_DOMAINS = [
    "muzammilshah51214.github.io",
    "www.muzammilshah51214.github.io"
  ];

  const currentHost = window.location.hostname.toLowerCase();
  const isAuthorized = ALLOWED_DOMAINS.includes(currentHost);

  const moviesData = [
    {
      title: "Zombied 2026",
      year: "2026",
      streamUrl: "https://intlvodv2.akamaized.net/PAKISTANIMOVIES/ZombeidfullmovieWithoutMN/master.m3u8",
      poster: "https://d34080pnh6e62j.cloudfront.net/images/NewVideoOnDemandThumb/1793355066324x432.jpg",
      alt: "Zombied"
    },
    {
      title: "Love-Guru-2025",
      year: "2025",
      streamUrl: "https://github.com/MuzammilShah51214/Turkish-Dramas/releases/download/Love-Guru-2025/3199737_720p.mp4",
      poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkQl9pNkgKLSbCklCbtY1BsItqtq_pnSROy_GhgXVQXz9eIWuqAZ0bAyk&s=10",
      alt: "Love-Guru-2025"
    },
    {
      title: "psycho-2026",
      year: "2025",
      streamUrl: "https://github.com/MuzammilShah51214/Pakistani-Movies/releases/download/Psycho-2026/psycho-2026-urdu-cleaned-720p-hq-hdtc-x264-vidomon.mp4",
      poster: "https://images.moviebuff.com/a6a1f6ce-9632-4b3f-81ad-47ca2241377c?w=500",
      alt: "psycho-2026"
    }
  ];

  window.renderProtectedMovies = function () {
    const grid = document.getElementById("movieGrid");
    const countEl = document.getElementById("movie-count");
    if (!grid) return;

    grid.innerHTML = "";

    if (!isAuthorized) {
      grid.innerHTML = `<p style="padding:16px;color:#ff4d6d;">Movies are only available on the official GitHub Pages website.</p>`;
      if (countEl) countEl.textContent = "0 titles";
      return;
    }

    moviesData.forEach((movie) => {
      const card = document.createElement("div");
      card.className = "stream-option";
      card.dataset.title = movie.title;
      card.dataset.year = movie.year;
      card.dataset.fav = "false";

      card.addEventListener("click", function () {
        if (typeof loadPlayer === "function") {
          loadPlayer(movie.streamUrl, movie.title);
        }
      });

      const favBtn = document.createElement("button");
      favBtn.className = "fav-btn";
      favBtn.type = "button";
      favBtn.title = "Add to Favorites";
      favBtn.textContent = "♡";
      favBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        if (typeof toggleFavorite === "function") {
          toggleFavorite(favBtn);
        }
      });

      const overlay = document.createElement("div");
      overlay.className = "watching-overlay";
      overlay.innerHTML = `<span class="watching-pill">Watching</span>`;

      const img = document.createElement("img");
      img.src = movie.poster;
      img.alt = movie.alt;
      img.loading = "lazy";

      const titleP = document.createElement("p");
      titleP.textContent = movie.title;

      card.appendChild(favBtn);
      card.appendChild(overlay);
      card.appendChild(img);
      card.appendChild(titleP);
      grid.appendChild(card);
    });

    if (typeof updateFavoriteButtons === "function") {
      updateFavoriteButtons();
    }
    if (typeof applyFilterAndSort === "function") {
      applyFilterAndSort();
    }
  };
})();
