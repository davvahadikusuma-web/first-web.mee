// Smooth scroll untuk navigasi
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Efek fade-in untuk galeri (opsional)
const artworks = document.querySelectorAll('.artwork');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

artworks.forEach(art => {
    art.style.opacity = 0;
    art.style.transform = 'translateY(20px)';
    art.style.transition = 'opacity 0.5s, transform 0.5s';
    observer.observe(art);
});