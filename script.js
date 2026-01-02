// Heart animation function
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';
    
    // Random starting position
    const startX = Math.random() * window.innerWidth;
    heart.style.left = startX + 'px';
    
    // Random animation duration
    const duration = 2 + Math.random() * 2; // 2-4 seconds
    heart.style.animationDuration = duration + 's';
    
    // Random delay
    const delay = Math.random() * 0.5;
    heart.style.animationDelay = delay + 's';
    
    // Random size
    const size = 15 + Math.random() * 15; // 15-30px
    heart.style.fontSize = size + 'px';
    
    document.getElementById('hearts-container').appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, (duration + delay) * 1000);
}

// Create multiple hearts
function createHearts(count = 20) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            createHeart();
        }, i * 100); // Stagger the hearts
    }
}

// Trigger hearts on page load
window.addEventListener('load', () => {
    createHearts(25);
});

// Also trigger on DOMContentLoaded for faster appearance
document.addEventListener('DOMContentLoaded', () => {
    createHearts(25);
});

// Trigger hearts when navigating between pages
// This will work when using browser navigation
window.addEventListener('pageshow', (event) => {
    createHearts(25);
});

// Trigger hearts when page becomes visible
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        createHearts(20);
    }
});

// Also trigger on focus (when switching back to tab)
window.addEventListener('focus', () => {
    createHearts(15);
});

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Photo Modal Functionality
function initPhotoModal() {
    const modal = document.getElementById('photoModal');
    const modalPhoto = document.getElementById('modalPhoto');
    const closeBtn = document.querySelector('.modal-close');
    const photos = document.querySelectorAll('.memory-photo, .banner-photo');

    // Open modal when photo is clicked
    photos.forEach(photo => {
        photo.addEventListener('click', function() {
            modalPhoto.src = this.src;
            modalPhoto.alt = this.alt;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    });

    // Close modal when close button is clicked
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        });
    }

    // Close modal when clicking outside the image
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        }
    });

    // Close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        }
    });
}

// Initialize photo modal when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initPhotoModal();
});

// Also initialize on page load (for pages that might load differently)
window.addEventListener('load', () => {
    initPhotoModal();
});

