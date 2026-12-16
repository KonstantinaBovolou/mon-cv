import '@fontsource-variable/inter'
import './style.css'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import QRCode from 'qrcode'
import {
  BriefcaseBusiness,
  createIcons,
  FolderKanban,
  GraduationCap,
  Languages,
  Lightbulb,
  Link,
  Mail,
  MessageCircle,
  Phone,
  UserRound,
  Wrench,
} from 'lucide'

const dataElement = document.querySelector('#cv-data')
if (!dataElement) {
  throw new Error('CV data block #cv-data is missing from index.html')
}

const cvData = JSON.parse(dataElement.textContent)
const getInitialLanguage = () => {
  const queryLanguage = new URLSearchParams(window.location.search).get('lang')
  if (queryLanguage === 'fr' || queryLanguage === 'en') return queryLanguage
  try {
    return window.localStorage.getItem('konstantina-cv-language') === 'en' ? 'en' : 'fr'
  } catch (error) {
    console.warn('Unable to read the saved CV language preference.', error)
    return 'fr'
  }
}
const language = getInitialLanguage()

const mergeTranslation = (base, translation) => {
  if (Array.isArray(translation)) return translation
  if (translation && typeof translation === 'object') {
    const result = { ...base }
    Object.entries(translation).forEach(([key, value]) => {
      result[key] = mergeTranslation(base?.[key], value)
    })
    return result
  }
  return translation === undefined ? base : translation
}

const cv = mergeTranslation(cvData, language === 'en' ? cvData.translations?.en : {})
const app = document.querySelector('#app')
if (!app) {
  throw new Error('Application root #app is missing from index.html')
}

const linkedinUrl = /^https:\/\/(?:www\.)?linkedin\.com(?:\/|$)/i.test(cv.contact.linkedin)
  ? cv.contact.linkedin
  : '#contact'

const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
})[character])

const icon = (name, className = 'section-icon') =>
  `<i class="${className}" data-lucide="${name}" aria-hidden="true"></i>`

const renderTags = (tags) => tags.length
  ? `<div class="tag-list">${tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>`
  : ''

const renderDetails = (details) => `<ul>${details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join('')}</ul>`

const renderNavigation = () => cv.navigation
  .filter((item) => item.id !== 'projets' || cv.projects.length > 0)
  .map((item) => `<a href="#${escapeHtml(item.id)}">${escapeHtml(item.label)}</a>`)
  .join('')

const renderExperience = (experience) => `
  <article class="job-card" data-aos="fade-up">
    <div class="job-meta"><span>${escapeHtml(experience.dates)}</span><span>${escapeHtml(experience.location)}</span></div>
    <h3>${escapeHtml(experience.title)}</h3>
    ${experience.organization ? `<p class="company">${escapeHtml(experience.organization)}</p>` : ''}
    ${renderDetails(experience.details)}
    ${renderTags(experience.tags)}
  </article>
`

const renderEducation = (education) => `
  <article class="education-item">
    <span class="education-year">${escapeHtml(education.dates)}</span>
    <div><h3>${escapeHtml(education.title)}</h3><p>${escapeHtml(education.institution)}</p></div>
    <span class="education-arrow" aria-hidden="true">↗</span>
  </article>
`

