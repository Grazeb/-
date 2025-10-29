document.addEventListener("DOMContentLoaded", function() {
  // Fade-Up Animation
  const faders = document.querySelectorAll('.fade-up');
  const appearOptions = { threshold:0.2 };
  const appearOnScroll = new IntersectionObserver(function(entries, observer){
    entries.forEach(entry=>{
      if(!entry.isIntersecting) return;
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    });
  }, appearOptions);
  faders.forEach(fader=>appearOnScroll.observe(fader));

  // Back to Top Button
  const backToTopBtn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
  });
  backToTopBtn.addEventListener('click', () => { window.scrollTo({ top:0, behavior:'smooth' }); });

  // Active Menu on Scroll
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section=>{
      const sectionTop = section.offsetTop - 100;
      if(pageYOffset >= sectionTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link=>{
      link.classList.remove('active');
      if(link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  });
});
