import './style.css'
import AOS from 'aos'
import 'aos/dist/aos.css'
import photo from './assets/photo.jpg'

document.querySelector('#app').innerHTML = `
  <main class="min-h-screen">
    <header class="site-header">
      <a class="brand" href="#accueil" aria-label="Retour en haut de page">KB<span>.</span></a>
      <nav aria-label="Navigation principale">
        <a href="#profil">Profil</a>
        <a href="#experience">Expériences</a>
        <a href="#formation">Formation</a>
        <a class="nav-contact" href="#contact">Me contacter <span aria-hidden="true">↗</span></a>
      </nav>
    </header>

    <section class="hero" id="accueil">
      <div class="hero-copy" data-aos="fade-up">
        <p class="eyebrow"><span class="status-dot"></span> À la recherche d'un stage · 6 mois</p>
        <div class="hero-identity">
          <img class="portrait" src="${photo}" alt="Portrait de Konstantina Bovolou" width="144" height="144" fetchpriority="high" />
          <h1>Konstantina<br /><span>Bovolou</span></h1>
        </div>
        <p class="hero-title">Stratégie &amp; management<br class="desktop-break" /> à l'international</p>
        <p class="hero-intro">Étudiante à l'Université Paris-Saclay, je m'intéresse aux projets à impact, à la coopération internationale et à l'analyse stratégique.</p>
        <a class="button button-primary" href="#contact">Échangeons <span aria-hidden="true">↗</span></a>
      </div>
      <div class="hero-aside" data-aos="fade-left" data-aos-delay="150">
        <span class="hero-index">01 / 06</span>
        <div class="hero-mark" aria-hidden="true">
          <span class="mark-circle"></span>
          <span class="mark-line"></span>
          <span class="mark-caption">Curiosité<br />&amp; impact</span>
        </div>
        <p>Basée à Paris<br />Mobile à l'international</p>
      </div>
      <a class="scroll-cue" href="#profil"><span></span> Défiler pour découvrir</a>
    </section>

    <section class="section profile-section" id="profil">
      <div class="section-label" data-aos="fade-up"><span>01</span> Profil</div>
      <div class="profile-content" data-aos="fade-up" data-aos-delay="100">
        <p class="section-kicker">Une approche globale, une attention au détail.</p>
        <h2>Faire avancer les projets<br />qui <em>comptent.</em></h2>
        <div class="profile-bottom">
          <p>Formée au pilotage stratégique, à la gestion de projets complexes et à l'analyse de marché, j'allie expérience de terrain et compréhension des enjeux internationaux. Mon parcours m'a menée de la diplomatie et des organisations internationales au conseil et à la gestion de comptes.</p>
          <div class="profile-note"><span class="note-icon">✳</span><p>Prochaine étape<br /><strong>Stage de 6 mois<br />dès le 1er mars 2027</strong></p></div>
        </div>
      </div>
    </section>

    <section class="section experience-section" id="experience">
      <div class="section-label" data-aos="fade-up"><span>02</span> Expériences</div>
      <div class="section-main">
        <div class="section-heading" data-aos="fade-up">
          <p class="section-kicker">Parcours professionnel</p>
          <h2>Des idées aux<br /><em>résultats.</em></h2>
        </div>
        <div class="timeline">
          <article class="job-card" data-aos="fade-up">
            <div class="job-meta"><span>Avril 2025 — Août 2026</span><span>Athènes</span></div>
            <h3>Junior Account Manager</h3>
            <p class="company">Gravity the Newtons</p>
            <ul>
              <li>Gestion d'un portefeuille de 10 clients multisectoriels, avec des budgets pouvant atteindre 750&nbsp;000&nbsp;€ : Pfizer, Gilead, Amgen, Fourlis Group (IKEA, Intersport), Trade Estates et Foot Locker.</li>
              <li>Traduction des objectifs clients en plans d'action, suivi des KPI et indicateurs d'impact, analyses de marché et coordination d'équipes transversales.</li>
              <li>Projet phare : The Ellinikon, projet de régénération urbaine de Lamda Development. Planification opérationnelle, suivi budgétaire et coordination de parties prenantes en Europe, Amérique du Nord et Australie.</li>
            </ul>
            <div class="tag-list"><span>Gestion de comptes</span><span>Stratégie</span><span>Coordination</span></div>
          </article>

          <article class="job-card" data-aos="fade-up">
            <div class="job-meta"><span>Mai 2024 — Mars 2025</span><span>Athènes</span></div>
            <h3>Project Associate — World Bank Group</h3>
            <p class="company">Kapa Research · Projet Enterprise Business, marché britannique</p>
            <ul>
              <li>Analyse de plus de 10&nbsp;000 entreprises britanniques, tous secteurs confondus, pour identifier les inefficacités de marché, les écarts de productivité et les freins à la croissance.</li>
              <li>Élaboration de recommandations fondées sur les données, conformément aux méthodologies et standards du World Bank Group, au service d'un développement économique inclusif.</li>
            </ul>
            <div class="tag-list"><span>Analyse de données</span><span>Recherche</span><span>Développement économique</span></div>
          </article>

          <article class="job-card" data-aos="fade-up">
            <div class="job-meta"><span>Octobre 2023 — Janvier 2024</span><span>Paris</span></div>
            <h3>Stagiaire · Délégation permanente de la Grèce auprès de l'UNESCO</h3>
            <ul>
              <li>Veille et analyse sur le développement durable, l'environnement, l'éducation, l'égalité des genres et la jeunesse ; rédaction de notes, discours et présentations à destination de décideurs.</li>
              <li>Coordination d'une équipe de quatre stagiaires lors de la 42ᵉ session de la Conférence générale de l'UNESCO, en lien direct avec l'Ambassadeur et deux diplomates ; participation aux négociations multilatérales.</li>
              <li>Gestion de bout en bout du Prix UNESCO-Grèce « Melina Mercouri » et coordination d'événements, d'expositions et d'échanges culturels durant la présidence grecque du groupe des pays de l'UE.</li>
            </ul>
            <div class="tag-list"><span>Diplomatie</span><span>Gestion de projet</span><span>Événementiel</span></div>
          </article>

          <article class="job-card" data-aos="fade-up">
            <div class="job-meta"><span>Mars 2023 — Juin 2024</span><span>Athènes</span></div>
            <h3>Stagiaire · ELIAMEP EU YOUTH HUB</h3>
            <p class="company">Département Réseaux sociaux &amp; Activités</p>
            <ul>
              <li>Conception et animation d'ateliers et d'événements de sensibilisation à l'engagement des jeunes.</li>
              <li>Création de contenus engageants et coordination des équipes sur les réseaux sociaux.</li>
            </ul>
          </article>

          <article class="job-card" data-aos="fade-up">
            <div class="job-meta"><span>Octobre 2022 — Janvier 2023</span><span>Athènes</span></div>
            <h3>Stagiaire · Ministère des Affaires étrangères</h3>
            <p class="company">Direction des Relations extérieures de l'UE</p>
            <ul>
              <li>Contribution à des notes d'information, rapports et présentations sur les relations internationales, les politiques extérieures européennes et les affaires régionales.</li>
              <li>Soutien à la gestion et à l'organisation de réunions et d'événements diplomatiques.</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="section education-section" id="formation">
      <div class="section-label" data-aos="fade-up"><span>03</span> Formation</div>
      <div class="section-main">
        <div class="section-heading" data-aos="fade-up">
          <p class="section-kicker">Apprendre, comprendre, agir</p>
          <h2>Un parcours<br /><em>international.</em></h2>
        </div>
        <div class="education-list" data-aos="fade-up" data-aos-delay="100">
          <article class="education-item">
            <span class="education-year">2026 — 2028</span>
            <div><h3>Master 1 Stratégie et Management à l'International</h3><p>Université Paris-Saclay</p></div>
            <span class="education-arrow" aria-hidden="true">↗</span>
          </article>
          <article class="education-item">
            <span class="education-year">2019 — 2023</span>
            <div><h3>Licence · Études internationales, européennes et régionales</h3><p>Université Panteion, Athènes</p></div>
            <span class="education-arrow" aria-hidden="true">↗</span>
          </article>
          <article class="education-item">
            <span class="education-year">Jan. — Juin 2022</span>
            <div><h3>Programme Erasmus · Droit international et science politique</h3><p>Université Paris Nanterre</p></div>
            <span class="education-arrow" aria-hidden="true">↗</span>
          </article>
        </div>
        <div class="additional-training" data-aos="fade-up">
          <div>
            <p class="mini-heading">Séminaires &amp; certifications</p>
            <ul>
              <li>Applications de l'IA dans les organisations et stratégie d'entreprise <span>AXIA · 2025/26</span></li>
              <li>Gestion de crise et évaluation stratégique des risques <span>ANT1 MediaLab · 2025/26</span></li>
              <li>BrevetAI — Formule avancée <span>En cours</span></li>
              <li>Suite Microsoft Office (Word, Excel, PowerPoint) <span>UNICERT · 2025</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section skills-section" id="competences">
      <div class="section-label" data-aos="fade-up"><span>04</span> Compétences</div>
      <div class="section-main">
        <div class="section-heading" data-aos="fade-up">
          <p class="section-kicker">Savoir-faire</p>
          <h2>Relier les points,<br /><em>créer de l'élan.</em></h2>
        </div>
        <div class="skills-grid" data-aos="fade-up" data-aos-delay="100">
          <div class="skill-card"><span>01</span><h3>Pilotage stratégique</h3><p>Gestion de projets complexes &amp; suivi budgétaire</p></div>
          <div class="skill-card"><span>02</span><h3>Coordination</h3><p>Planification multi-acteurs &amp; équipes transversales</p></div>
          <div class="skill-card"><span>03</span><h3>Analyse &amp; mesure</h3><p>Études de marché, données, reporting et KPI</p></div>
          <div class="skill-card"><span>04</span><h3>Outils digitaux</h3><p>Excel avancé, PowerPoint, Google Suite, IA &amp; Canva</p></div>
        </div>
      </div>
    </section>

    <section class="section language-section" id="langues">
      <div class="section-label" data-aos="fade-up"><span>05</span> Langues</div>
      <div class="section-main language-content" data-aos="fade-up" data-aos-delay="100">
        <div class="section-heading">
          <p class="section-kicker">Communiquer sans frontières</p>
          <h2>À l'aise dans<br /><em>trois langues.</em></h2>
        </div>
        <div class="language-list">
          <div><span class="language-name">Grec</span><span class="language-level">Langue maternelle</span><span class="language-bars"><i class="filled"></i><i class="filled"></i><i class="filled"></i><i class="filled"></i><i class="filled"></i></span></div>
          <div><span class="language-name">Anglais</span><span class="language-level">C2 · Proficiency<br />IELTS 7.5/9</span><span class="language-bars"><i class="filled"></i><i class="filled"></i><i class="filled"></i><i class="filled"></i><i class="filled"></i></span></div>
          <div><span class="language-name">Français</span><span class="language-level">C1 · DALF<br />Niveau professionnel</span><span class="language-bars"><i class="filled"></i><i class="filled"></i><i class="filled"></i><i class="filled"></i><i></i></span></div>
        </div>
      </div>
    </section>

    <footer class="contact-section" id="contact">
      <div class="footer-top" data-aos="fade-up">
        <p class="section-kicker">06 · Contact</p>
        <h2>Et si on faisait<br /><em>équipe ?</em></h2>
        <p class="footer-note">Disponible pour un stage de 6 mois à partir du 1er mars 2027.</p>
        <a class="button button-light" href="mailto:konstantinampovolou@gmail.com">Parlons de votre projet <span aria-hidden="true">↗</span></a>
      </div>
      <div class="footer-bottom">
        <a class="footer-email" href="mailto:konstantinampovolou@gmail.com">konstantinampovolou@gmail.com</a>
        <a href="tel:+33651311407">+33 6 51 31 14 07</a>
        <a href="https://www.linkedin.com/in/konstantina-bovolou" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        <span class="copyright">© Konstantina Bovolou · 2026</span>
      </div>
    </footer>
  </main>
`

AOS.init({
  duration: 650,
  easing: 'ease-out-cubic',
  once: true,
  offset: 48,
  disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
})
