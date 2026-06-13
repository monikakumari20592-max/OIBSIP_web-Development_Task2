// ================================================
// Monika Kumari — Portfolio
// script.js  |  Written by Monika
// ================================================


// ---- Custom cursor dot ----
const cursorDot = document.getElementById('cursorDot');

document.addEventListener('mousemove', e => {
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top  = e.clientY + 'px';
});

// grow cursor when hovering links or buttons
document.querySelectorAll('a, button, .skill-card, .project-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorDot.style.width   = '22px';
    cursorDot.style.height  = '22px';
    cursorDot.style.opacity = '0.5';
  });
  el.addEventListener('mouseleave', () => {
    cursorDot.style.width   = '10px';
    cursorDot.style.height  = '10px';
    cursorDot.style.opacity = '1';
  });
});


// ---- Navbar: shrink on scroll + active link ----
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {

  // shrink navbar
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // highlight active nav link
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav-link[href="#${id}"]`);
    if (!link) return;

    if (scrollY >= top && scrollY < top + height) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

});


// ---- Hamburger menu ----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  const spans  = hamburger.querySelectorAll('span');

  // animate spans into X shape when open
  if (isOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

// close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  });
});


// ---- Typing effect ----
// Words that cycle in the hero title line
const words   = ['Web Developer', 'Creative Designer', 'AI Enthusiast', 'Problem Solver'];
let   wIndex  = 0;   // current word index
let   cIndex  = 0;   // current character index
let   deleting = false;

const typedEl = document.getElementById('typedText');

function type() {
  const currentWord = words[wIndex];

  if (!deleting) {
    // typing forward — add one character
    typedEl.textContent = currentWord.slice(0, cIndex + 1);
    cIndex++;

    if (cIndex === currentWord.length) {
      // finished typing — pause then start deleting
      setTimeout(() => { deleting = true; type(); }, 1800);
      return;
    }
    setTimeout(type, 90);

  } else {
    // deleting — remove one character
    typedEl.textContent = currentWord.slice(0, cIndex - 1);
    cIndex--;

    if (cIndex === 0) {
      // finished deleting — move to next word
      deleting = false;
      wIndex   = (wIndex + 1) % words.length;
      setTimeout(type, 400);
      return;
    }
    setTimeout(type, 50);
  }
}

// start typing after a short delay
setTimeout(type, 800);


// ---- Scroll reveal ----
// Elements with data-reveal attribute fade in as they enter the viewport

function setupReveal() {
  const items = document.querySelectorAll('[data-reveal]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // stagger siblings using their index
        const siblings = [...entry.target.parentElement.children];
        const index    = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = (index * 0.1) + 's';
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(item => observer.observe(item));
}

setupReveal();


// ---- Skill bars animate when skills section is visible ----
function setupSkillBars() {
  const bars = document.querySelectorAll('.skill-bar');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar       = entry.target;
        const targetPct = bar.getAttribute('data-width');
        // small delay so the section reveal animation plays first
        setTimeout(() => {
          bar.style.width = targetPct + '%';
        }, 300);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

setupSkillBars();


// ---- Contact form: validation + success state ----
function sendMessage() {
  const name    = document.getElementById('cname').value.trim();
  const email   = document.getElementById('cemail').value.trim();
  const subject = document.getElementById('csubject').value.trim();
  const msg     = document.getElementById('cmsg').value.trim();
  const btn     = document.getElementById('contactBtn');
  const ok      = document.getElementById('formOk');

  // basic validation — all fields required
  if (!name || !email || !subject || !msg) {
    shakeElement(btn);
    return;
  }

  // email format check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    shakeElement(btn);
    return;
  }

  // success feedback
  btn.textContent      = 'Sent! 🌸';
  btn.style.background = 'linear-gradient(135deg, #86efac, #34d399)';
  ok.style.display     = 'block';

  // reset after 4 seconds
  setTimeout(() => {
    btn.textContent      = 'Send Message 💌';
    btn.style.background = '';
    ok.style.display     = 'none';
    document.getElementById('cname').value    = '';
    document.getElementById('cemail').value   = '';
    document.getElementById('csubject').value = '';
    document.getElementById('cmsg').value     = '';
  }, 4000);
}

// shake animation for invalid submit attempts
function shakeElement(el) {
  const moves = ['-7px', '7px', '-5px', '5px', '-3px', '0px'];
  let i = 0;
  const interval = setInterval(() => {
    el.style.transform = `translateX(${moves[i]})`;
    i++;
    if (i >= moves.length) {
      clearInterval(interval);
      el.style.transform = '';
    }
  }, 55);
}
