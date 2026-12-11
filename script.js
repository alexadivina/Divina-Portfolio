const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let currentId = '';

    sections.forEach(section => {
        const sectionPos = section.offsetTop - 90;
        if (window.scrollY >= sectionPos) {
            currentId = section.getAttribute('id');
        }
    });
    navlinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentId) {
            link.classList.add('active');

        }
    });
});

// Music player
const musicBtn = document.getElementById('music-btn');
const bgMusic = document.getElementById('bg-music');

bgMusic.volume = 0.4;

musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.classList.add('playing');
        musicBtn.textContent = '⏸️';
    } else {
        bgMusic.pause();
        musicBtn.classList.remove('playing');
        musicBtn.textContent = '🎵';
    }
});

    

    