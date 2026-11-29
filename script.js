// This waits for the entire page to load before starting
window.addEventListener('load', () => {
    
    // We set a 'Timeout' (a timer)
    // 3500 milliseconds = 3.5 seconds
    setTimeout(() => {
        // Find the splash screen by its ID
        const splash = document.getElementById('splash');
        
        // Add the 'hidden' class we created in CSS
        // This triggers the 1-second fade out
        splash.classList.add('hidden');
        
    }, 4500); 
});

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const nextBtn = document.getElementById('nextBtn');

// FUNCTION: Moves to the next slide
function nextSlide() {
    // Remove 'active' from the current slide
    slides[currentSlide].classList.remove('active');
    
    // Increment index, but reset to 0 if it reaches the end (the loop)
    currentSlide = (currentSlide + 1) % slides.length;
    
    // Add 'active' to the new slide
    slides[currentSlide].classList.add('active');
}

// EVENT: User clicks the arrow button
nextBtn.addEventListener('click', () => {
    nextSlide();
    // Restart the auto-timer if the user clicks manually
    resetTimer();
});

// AUTO-TRANSITION: Runs nextSlide every 6 seconds (6000 milliseconds)
let slideInterval = setInterval(nextSlide, 6000);

function resetTimer() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 6000);
}

//https://soccer100.st/ 
