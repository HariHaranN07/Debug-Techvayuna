document.addEventListener('DOMContentLoaded', () => {
    console.log('Netflix Clone Loaded Successfully!');
    
    // Add event listeners for interactive buttons
    const signInBtn = document.querySelector('.sign-in-btn');
    const watchNowBtn = document.querySelector('.cta-btn');
    
    if (signInBtn) {
        signInBtn.addEventListener('click', handleSignIn);
    }
    
    if (watchNowBtn) {
        watchNowBtn.addEventListener('click', handleWatchNow);
    }
    
    // Add event listeners for movie/show images
    const movieImages = document.querySelectorAll('.movie-grid img, .tv-show-grid img, .my-list-grid img');
    movieImages.forEach((img, index) => {
        img.addEventListener('click', () => {
            const movieTitle = img.alt || `Movie ${index + 1}`;
            playMovie(movieTitle);
        });
        
        // Add keyboard accessibility
        img.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const movieTitle = img.alt || `Movie ${index + 1}`;
                playMovie(movieTitle);
            }
        });
        
        // Make images focusable for keyboard navigation
        img.setAttribute('tabindex', '0');
    });
    
    // Add smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Handle Sign In button click
function handleSignIn() {
    alert('Sign In functionality would be implemented here. Redirecting to login page...');
    // In a real application, this would redirect to a login page
    // window.location.href = '/login';
}

// Handle Watch Now button click
function handleWatchNow() {
    alert('Welcome to Netflix! Browse our content below.');
    // Smooth scroll to movies section
    document.getElementById('movies').scrollIntoView({ behavior: 'smooth' });
}

// Handle movie/show play functionality
function playMovie(movieId) {
    alert(`Playing: ${movieId.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}`);
    // In a real application, this would open a video player
    console.log(`Starting playback for: ${movieId}`);
}