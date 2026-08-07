/* ============================================================
   CARROSSEL DE PROJETOS
   ============================================================ */
const track  = document.getElementById('track');
const slides = document.querySelectorAll('.slide');   // All — devolve a lista
const prev   = document.getElementById('prev');
const next   = document.getElementById('next');
const dotsEl = document.getElementById('dots');

const count = slides.length;
let active  = 0;

// cria as bolinhas dinamicamente
slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('role', 'tab');
  b.setAttribute('aria-label', 'Ir para o projeto ' + (i + 1));
  b.addEventListener('click', () => mostrar(i));
  dotsEl.appendChild(b);
});
const dots = dotsEl.querySelectorAll('button');

function mostrar(index){
  active = (index + count) % count;          // volta ao início / ao fim sozinho
  track.style.transform = `translateX(-${active * 100}%)`;
  dots.forEach((d, i) => d.setAttribute('aria-current', i === active));
  slides.forEach((s, i) => s.setAttribute('aria-hidden', i !== active));
}

next.addEventListener('click', () => mostrar(active + 1));
prev.addEventListener('click', () => mostrar(active - 1));

// navegação por teclado
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') mostrar(active + 1);
  if (e.key === 'ArrowLeft')  mostrar(active - 1);
});

// arrastar com o dedo (mobile)
let x0 = null;
track.addEventListener('touchstart', e => x0 = e.touches[0].clientX, {passive:true});
track.addEventListener('touchend', e => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 50) mostrar(active + (dx < 0 ? 1 : -1));
  x0 = null;
});

mostrar(0);

/* ============================================================
   MENU MOBILE
   ============================================================ */
const toggle = document.getElementById('navToggle');
const links  = document.getElementById('navLinks');

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.addEventListener('click', e => {
  if (e.target.tagName === 'A'){
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  }
});

/* ============================================================
   HEADER AO ROLAR
   ============================================================ */
const header = document.getElementById('header');
addEventListener('scroll', () => {
  header.classList.toggle('scrolled', scrollY > 10);
}, {passive:true});

/* ============================================================
   ANIMAÇÃO DE ENTRADA DAS SEÇÕES
   ============================================================ */
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, {threshold:.12});

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 6) * 70 + 'ms';
  io.observe(el);
});

/* ============================================================
   FORMULÁRIO  →  abre o e-mail já preenchido
   Para receber direto na caixa de entrada, troque por um
   serviço como Formspree: <form action="https://formspree.io/f/SEU_ID" method="POST">
   ============================================================ */
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');

form.addEventListener('submit', e => {
  e.preventDefault();

  const nome = form.nome.value.trim();
  const mail = form.email.value.trim();
  const msg  = form.mensagem.value.trim();

  if (!nome || !mail || !msg){
    note.textContent = 'Preencha todos os campos para enviar.';
    note.style.color = '#ff8080';
    return;
  }

  const assunto = encodeURIComponent(`Contato pelo portfólio — ${nome}`);
  const corpo   = encodeURIComponent(`${msg}\n\n—\n${nome}\n${mail}`);
  location.href = `mailto:leandro.hermes@abntecnologia.com?subject=${assunto}&body=${corpo}`;

  note.textContent = 'Abrindo seu app de e-mail...';
  note.style.color = '';
});

/* ano automático no rodapé */
document.getElementById('ano').textContent = new Date().getFullYear();