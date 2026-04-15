'use strict';

// ---- NAVBAR ----
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

// Scroll solid class
window.addEventListener('scroll', () => {
  if (!navbar) return;
  navbar.classList.toggle('solid', window.scrollY > 50);
}, { passive: true });

// Hamburger toggle
if (hamburger && navLinks) {
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });
}

// ---- ACTIVE NAV LINK based on scroll ----
const sections  = document.querySelectorAll('section[id]');
const allLinks  = document.querySelectorAll('.nav-link');

if (sections.length && allLinks.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        allLinks.forEach(l => l.classList.remove('active'));
        const match = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (match) match.classList.add('active');
      }
    });
  }, { threshold: 0.35 });
  sections.forEach(s => observer.observe(s));
}

// ---- CONTACT FORM → WhatsApp ----
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = (id) => (document.getElementById(id) || {}).value || '';
    const nome       = f('nome').trim();
    const empresa    = f('empresa').trim();
    const cargo      = f('cargo').trim();
    const email      = f('email').trim();
    const telefone   = f('telefone').trim();
    const necessidade = f('necessidade').trim();

    if (!nome || !empresa || !cargo || !email || !telefone || !necessidade) {
      showToast('Preencha todos os campos obrigatórios.', 'error');
      return;
    }

    const text = encodeURIComponent(
      `Olá! Vim pelo site da Dizzz Treinamentos.\n\n` +
      `*Nome:* ${nome}\n*Empresa:* ${empresa}\n*Cargo:* ${cargo}\n` +
      `*E-mail:* ${email}\n*Telefone:* ${telefone}\n*Necessidade:* ${necessidade}`
    );
    window.open(`https://wa.me/5548992211250?text=${text}`, '_blank');
    showToast('Redirecionando para o WhatsApp ✓', 'success');
    form.reset();
  });
}

// ---- PHONE MASK ----
const phoneField = document.getElementById('telefone');
if (phoneField) {
  phoneField.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 10) v = v.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    else if (v.length > 6) v = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
    else if (v.length > 2) v = v.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
    e.target.value = v;
  });
}

// ---- TOAST ----
function showToast(msg, type = 'success') {
  document.querySelector('.dz-toast')?.remove();
  const t = document.createElement('div');
  t.className = 'dz-toast';
  t.textContent = msg;
  Object.assign(t.style, {
    position:'fixed', bottom:'100px', left:'50%',
    transform:'translateX(-50%) translateY(16px)',
    background: type === 'success' ? '#181818' : 'rgba(180,10,10,.9)',
    border:`1px solid ${type === 'success' ? 'rgba(255,255,255,.1)' : 'rgba(229,21,21,.5)'}`,
    color:'#fff', fontFamily:'Outfit,sans-serif', fontSize:'.9rem', fontWeight:'600',
    padding:'13px 28px', borderRadius:'999px', zIndex:'99999',
    backdropFilter:'blur(20px)', opacity:'0',
    transition:'all .35s ease', whiteSpace:'nowrap',
    boxShadow:'0 8px 32px rgba(0,0,0,.6)'
  });
  document.body.appendChild(t);
  requestAnimationFrame(() => {
    t.style.opacity = '1';
    t.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateX(-50%) translateY(10px)';
    setTimeout(() => t.remove(), 400);
  }, 3500);
}

// ---- SCROLL REVEAL ----
const revealEls = document.querySelectorAll('[data-reveal]');
if (revealEls.length) {
  const ro = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.style.cssText += 'opacity:1;transform:translateY(0);', i * 80);
        ro.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
  revealEls.forEach(el => {
    el.style.cssText += 'opacity:0;transform:translateY(28px);transition:opacity .65s ease,transform .65s ease;';
    ro.observe(el);
  });
}

console.log('%cDizzz Treinamentos', 'color:#e51515;font-size:18px;font-weight:900;font-family:Outfit,sans-serif;');