const renderProjects = () => cv.projects.length
  ? `
    <section class="section projects-section" id="projets">
      <div class="section-label" data-aos="fade-up"><span>${escapeHtml(cv.sections.projectsNumber)}</span> ${icon('folder-kanban')} ${escapeHtml(cv.labels.projects)}</div>
      <div class="section-main">
        <div class="section-heading" data-aos="fade-up">
          <p class="section-kicker">${escapeHtml(cv.sections.projectsKicker)}</p>
          <h2>${escapeHtml(cv.sections.projectsHeading)}<br /><em>${escapeHtml(cv.sections.projectsAccent)}</em></h2>
        </div>
        <div class="project-grid">
          ${cv.projects.map((project) => `
            <article class="project-card" data-aos="fade-up">
              <p class="project-context">${escapeHtml(project.context)}</p>
              <h3>${escapeHtml(project.title)}</h3>
              ${renderDetails(project.details)}
              ${renderTags(project.tags)}
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `
  : ''

const renderPrintResume = () => `
  <article class="print-resume" aria-label="${escapeHtml(cv.meta.title)}">
    <header class="print-header">
      <img class="print-photo" src="${escapeHtml(cv.identity.photo)}" alt="${escapeHtml(cv.identity.imageAlt)}" />
      <div>
        <h1>${escapeHtml(cv.identity.firstName)} ${escapeHtml(cv.identity.lastName)}</h1>
        <p class="print-title">${cv.identity.titleLines.map(escapeHtml).join(' · ')}</p>
        <p class="print-availability">${escapeHtml(cv.identity.availability)}</p>
      </div>
    </header>
    <div class="print-columns">
      <aside class="print-sidebar">
        <section class="print-block">
          <h2>${icon('message-circle')}${escapeHtml(cv.labels.contact)}</h2>
          <ul class="print-contact-list">
            <li><a href="mailto:${escapeHtml(cv.contact.email)}">${icon('mail', 'contact-icon')}${escapeHtml(cv.contact.email)}</a></li>
            <li><a href="tel:${escapeHtml(cv.contact.phoneLink)}">${icon('phone', 'contact-icon')}${escapeHtml(cv.contact.phone)}</a></li>
            <li><a href="${escapeHtml(linkedinUrl)}">${icon('link', 'contact-icon')}${escapeHtml(cv.contact.linkedinLabel)}</a></li>
          </ul>
          <div class="print-site-qr">
            <img class="site-qr-image" data-site-qr hidden alt="${escapeHtml(cv.labels.siteQrLabel)}" />
            <p data-site-qr-message>${escapeHtml(cv.labels.siteQrUnavailable)}</p>
          </div>
        </section>
        <section class="print-block">
          <h2>${icon('lightbulb')}${escapeHtml(cv.labels.skills)}</h2>
          <ul>${cv.printSkills.map((skill) => `<li><strong>${escapeHtml(skill.title)}</strong><span>${escapeHtml(skill.details)}</span></li>`).join('')}</ul>
        </section>
        <section class="print-block">
          <h2>${icon('languages')}${escapeHtml(cv.labels.languages)}</h2>
          <ul>${cv.languages.map((language) => `<li><strong>${escapeHtml(language.name)}</strong><span>${escapeHtml(language.level)}</span></li>`).join('')}</ul>
        </section>
        <section class="print-block">
          <h2>${icon('wrench')}${escapeHtml(cv.labels.tools)}</h2>
          <ul>${cv.tools.map((tool) => `<li>${escapeHtml(tool)}</li>`).join('')}</ul>
        </section>
      </aside>
      <div class="print-main">
        <section class="print-block print-profile">
          <h2>${icon('user-round')}${escapeHtml(cv.labels.profile)}</h2>
          <p>${escapeHtml(cv.identity.summary)}</p>
        </section>
        <section class="print-block">
          <h2>${icon('briefcase-business')}${escapeHtml(cv.labels.experience)}</h2>
          ${cv.experiences.map((experience) => `
            <article class="print-item">
              <p class="print-meta">${escapeHtml(experience.dates)} · ${escapeHtml(experience.location)}</p>
              <h3>${escapeHtml(experience.title)}</h3>
              ${experience.organization ? `<p class="print-organization">${escapeHtml(experience.organization)}</p>` : ''}
              ${renderDetails(experience.details)}
            </article>
          `).join('')}
        </section>
        <section class="print-block">
          <h2>${icon('graduation-cap')}${escapeHtml(cv.labels.education)}</h2>
          ${cv.education.map((education) => `
            <article class="print-item print-education">
              <p class="print-meta">${escapeHtml(education.dates)}</p>
              <h3>${escapeHtml(education.title)}</h3>
              <p class="print-organization">${escapeHtml(education.institution)}</p>
            </article>
          `).join('')}
          <h3 class="print-subheading">${escapeHtml(cv.labels.trainingAndCertifications)}</h3>
          <ul>${cv.training.map((item) => `<li><strong>${escapeHtml(item.title)}</strong> · ${escapeHtml(item.details)}</li>`).join('')}</ul>
        </section>
        ${cv.projects.length ? `
          <section class="print-block">
            <h2>${icon('folder-kanban')}${escapeHtml(cv.labels.projects)}</h2>
            ${cv.projects.map((project) => `
              <article class="print-item">
                <h3>${escapeHtml(project.title)}</h3>
                <p class="print-organization">${escapeHtml(project.context)}</p>
                ${renderDetails(project.details)}
              </article>
            `).join('')}
          </section>
        ` : ''}
      </div>
    </div>
  </article>
