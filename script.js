import movies from "./movieList.js";

function renderMovies () {
    const output = document.querySelector("main");
    const html = movies.map(movie => movieTemplate(movie))
    output.innerHTML = html.join("");
}

function movieTemplate(movies) {
    return `<div class="movie">
        <img class="poster" src="${movies.img}" alt="${movies.name}">
        <section class="details">
            <h3>${movies.name}</h3>
            <p>${movies.description}</p>
            <img class="rating" src="${movies.rating}" alt="${movies.ratingAlt}">
        </section>
    </div>
    <hr>`;
}

const scrollToTopBtn = document.querySelector('.scroll-to-top');

window.addEventListener('scroll', () => {
  const scrollPosition = window.scrollY;
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;

  if (scrollPosition > 0 && scrollPosition + windowHeight < documentHeight - 1) {
    scrollToTopBtn.style.display = 'block';
  } else {
    scrollToTopBtn.style.display = 'none';
  }
});

scrollToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

renderMovies();

