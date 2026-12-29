// Keep the header's active link in sync with the visible section.
const links = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('main section[id]');
function highlightSection() {
  let current = '#home';
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= innerHeight * 0.4) {
      current = '#' + section.id;
    }
  }
  for (const link of links) {
    if (link.hash === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlightSection, { passive: true });
highlightSection();
