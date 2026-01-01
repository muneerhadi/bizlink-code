// Add active class on hover
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('mouseenter', function() {
        // Remove active class from all links
        document.querySelectorAll('nav a').forEach(l => l.classList.remove('active'));
        // Add active class to hovered link
        this.classList.add('active');
    });
    
    
});

// Optional: Keep active based on current page
const currentPage = window.location.pathname.split('/').pop();
document.querySelectorAll('nav a').forEach(link => {
    if(link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});