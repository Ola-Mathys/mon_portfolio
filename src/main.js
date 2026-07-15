import './style.css';
import emailjs from '@emailjs/browser';

// ===== VÉRIFICATION DES VARIABLES D'ENVIRONNEMENT =====
console.log('🔍 Service ID :', import.meta.env.VITE_EMAILJS_SERVICE_ID);
console.log('🔍 Template ID :', import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
console.log('🔍 Public Key :', import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

// ===== INJECTION DU HTML =====
document.querySelector('#app').innerHTML = `
  
  <main>
    <section class="hero" id="home">
      <div class="hero-text">
        <p>Bonjour, je suis</p>
        <h1>Olarewadjou Awatif</h1>
        <h2><span id="typing"></span></h2>
        <p>Je conçois des applications modernes, performantes et adaptées aux besoins des utilisateurs.</p>
        <a href="#projects" class="btn-primary">🚀 Voir mes projets</a>
        <a href="/cv.pdf" download class="btn-secondary">📄 Télécharger mon CV</a>
        <a href="#contact" class="scroll-down">↓</a>
      </div>
      <div class="hero-image">
        <img class="profile-photo" src="/images/awatif.png.jpeg" alt="Olarewadjou Awatif">
      </div>
    </section>

    <section class="about" id="about">
      <div class="about-image">
        <img src="/images/mathys.png.jpeg" alt="Olarewadjou Awatif">
      </div>
      <div class="about-content">
        <h2>À propos de moi</h2>
        <h3>Développeuse Web & Mobile</h3>
        <p>
          Je suis Olarewadjou Awatif, étudiante en Licence 2 Systèmes Informatiques et Logiciels.
          Passionnée par le développement d'applications, je conçois des solutions numériques modernes,
          performantes et adaptées aux besoins des utilisateurs.
        </p>
        <div class="about-info">
          <div><strong>Formation</strong><span>Licence 2 SIL</span></div>
          <div><strong>Spécialité</strong><span>Développement Web & Mobile</span></div>
          <div><strong>Localisation</strong><span>Bénin</span></div>
        </div>
        <a href="/cv.pdf" class="about-btn" download>Télécharger mon CV</a>
      </div>
    </section>

    <section class="skills" id="skills">
      <h2>Mes compétences</h2>
      <p class="skills-description">
        Mes domaines d'expertise pour concevoir des applications web et mobiles modernes, performantes et adaptées aux utilisateurs.
      </p>
      <div class="skills-container">
        <div class="skill-card">
          <div class="skill-icon">💻</div>
          <h3>Développement Frontend</h3>
          <p>Création d'interfaces modernes, responsives et interactives.</p>
          <div class="skill-tags"><span>HTML5</span><span>CSS3</span><span>JavaScript</span></div>
        </div>
        <div class="skill-card">
          <div class="skill-icon">⚙️</div>
          <h3>Développement Backend</h3>
          <p>Conception de la logique métier, API et applications de gestion.</p>
          <div class="skill-tags"><span>PHP</span><span>Laravel</span></div>
        </div>
        <div class="skill-card">
          <div class="skill-icon">🗄️</div>
          <h3>Bases de données</h3>
          <p>Conception, gestion et optimisation des bases de données relationnelles.</p>
          <div class="skill-tags"><span>MySQL</span><span>PostgreSQL</span><span>SQL</span></div>
        </div>
        <div class="skill-card">
          <div class="skill-icon">📱</div>
          <h3>Développement Mobile</h3>
          <p>Création d'applications mobiles multiplateformes.</p>
          <div class="skill-tags"><span>Flutter</span></div>
        </div>
        <div class="skill-card">
          <div class="skill-icon">🎨</div>
          <h3>UI / UX Design</h3>
          <p>Conception d'interfaces simples, élégantes et centrées utilisateur.</p>
          <div class="skill-tags"><span>Figma</span><span>Balsamiq</span></div>
        </div>
        <div class="skill-card">
          <div class="skill-icon">🔧</div>
          <h3>Outils & Méthodes</h3>
          <p>Gestion de versions et outils de développement.</p>
          <div class="skill-tags"><span>Git</span><span>GitHub</span><span>VS Code</span></div>
        </div>
      </div>
    </section>

    <section class="technologies" id="technologies">
      <h2>Technologies & Outils</h2>
      <p class="tech-description">
        Les technologies que j'utilise pour concevoir des applications web et mobiles modernes, performantes et adaptées aux besoins des utilisateurs.
      </p>
      <div class="tech-container">
        <div class="tech-card"><i class="devicon-laravel-original colored"></i><span>Laravel</span><small>Avancé</small><div class="tech-bar"><div class="progress laravel"></div></div></div>
        <div class="tech-card"><i class="devicon-php-plain colored"></i><span>PHP</span><small>Avancé</small><div class="tech-bar"><div class="progress php"></div></div></div>
        <div class="tech-card"><i class="devicon-mysql-original colored"></i><span>MySQL</span><small>Avancé</small><div class="tech-bar"><div class="progress mysql"></div></div></div>
        <div class="tech-card"><i class="devicon-postgresql-plain colored"></i><span>PostgreSQL</span><small>Intermédiaire</small><div class="tech-bar"><div class="progress postgres"></div></div></div>
        <div class="tech-card"><i class="devicon-html5-plain colored"></i><span>HTML5</span><small>Avancé</small><div class="tech-bar"><div class="progress html"></div></div></div>
        <div class="tech-card"><i class="devicon-css3-plain colored"></i><span>CSS3</span><small>Avancé</small><div class="tech-bar"><div class="progress css"></div></div></div>
        <div class="tech-card"><i class="devicon-javascript-plain colored"></i><span>JavaScript</span><small>Intermédiaire</small><div class="tech-bar"><div class="progress javascript"></div></div></div>
        <div class="tech-card"><i class="devicon-flutter-plain colored"></i><span>Flutter</span><small>Intermédiaire</small><div class="tech-bar"><div class="progress flutter"></div></div></div>
        <div class="tech-card"><i class="devicon-git-plain colored"></i><span>Git</span><small>Avancé</small><div class="tech-bar"><div class="progress git"></div></div></div>
        <div class="tech-card"><i class="devicon-github-original"></i><span>GitHub</span><small>Avancé</small><div class="tech-bar"><div class="progress github"></div></div></div>
      </div>
    </section>

    <section class="services" id="services">
      <h2>Mes services</h2>
      <div class="service-container">
        <div class="service-card"><h3>🌐 Création de sites web</h3><p>Création de sites modernes, rapides et adaptés aux téléphones.</p></div>
        <div class="service-card"><h3>💻 Applications de gestion</h3><p>Développement de solutions pour gérer vos activités.</p></div>
        <div class="service-card"><h3>🎨 Design d'interfaces</h3><p>Conception d'interfaces simples, élégantes et faciles à utiliser.</p></div>
      </div>
    </section>

    <section class="projects" id="projects">
      <h2>Mes projets</h2>
      <p class="projects-description">
        Découvrez quelques applications que j'ai conçues dans le cadre de mes projets académiques et personnels.
      </p>
      <div class="projects-container">
        <div class="project-card">
          <div class="project-image"><img src="/images/Ola's PHARMACIE.png.jpeg" alt="Ola's PHARMACIE"></div>
          <div class="project-content">
            <h3>Ola's PHARMACIE</h3>
            <p>Application de gestion de pharmacie permettant de gérer les médicaments, les stocks et les ventes.</p>
            <div class="project-tags"><span>Laravel</span><span>MySQL</span><span>Bootstrap</span></div>
            <div class="project-buttons">
              <a href="http://127.0.0.1:8000" target="_blank" class="demo-btn">🚀 Voir la démo</a>
              <a href="https://github.com/Ola-Mathys" target="_blank" class="github-btn"><i class="fa-brands fa-github"></i> GitHub</a>
            </div>
          </div>
        </div>
        <div class="project-card">
          <div class="project-image"><img src="/images/etudiants.png.png" alt="Gestion des mémoires"></div>
          <div class="project-content">
            <h3>Gestion des mémoires</h3>
            <p>Application permettant aux étudiants et responsables de gérer les mémoires jusqu'à la soutenance.</p>
            <div class="project-tags"><span>PHP</span><span>MySQL</span><span>HTML/CSS</span></div>
            <div class="project-buttons">
              <a href="http://localhost/memoires_app/" target="_blank" class="demo-btn">🚀 Voir la démo</a>
              <a href="https://github.com/Ola-Mathys/memoires_app" target="_blank" class="github-btn"><i class="fa-brands fa-github"></i> GitHub</a>
            </div>
          </div>
        </div>
        <div class="project-card">
          <div class="project-image"><img src="/images/traiteur.png.png" alt="Prestige Traiteur"></div>
          <div class="project-content">
            <h3>Prestige Traiteur</h3>
            <p>Application de gestion de service traiteur pour organiser les commandes et prestations.</p>
            <div class="project-tags"><span>HTML</span><span>CSS</span><span>JavaScript</span></div>
            <div class="project-buttons">
              <a href="http://localhost/traiteur/" target="_blank" class="demo-btn">🚀 Voir la démo</a>
              <a href="https://github.com/Ola-Mathys" target="_blank" class="github-btn"><i class="fa-brands fa-github"></i> GitHub</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="contact" id="contact">
      <h2>Contactez-moi</h2>
      <form id="contact-form">
        <input type="text" name="name" placeholder="Votre nom" required />
        <input type="email" name="email" placeholder="Votre email" required />
        <textarea name="message" placeholder="Votre message" required></textarea>
        <button type="submit">Envoyer</button>
        <div id="form-status"></div>
      </form>
      <div class="socials">
        <a href="https://github.com/Ola-Mathys" target="_blank"><i class="fa-brands fa-github"></i> GitHub</a>
        <a href="https://www.linkedin.com/in/Ola-Mathys" target="_blank"><i class="fa-brands fa-linkedin"></i> LinkedIn</a>
        <a href="https://wa.me/2290148601967" target="_blank"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
        <a href="mailto:olarewadjouawatif9@email@gmail.com">
          <i class="fa-solid fa-envelope"></i> Email
        </a>
      </div>
    </section>
  </main>

  <footer>
    <p>© 2026 Olarewadjou Awatif - Tous droits réservés</p>
  </footer>

  <button id="topBtn">↑</button>
`;

// ===== SÉLECTION DES ÉLÉMENTS =====
const sections = document.querySelectorAll('section');
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
const typing = document.getElementById('typing');
const topBtn = document.getElementById('topBtn');
const navLinks = document.querySelectorAll('.menu a');
const header = document.querySelector('header');

// ===== ANIMATION AU DÉFILEMENT =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

sections.forEach((section) => {
  section.classList.add('hidden');
  observer.observe(section);
});

// ===== MENU HAMBURGER =====
hamburger.addEventListener('click', () => {
  menu.classList.toggle('active');
  hamburger.classList.toggle('active'); // 👈 Ajoute cette ligne
});
// ===== EFFET DE TAPOTEMENT =====
const texts = [
  'Développeuse Web',
  'Développeuse Mobile',
  'Étudiante en SIL',
  'Passionnée par Laravel'
];
let textIndex = 0;
let charIndex = 0;

function typeEffect() {
  if (!typing) return;
  if (charIndex < texts[textIndex].length) {
    typing.textContent += texts[textIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    typing.textContent = texts[textIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseEffect, 50);
  } else {
    textIndex = (textIndex + 1) % texts.length;
    setTimeout(typeEffect, 300);
  }
}
typeEffect();

// ===== BOUTON RETOUR EN HAUT =====
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    topBtn.style.display = 'block';
  } else {
    topBtn.style.display = 'none';
  }
});
topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== HEADER SCROLLÉ =====
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ===== LIEN ACTIF =====
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    const height = section.offsetHeight;
    if (window.scrollY >= top && window.scrollY < top + height) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach((link) => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// ===== ENVOI DU FORMULAIRE AVEC EMAILJS =====
const form = document.getElementById('contact-form');
const statusDiv = document.getElementById('form-status');

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// Fonction pour afficher un message temporaire
function showStatusMessage(message, isSuccess = true) {
  statusDiv.textContent = message;
  statusDiv.style.color = isSuccess ? '#4caf50' : '#f44336';
  statusDiv.style.backgroundColor = 'rgba(0,0,0,0.85)';
  statusDiv.style.padding = '12px 20px';
  statusDiv.style.borderRadius = '8px';
  statusDiv.style.marginTop = '10px';
  statusDiv.style.textAlign = 'center';
  statusDiv.style.border = isSuccess ? '1px solid #4caf50' : '1px solid #f44336';

  // Effacer le message après 5 secondes
  clearTimeout(statusDiv._timeout);
  statusDiv._timeout = setTimeout(() => {
    statusDiv.textContent = '';
    statusDiv.style.backgroundColor = 'transparent';
    statusDiv.style.padding = '0';
    statusDiv.style.border = 'none';
  }, 5000);
}

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    showStatusMessage('⏳ Envoi en cours...', true);

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, this, {
        publicKey: PUBLIC_KEY,
      })
      .then(
        (response) => {
          showStatusMessage('✅ Message envoyé avec succès !', true);
          form.reset();
        },
        (error) => {
          showStatusMessage('❌ Erreur : ' + (error.text || 'Veuillez réessayer.'), false);
          console.error('Erreur EmailJS :', error);
        }
      );
  });
}