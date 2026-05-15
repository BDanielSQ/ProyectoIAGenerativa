// Código JS principal: interacciones simples (menu, cookies, smooth scroll)
document.addEventListener('DOMContentLoaded', ()=>{
  // Mobile menu toggle
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  if(toggle){
    toggle.addEventListener('click', ()=>{
      nav.classList.toggle('open');
    });
  }

  // Smooth scroll for same-page links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if(target){target.scrollIntoView({behavior:'smooth',block:'start'});} 
    })
  });

  // Cookie banner
  const cookieBanner = document.getElementById('cookieBanner');
  const accept = document.getElementById('acceptCookies');
  if(!localStorage.getItem('raptorx.accepted')){
    cookieBanner.style.display='flex';
  } else { cookieBanner.style.display='none'; }
  accept.addEventListener('click', ()=>{localStorage.setItem('raptorx.accepted','1');cookieBanner.style.display='none';});
});
