import movies from "./movieList.js";

// Calculate and display statistics
function displayStats() {
    const totalMovies = movies.length;
    const recommendedMovies = movies.filter(movie => movie.rating === "checkMark.png").length;
    const skipMovies = movies.filter(movie => movie.rating === "bigX.png").length;

    // Animate the numbers counting up
    animateNumber('total-movies', totalMovies);
    animateNumber('recommended-movies', recommendedMovies);
    animateNumber('skip-movies', skipMovies);
}

function animateNumber(elementId, targetNumber) {
    const element = document.getElementById(elementId);
    let currentNumber = 0;
    const increment = Math.ceil(targetNumber / 30);
    
    const timer = setInterval(() => {
        currentNumber += increment;
        if (currentNumber >= targetNumber) {
            currentNumber = targetNumber;
            clearInterval(timer);
        }
        element.textContent = currentNumber;
    }, 50);
}

// Display featured movies (top rated ones)
function displayFeaturedMovies() {
    const featuredContainer = document.getElementById('featured-movies');
    
    // Get some highly rated movies for featured section
    const featuredMovies = movies
        .filter(movie => movie.rating === "checkMark.png")
        .slice(0, 3); // Show first 3 recommended movies

    const html = featuredMovies.map(movie => `
        <div class="featured-card">
            <img src="${movie.img}" alt="${movie.name}" class="featured-poster">
            <div class="featured-content">
                <h3>${movie.name}</h3>
                <p>${movie.description.substring(0, 120)}...</p>
                <div class="featured-rating">
                    <img src="${movie.rating}" alt="${movie.ratingAlt}" class="rating-icon">
                    <span>Recommended</span>
                </div>
            </div>
        </div>
    `).join('');

    featuredContainer.innerHTML = html;
}

// Display recent favorites
function displayRecentFavorites() {
    const recentContainer = document.getElementById('recent-favorites');
    
    // Get last few recommended movies
    const recentFavorites = movies
        .filter(movie => movie.rating === "checkMark.png")
        .slice(-4) // Get last 4 recommended movies
        .reverse(); // Show most recent first

    const html = recentFavorites.map(movie => `
        <div class="recent-card">
            <img src="${movie.img}" alt="${movie.name}" class="recent-poster">
            <div class="recent-info">
                <h4>${movie.name}</h4>
                <img src="${movie.rating}" alt="${movie.ratingAlt}" class="rating-icon-small">
            </div>
        </div>
    `).join('');

    recentContainer.innerHTML = html;
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    displayStats();
    displayFeaturedMovies();
    displayRecentFavorites();
});