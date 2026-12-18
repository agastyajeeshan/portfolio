const navbar = document.querySelector('.navbar');
const backToTop = document.querySelector('.back-to-top');
const navigationLinks = Array.from(navbar.querySelectorAll('a'));
const sections = navigationLinks.map(link => document.querySelector(link.hash));
let activeSection = -1;

function updateNavigation() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    backToTop.classList.toggle('show', window.scrollY > 300);

    const readingLine = window.innerHeight * 0.4;
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
    const currentSection = atBottom
        ? sections.length - 1
        : sections.findLastIndex(section => section.getBoundingClientRect().top <= readingLine);

    if (currentSection === activeSection) {
        return;
    }

    activeSection = currentSection;
    navigationLinks.forEach((link, index) => {
        if (index === activeSection) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('load', updateNavigation);
updateNavigation();
