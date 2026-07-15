(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class{constructor(e=0,t=`Network Error`){this.status=e,this.text=t}},t={origin:`https://api.emailjs.com`,blockHeadless:!1,storageProvider:(()=>{if(!(typeof localStorage>`u`))return{get:e=>Promise.resolve(localStorage.getItem(e)),set:(e,t)=>Promise.resolve(localStorage.setItem(e,t)),remove:e=>Promise.resolve(localStorage.removeItem(e))}})()},n=e=>e?typeof e==`string`?{publicKey:e}:e.toString()===`[object Object]`?e:{}:{},r=(e,r=`https://api.emailjs.com`)=>{if(!e)return;let i=n(e);t.publicKey=i.publicKey,t.blockHeadless=i.blockHeadless,t.storageProvider=i.storageProvider,t.blockList=i.blockList,t.limitRate=i.limitRate,t.origin=i.origin||r},i=async(n,r,i={})=>{let a=await fetch(t.origin+n,{method:`POST`,headers:i,body:r}),o=await a.text(),s=new e(a.status,o);if(a.ok)return s;throw s},a=(e,t,n)=>{if(!e||typeof e!=`string`)throw`The public key is required. Visit https://dashboard.emailjs.com/admin/account`;if(!t||typeof t!=`string`)throw`The service ID is required. Visit https://dashboard.emailjs.com/admin`;if(!n||typeof n!=`string`)throw`The template ID is required. Visit https://dashboard.emailjs.com/admin/templates`},o=e=>{if(e&&e.toString()!==`[object Object]`)throw`The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/`},s=e=>e.webdriver||!e.languages||e.languages.length===0,c=()=>new e(451,`Unavailable For Headless Browser`),l=(e,t)=>{if(!Array.isArray(e))throw`The BlockList list has to be an array`;if(typeof t!=`string`)throw`The BlockList watchVariable has to be a string`},u=e=>!e.list?.length||!e.watchVariable,d=(e,t)=>e instanceof FormData?e.get(t):e[t],f=(e,t)=>{if(u(e))return!1;l(e.list,e.watchVariable);let n=d(t,e.watchVariable);return typeof n==`string`&&e.list.includes(n)},p=()=>new e(403,`Forbidden`),m=(e,t)=>{if(typeof e!=`number`||e<0)throw`The LimitRate throttle has to be a positive number`;if(t&&typeof t!=`string`)throw`The LimitRate ID has to be a non-empty string`},h=async(e,t,n)=>{let r=Number(await n.get(e)||0);return t-Date.now()+r},g=async(e,t,n)=>{if(!t.throttle||!n)return!1;m(t.throttle,t.id);let r=t.id||e;return await h(r,t.throttle,n)>0?!0:(await n.set(r,Date.now().toString()),!1)},_=()=>new e(429,`Too Many Requests`),v=async(e,r,l,u)=>{let d=n(u),m=d.publicKey||t.publicKey,h=d.blockHeadless||t.blockHeadless,v=d.storageProvider||t.storageProvider,y={...t.blockList,...d.blockList},b={...t.limitRate,...d.limitRate};return h&&s(navigator)?Promise.reject(c()):(a(m,e,r),o(l),l&&f(y,l)?Promise.reject(p()):await g(location.pathname,b,v)?Promise.reject(_()):i(`/api/v1.0/email/send`,JSON.stringify({lib_version:`4.4.1`,user_id:m,service_id:e,template_id:r,template_params:l}),{"Content-type":`application/json`}))},y=e=>{if(!e||e.nodeName!==`FORM`)throw`The 3rd parameter is expected to be the HTML form element or the style selector of the form`},b=e=>typeof e==`string`?document.querySelector(e):e,x={init:r,send:v,sendForm:async(e,r,o,l)=>{let u=n(l),d=u.publicKey||t.publicKey,m=u.blockHeadless||t.blockHeadless,h=t.storageProvider||u.storageProvider,v={...t.blockList,...u.blockList},x={...t.limitRate,...u.limitRate};if(m&&s(navigator))return Promise.reject(c());let S=b(o);a(d,e,r),y(S);let C=new FormData(S);return f(v,C)?Promise.reject(p()):await g(location.pathname,x,h)?Promise.reject(_()):(C.append(`lib_version`,`4.4.1`),C.append(`service_id`,e),C.append(`template_id`,r),C.append(`user_id`,d),i(`/api/v1.0/email/send-form`,C))},EmailJSResponseStatus:e};console.log(`🔍 Service ID :`,`service_8otcjcc`),console.log(`🔍 Template ID :`,`template_85mz87l`),console.log(`🔍 Public Key :`,`_U3Gm802KFSQGdWxU`),document.querySelector(`#app`).innerHTML=`
  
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
`;var S=document.querySelectorAll(`section`),C=document.getElementById(`hamburger`),w=document.getElementById(`menu`),T=document.getElementById(`typing`),E=document.getElementById(`topBtn`),D=document.querySelectorAll(`.menu a`),O=document.querySelector(`header`),k=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&e.target.classList.add(`show`)})});S.forEach(e=>{e.classList.add(`hidden`),k.observe(e)}),C.addEventListener(`click`,()=>{w.classList.toggle(`active`),C.classList.toggle(`active`)});var A=[`Développeuse Web`,`Développeuse Mobile`,`Étudiante en SIL`,`Passionnée par Laravel`],j=0,M=0;function N(){T&&(M<A[j].length?(T.textContent+=A[j].charAt(M),M++,setTimeout(N,100)):setTimeout(P,1500))}function P(){M>0?(T.textContent=A[j].substring(0,M-1),M--,setTimeout(P,50)):(j=(j+1)%A.length,setTimeout(N,300))}N(),window.addEventListener(`scroll`,()=>{window.scrollY>300?E.style.display=`block`:E.style.display=`none`}),E.addEventListener(`click`,()=>{window.scrollTo({top:0,behavior:`smooth`})}),window.addEventListener(`scroll`,()=>{window.scrollY>80?O.classList.add(`scrolled`):O.classList.remove(`scrolled`)}),window.addEventListener(`scroll`,()=>{let e=``;S.forEach(t=>{let n=t.offsetTop-120,r=t.offsetHeight;window.scrollY>=n&&window.scrollY<n+r&&(e=t.getAttribute(`id`))}),D.forEach(t=>{t.classList.remove(`active`),t.getAttribute(`href`)===`#`+e&&t.classList.add(`active`)})});var F=document.getElementById(`contact-form`),I=document.getElementById(`form-status`),L=`service_8otcjcc`,R=`template_85mz87l`,z=`_U3Gm802KFSQGdWxU`;function B(e,t=!0){I.textContent=e,I.style.color=t?`#4caf50`:`#f44336`,I.style.backgroundColor=`rgba(0,0,0,0.85)`,I.style.padding=`12px 20px`,I.style.borderRadius=`8px`,I.style.marginTop=`10px`,I.style.textAlign=`center`,I.style.border=t?`1px solid #4caf50`:`1px solid #f44336`,clearTimeout(I._timeout),I._timeout=setTimeout(()=>{I.textContent=``,I.style.backgroundColor=`transparent`,I.style.padding=`0`,I.style.border=`none`},5e3)}F&&F.addEventListener(`submit`,function(e){e.preventDefault(),B(`⏳ Envoi en cours...`,!0),x.sendForm(L,R,this,{publicKey:z}).then(e=>{B(`✅ Message envoyé avec succès !`,!0),F.reset()},e=>{B(`❌ Erreur : `+(e.text||`Veuillez réessayer.`),!1),console.error(`Erreur EmailJS :`,e)})});