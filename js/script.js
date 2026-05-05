// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if(hamburger){
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('show');
      if(navLinks.style.display === 'flex') navLinks.style.display = 'none';
      else navLinks.style.display = 'flex';
    });
  }

  // Contact form handler
  const form = document.getElementById('bookingForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('name')?.value;
      const mobile = document.getElementById('mobile')?.value;
      if(name && mobile && mobile.length >= 10){
        document.getElementById('formMessage').innerHTML = `✅ Thanks ${name}! We'll contact you on ${mobile} within 2 hours.`;
        form.reset();
      } else {
        document.getElementById('formMessage').innerHTML = '❌ Please enter valid mobile number';
      }
    });
  }

  // Swiper reviews
  if(typeof Swiper !== 'undefined'){
    new Swiper('.review-slider', {
      loop: true,
      autoplay: { delay: 3000 },
      pagination: { el: '.swiper-pagination', clickable: true },
      slidesPerView: 1,
      spaceBetween: 20,
      breakpoints: { 768: { slidesPerView: 2 } }
    });
  }
  
  // fix navigation on smaller screens
  if(window.innerWidth < 800){
    const nav = document.querySelector('.nav-links');
    if(nav) nav.style.display = 'none';
  }
  window.addEventListener('resize', () => {
    const nav = document.querySelector('.nav-links');
    if(window.innerWidth > 800 && nav) nav.style.display = 'flex';
    if(window.innerWidth < 800 && nav && !nav.classList.contains('show')) nav.style.display = 'none';
  });
});