`

document.documentElement.lang = cv.meta.language
document.title = cv.meta.title
document.querySelector('meta[name="description"]')?.setAttribute('content', cv.meta.description)
document.querySelector('meta[name="theme-color"]')?.setAttribute('content', cv.meta.themeColor)

app.innerHTML = `
  <main class="min-h-screen">
    <header class="site-header">
      <a class="brand" href="#accueil" aria-label="${escapeHtml(cv.labels.brandAria)}">${escapeHtml(cv.identity.monogram)}<span>${escapeHtml(cv.identity.brandMark)}</span></a>
      <nav aria-label="${escapeHtml(cv.labels.navigationAria)}">
        ${renderNavigation()}
      </nav>
      <button class="language-toggle" type="button" aria-label="${escapeHtml(language === 'fr' ? cv.labels.switchToEnglish : cv.labels.switchToFrench)}">
        <span class="${language === 'fr' ? 'is-current' : ''}">FR</span><span aria-hidden="true"> / </span><span class="${language === 'en' ? 'is-current' : ''}">EN</span>
      </button>
      <button class="print-button" type="button" aria-label="${escapeHtml(cv.labels.printAria)}">
        <span class="print-label">${escapeHtml(cv.labels.print)}</span>
        <span class="print-short">${escapeHtml(cv.labels.printShort)}</span>
      </button>
    </header>

    <section class="hero" id="accueil">
      <div class="hero-copy" data-aos="fade-up">
        <p class="eyebrow"><span class="status-dot"></span> ${escapeHtml(cv.identity.availability)}</p>
        <div class="hero-identity">
          <img class="portrait" src="${escapeHtml(cv.identity.photo)}" alt="${escapeHtml(cv.identity.imageAlt)}" width="144" height="144" fetchpriority="high" />
          <h1>${escapeHtml(cv.identity.firstName)}<br /><span>${escapeHtml(cv.identity.lastName)}</span></h1>
        </div>
        <p class="hero-title">${cv.identity.titleLines.map(escapeHtml).join('<br />')}</p>
        <p class="hero-intro">${escapeHtml(cv.identity.intro)}</p>
        <a class="button button-primary" href="#contact">${escapeHtml(cv.labels.contactAction)} <span aria-hidden="true">↗</span></a>
      </div>
      <div class="hero-aside" data-aos="fade-left" data-aos-delay="150">
        <span class="hero-index">${escapeHtml(cv.sections.heroIndex)}</span>
        <div class="hero-mark" aria-hidden="true">
          <span class="mark-circle"></span>
          <span class="mark-line"></span>
          <span class="mark-caption">${escapeHtml(cv.labels.heroMarkLine1)}<br />${escapeHtml(cv.labels.heroMarkLine2)}</span>
        </div>
        <p>${escapeHtml(cv.identity.location)}<br />${escapeHtml(cv.identity.mobility)}</p>
      </div>
      <a class="scroll-cue" href="#profil"><span></span> ${escapeHtml(cv.labels.scroll)}</a>
    </section>

    <section class="section profile-section" id="profil">
      <div class="section-label" data-aos="fade-up"><span>${escapeHtml(cv.sections.profileNumber)}</span> ${icon('user-round')} ${escapeHtml(cv.labels.profile)}</div>
      <div class="profile-content" data-aos="fade-up" data-aos-delay="100">
        <p class="section-kicker">${escapeHtml(cv.identity.profileKicker)}</p>
        <h2>${escapeHtml(cv.identity.profileHeading)}<br /><em>${escapeHtml(cv.identity.profileAccent)}</em></h2>
        <div class="profile-bottom">
          <p>${escapeHtml(cv.identity.summary)}</p>
          <div class="profile-note"><span class="note-icon">✳</span><p>${escapeHtml(cv.labels.nextStep)}<br /><strong>${escapeHtml(cv.labels.stageDuration)}<br />${escapeHtml(cv.labels.stageStart)}</strong></p></div>
        </div>
      </div>
    </section>

    <section class="section experience-section" id="experience">
      <div class="section-label" data-aos="fade-up"><span>${escapeHtml(cv.sections.experienceNumber)}</span> ${icon('briefcase-business')} ${escapeHtml(cv.labels.experience)}</div>
      <div class="section-main">
        <div class="section-heading" data-aos="fade-up">
          <p class="section-kicker">${escapeHtml(cv.sections.experienceKicker)}</p>
          <h2>${escapeHtml(cv.sections.experienceHeading)}<br /><em>${escapeHtml(cv.sections.experienceAccent)}</em></h2>
        </div>
        <div class="timeline">
          <span class="timeline-progress" aria-hidden="true"></span>
          ${cv.experiences.map(renderExperience).join('')}
        </div>
      </div>
    </section>

    <section class="section education-section" id="formation">
      <div class="section-label" data-aos="fade-up"><span>${escapeHtml(cv.sections.educationNumber)}</span> ${icon('graduation-cap')} ${escapeHtml(cv.labels.education)}</div>
      <div class="section-main">
        <div class="section-heading" data-aos="fade-up">
          <p class="section-kicker">${escapeHtml(cv.sections.educationKicker)}</p>
          <h2>${escapeHtml(cv.sections.educationHeading)}<br /><em>${escapeHtml(cv.sections.educationAccent)}</em></h2>
        </div>
        <div class="education-list" data-aos="fade-up" data-aos-delay="100">${cv.education.map(renderEducation).join('')}</div>
        <div class="additional-training" data-aos="fade-up">
          <div>
            <p class="mini-heading">${escapeHtml(cv.labels.trainingAndCertifications)}</p>
            <ul>${cv.training.map((item) => `<li>${escapeHtml(item.title)} <span>${escapeHtml(item.details)}</span></li>`).join('')}</ul>
          </div>
        </div>
      </div>
    </section>

    ${renderProjects()}

    <section class="section skills-section" id="competences">
      <div class="section-label" data-aos="fade-up"><span>${escapeHtml(cv.sections.skillsNumber)}</span> ${icon('lightbulb')} ${escapeHtml(cv.labels.skills)}</div>
      <div class="section-main">
        <div class="section-heading" data-aos="fade-up">
          <p class="section-kicker">${escapeHtml(cv.sections.skillsKicker)}</p>
          <h2>${escapeHtml(cv.sections.skillsHeading)}<br /><em>${escapeHtml(cv.sections.skillsAccent)}</em></h2>
        </div>
        <div class="skills-grid" data-aos="fade-up" data-aos-delay="100">
          ${cv.skills.map((skill, index) => `
            <div class="skill-card"><span>${String(index + 1).padStart(2, '0')}</span><h3>${escapeHtml(skill.title)}</h3><p>${escapeHtml(skill.details)}</p></div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section language-section" id="langues">
      <div class="section-label" data-aos="fade-up"><span>${escapeHtml(cv.sections.languagesNumber)}</span> ${icon('languages')} ${escapeHtml(cv.labels.languages)}</div>
      <div class="section-main language-content" data-aos="fade-up" data-aos-delay="100">
        <div class="section-heading">
          <p class="section-kicker">${escapeHtml(cv.sections.languagesKicker)}</p>
          <h2>${escapeHtml(cv.sections.languagesHeading)}<br /><em>${escapeHtml(cv.sections.languagesAccent)}</em></h2>
        </div>
        <div class="language-list">
          ${cv.languages.map((language) => `
            <div>
              <span class="language-name">${escapeHtml(language.name)}</span>
              <span class="language-level">${escapeHtml(language.level)}</span>
              <span class="language-bars" aria-hidden="true">${Array.from({ length: 5 }, (_, index) => `<i class="${index < language.proficiency ? 'filled' : ''}"></i>`).join('')}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <footer class="contact-section" id="contact">
      <div class="footer-top" data-aos="fade-up">
        <p class="section-kicker">${icon('message-circle')}${escapeHtml(cv.sections.contactNumber)} · ${escapeHtml(cv.labels.contact)}</p>
        <h2>${escapeHtml(cv.sections.contactKicker)}<br /><em>${escapeHtml(cv.sections.contactAccent)}</em></h2>
        <p class="footer-note">${escapeHtml(cv.sections.contactAvailability)}</p>
        <a class="button button-light" href="mailto:${escapeHtml(cv.contact.email)}"><span class="button-label">${icon('mail', 'contact-icon')}${escapeHtml(cv.labels.contactEmailAction)}</span><span aria-hidden="true">↗</span></a>
        <div class="site-qr site-qr-screen">
          <img class="site-qr-image" data-site-qr hidden alt="${escapeHtml(cv.labels.siteQrLabel)}" />
          <p data-site-qr-message>${escapeHtml(cv.labels.siteQrUnavailable)}</p>
        </div>
      </div>
      <div class="footer-bottom">
        <a class="footer-email" href="mailto:${escapeHtml(cv.contact.email)}">${icon('mail', 'contact-icon')}${escapeHtml(cv.contact.email)}</a>
        <a href="tel:${escapeHtml(cv.contact.phoneLink)}">${icon('phone', 'contact-icon')}${escapeHtml(cv.contact.phone)}</a>
        <a href="${escapeHtml(linkedinUrl)}" target="_blank" rel="noreferrer">${icon('link', 'contact-icon')}${escapeHtml(cv.contact.linkedinLabel)} <span aria-hidden="true">↗</span></a>
        <span class="copyright">${escapeHtml(cv.labels.copyright)}</span>
        <a href="/mentions-legales.html">${escapeHtml(cv.labels.legalLink)}</a>
      </div>
    </footer>
  </main>
  ${renderPrintResume()}
`

createIcons({
  icons: {
    BriefcaseBusiness,
    FolderKanban,
    GraduationCap,
    Languages,
    Lightbulb,
    Link,
    Mail,
    MessageCircle,
    Phone,
    UserRound,
    Wrench,
  },
  attrs: { 'stroke-width': 1.75 },
})
document.querySelectorAll('.section-icon, .contact-icon').forEach((iconElement) => {
  iconElement.setAttribute('aria-hidden', 'true')
})

document.querySelector('.print-button').addEventListener('click', () => window.print())

document.querySelector('.language-toggle').addEventListener('click', () => {
  const nextLanguage = language === 'fr' ? 'en' : 'fr'
  try {
    window.localStorage.setItem('konstantina-cv-language', nextLanguage)
    window.location.reload()
  } catch (error) {
    console.warn('Unable to save the CV language preference; using the URL instead.', error)
    const url = new URL(window.location.href)
    url.searchParams.set('lang', nextLanguage)
    window.location.assign(url.href)
  }
})

const qrImages = document.querySelectorAll('[data-site-qr]')
const qrMessages = document.querySelectorAll('[data-site-qr-message]')
try {
  const configuredUrl = String(cv.siteUrl || '').trim()
  const currentSiteUrl = ['http:', 'https:'].includes(window.location.protocol)
    ? `${window.location.origin}${window.location.pathname}`
    : ''
  const qrTargetUrl = configuredUrl || currentSiteUrl
  if (!qrTargetUrl) throw new Error('No public site URL is available for the QR code.')
  const parsedQrUrl = new URL(qrTargetUrl)
  if (!['http:', 'https:'].includes(parsedQrUrl.protocol)) {
    throw new Error('The site URL for the QR code must use HTTP or HTTPS.')
  }

  QRCode.toDataURL(parsedQrUrl.href, {
    errorCorrectionLevel: 'M',
    margin: 1,
    width: 180,
    color: {
      dark: getComputedStyle(document.documentElement).getPropertyValue('--color-burgundy').trim(),
      light: getComputedStyle(document.documentElement).getPropertyValue('--color-white').trim(),
    },
  }).then((qrDataUrl) => {
    qrImages.forEach((image) => {
      image.src = qrDataUrl
      image.hidden = false
    })
    qrMessages.forEach((message) => {
      message.textContent = cv.labels.siteQrLabel
    })
  }).catch((error) => {
    console.error('Unable to generate the CV site QR code.', error)
    qrMessages.forEach((message) => {
      message.textContent = cv.labels.siteQrUnavailable
    })
  })
} catch (error) {
  if (cv.siteUrl) console.error('The CV site URL is invalid for QR generation.', error)
  qrMessages.forEach((message) => {
    message.textContent = cv.labels.siteQrUnavailable
  })
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

AOS.init({
  duration: 650,
  easing: 'ease-out-cubic',
  once: true,
  offset: 48,
  disable: prefersReducedMotion,
})

if (!prefersReducedMotion) {
  gsap.registerPlugin(ScrollTrigger)

  gsap.timeline({ defaults: { ease: 'power2.out', duration: 0.55 } })
    .fromTo('.hero h1', { y: 18, autoAlpha: 0.45 }, { y: 0, autoAlpha: 1, clearProps: 'transform,opacity' })
    .fromTo('.hero-title', { y: 12, autoAlpha: 0.45 }, { y: 0, autoAlpha: 1, clearProps: 'transform,opacity' }, '-=0.32')

  const timeline = document.querySelector('.timeline')
  const timelineProgress = document.querySelector('.timeline-progress')
  if (timeline && timelineProgress) {
    gsap.fromTo(timelineProgress, { scaleY: 0 }, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: timeline,
        start: 'top 82%',
        end: 'bottom 76%',
        scrub: 0.3,
      },
    })
  }

  const languageSection = document.querySelector('.language-section')
  const languageBars = gsap.utils.toArray('.language-bars i.filled')
  if (languageSection && languageBars.length) {
    gsap.fromTo(languageBars, { scaleX: 0 }, {
      scaleX: 1,
      duration: 0.38,
      ease: 'power2.out',
      stagger: 0.04,
      scrollTrigger: {
        trigger: languageSection,
        start: 'top 80%',
        once: true,
      },
    })
  }
}
