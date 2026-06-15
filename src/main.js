import Swiper from 'swiper';
import { Navigation, Autoplay, Controller } from 'swiper/modules';
import 'swiper/css';

const GRAD_ICON = (color = '#EB5E51') => `
  <svg width="46" height="37" viewBox="0 0 46 37" fill="none">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M21.9413 0.211621L0.390005 17.4883C0.284775 17.574 0.200414 17.6805 0.142582 17.8004C0.0845726 17.9202 0.0546875 18.0507 0.0546875 18.1826C0.0546875 18.3146 0.0845726 18.445 0.142582 18.5649C0.200414 18.6847 0.284775 18.7913 0.390005 18.877L7.53627 24.5963C7.70782 24.7306 7.92182 24.8041 8.14466 24.8041C8.36573 24.8041 8.5815 24.7306 8.75305 24.5963L21.9413 14.0256C22.1146 13.8889 22.3303 13.814 22.555 13.814C22.7796 13.814 22.9953 13.8889 23.1686 14.0256L36.3586 24.5963C36.5302 24.733 36.7477 24.8079 36.9706 24.8079C37.1952 24.8079 37.4127 24.733 37.5843 24.5963L44.7204 18.877C44.8248 18.7913 44.9097 18.6847 44.968 18.5649C45.0246 18.445 45.0547 18.3146 45.0547 18.1826C45.0547 18.0507 45.0246 17.9202 44.968 17.8004C44.9097 17.6805 44.8248 17.574 44.7204 17.4883L23.1686 0.211621C22.9953 0.0748823 22.7796 0 22.555 0C22.3303 0 22.1146 0.0748823 21.9413 0.211621Z" fill="${color}"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M31.5012 36.2463H13.6068C13.4123 36.2444 13.223 36.1859 13.0639 36.0784C12.9047 35.971 12.7827 35.8197 12.7172 35.6449C12.65 35.4701 12.6412 35.28 12.6907 35.1002C12.7402 34.9202 12.8463 34.7591 12.9949 34.6382L13.0904 34.5651L13.8845 33.9256L16.7584 31.6141L17.5543 30.9655L19.6429 29.2935L21.9226 27.4662C22.0942 27.3296 22.3099 27.2547 22.5346 27.2547C22.7592 27.2547 22.9749 27.3296 23.1482 27.4662L25.4279 29.2935L27.5166 30.9655L28.3107 31.6141L31.1846 33.9256L31.9787 34.5651L32.0654 34.6382C32.2139 34.7591 32.32 34.9202 32.3696 35.1002C32.4191 35.28 32.4102 35.4701 32.343 35.6449C32.2758 35.8197 32.1556 35.971 31.9964 36.0784C31.8372 36.1859 31.648 36.2444 31.4534 36.2463" fill="#144147"/>
  </svg>`;

const links = {
  home: 'https://abitkarcollegeofengineering.com/',
  about: 'https://abitkarcollegeofengineering.com/about-institute/',
  society: 'https://abitkarcollegeofengineering.com/about-society/',
  contact: 'https://abitkarcollegeofengineering.com/contact-us/',
  admissions: 'https://abitkarcollegeofengineering.com/admission-brochure/',
  applyForm: 'https://abitkarcollegeofengineering.com/wp-content/uploads/2025/04/Application-Form.pdf',
  faq: 'https://abitkarcollegeofengineering.com/wp-content/uploads/2025/04/Admission-FAQs-for-Year-2025.pdf',
  feeStructure: 'https://abitkarcollegeofengineering.com/wp-content/uploads/2025/09/Fee-Structure-Fy-Sy.pdf',
  mandatoryDisclosure: 'https://abitkarcollegeofengineering.com/wp-content/uploads/2024/12/Mandatory-Disclosure-SAACOEP-24-25-with-sign-1.pdf',
  dbatu: 'https://dbatu.ac.in/',
  facebook: 'https://www.facebook.com/saacoepofficial',
  instagram: 'https://www.instagram.com/saacoepofficial/',
  whatsapp: 'https://wa.me/919986823131',
  phone: 'tel:+919986823131',
  email: 'mailto:principal.saacoep@gmail.com',
  maps: 'https://maps.google.com/?q=Shri+Anandrao+Abitkar+College+of+Engineering+Pal+Gargoti+Kolhapur+416209',
  diplomaNotice: 'https://abitkarcollegeofengineering.com/wp-content/uploads/2025/08/Diploma-_Admission_Notice.jpg',
  degreeNotice: 'https://abitkarcollegeofengineering.com/wp-content/uploads/2025/09/Degree-Admissions-Notice.pdf',
};

const siteData = {
  hero: [
    {
      title: 'Abitkar Knowledge City',
      subtitle: '100-acre educational campus at Pal, Gargoti, Kolhapur, Maharashtra',
      image: '/assets/images/hero-campus.jpg',
    },
    {
      title: 'Shaping Future Leaders',
      subtitle: 'Engineering · Agriculture · Nursing — excellence in education',
      image: '/assets/images/hero-campus-2.jpg',
    },
    {
      title: 'Admissions Open 2026',
      subtitle: 'Diploma, B.Tech, B.Sc Agriculture (Hons) & B.Sc Nursing',
      image: '/assets/images/hero-admissions.jpg',
    },
  ],
  redirect: [
    { title: 'Engineering College', color: '#EB5E51', link: links.home },
    { title: 'Agriculture College', color: '#144147', link: '#agriculture' },
    { title: 'Nursing College', color: '#EB5E51', link: '#nursing' },
    { title: 'Admissions', color: '#144147', link: links.admissions },
  ],
  stats: [
    { value: 100, label: 'Acres Campus', suffix: '' },
    { value: 3, label: 'Colleges', suffix: '' },
    { value: 4, label: 'Engineering Departments', suffix: '' },
    { value: 16121, label: 'Institute Code', suffix: '' },
  ],
  colleges: [
    {
      title: 'Shri Anandrao Abitkar College of Engineering',
      shortTitle: 'Engineering College',
      description:
        'Approved by AICTE and DTE, affiliated with DBATU. Diploma and B.Tech programs in Civil, Mechanical, Electrical, and AI & Data Science — building industry-ready engineers on our 100-acre campus.',
      programs: 'Diploma Engineering · B.Tech Engineering',
      image: '/assets/images/college-engineering.jpg',
      exploreLink: links.home,
      id: 'engineering',
    },
    {
      title: 'Abitkar College of Agriculture',
      shortTitle: 'Agriculture College',
      description:
        'B.Sc Agriculture (Hons) program focused on modern agricultural sciences, sustainable farming practices, and hands-on field training across our expansive rural campus.',
      programs: 'B.Sc Agriculture (Hons)',
      image: '/assets/images/college-agriculture.jpg',
      exploreLink: '#agriculture',
      id: 'agriculture',
    },
    {
      title: 'Abitkar Nursing College',
      shortTitle: 'Nursing College',
      description:
        'B.Sc Nursing program preparing compassionate healthcare professionals with rigorous clinical training, modern labs, and a commitment to community health and patient care.',
      programs: 'B.Sc Nursing',
      image: '/assets/images/college-nursing.jpg',
      exploreLink: '#nursing',
      id: 'nursing',
    },
  ],
  news: [
    {
      title: 'Admissions Open for Academic Year 2026–27 at Abitkar Knowledge City',
      date: 'June 2026',
      image: '/assets/images/news-admissions.jpg',
      link: links.admissions,
    },
    {
      title: 'Shri Anandrao Abitkar College of Engineering — Institute Code 16121',
      date: 'May 2026',
      image: '/assets/images/news-engineering.jpg',
      link: links.about,
    },
    {
      title: 'New AI & Data Science Department Launched at Engineering College',
      date: 'April 2026',
      image: '/assets/images/news-ai.jpg',
      link: links.home,
    },
  ],
  events: [
    {
      title: 'Campus Open Day at Abitkar Knowledge City, Pal, Gargoti',
      date: 'July 12, 2026',
      image: '/assets/images/event-campus.jpg',
    },
    {
      title: 'Engineering Department Industry Visit & Workshop',
      date: 'June 28, 2026',
      image: '/assets/images/event-workshop.jpg',
    },
    {
      title: 'Agriculture College Field Training & Crop Science Seminar',
      date: 'June 15, 2026',
      image: '/assets/images/event-agriculture.jpg',
    },
  ],
  services: [
    { title: 'Library & Learning Resources', color: '#ee6658', link: links.home },
    { title: 'Placement & Career Cell', color: '#ee6658', link: links.about },
    { title: 'Hostel & Campus Facilities', color: '#ee6658', link: links.contact },
  ],
  navItems: [
    {
      title: 'About Us',
      href: links.about,
      links: [
        { label: 'About the Organization', href: '#about' },
        { label: 'Vision & Mission', href: links.about },
        { label: 'Campus Overview', href: '#about' },
        { label: 'Leadership', href: links.society },
      ],
    },
    {
      title: 'Colleges',
      href: '#colleges',
      links: [
        { label: 'Shri Anandrao Abitkar College of Engineering', href: links.home },
        { label: 'Abitkar College of Agriculture', href: '#agriculture' },
        { label: 'Abitkar Nursing College', href: '#nursing' },
      ],
    },
    {
      title: 'Programs',
      href: '#colleges',
      links: [
        { label: 'Diploma Engineering', href: '#engineering' },
        { label: 'B.Tech Engineering', href: '#engineering' },
        { label: 'B.Sc Agriculture (Hons)', href: '#agriculture' },
        { label: 'B.Sc Nursing', href: '#nursing' },
      ],
    },
    {
      title: 'Admissions',
      href: links.admissions,
      links: [
        { label: 'Apply Now', href: links.applyForm },
        { label: 'Eligibility', href: links.faq },
        { label: 'Fee Structure', href: links.feeStructure },
        { label: 'Contact Admissions', href: links.contact },
      ],
    },
  ],
};

function initSplash() {
  const spinner = document.getElementById('spinner');
  const hide = () => {
    spinner.classList.add('spinner-hide');
    document.body.style.overflowY = 'auto';
    setTimeout(() => {
      spinner.style.display = 'none';
    }, 400);
  };

  document.body.style.overflowY = 'hidden';
  const minDelay = new Promise((r) => setTimeout(r, 1200));
  const loaded = new Promise((r) => {
    if (document.readyState === 'complete') r();
    else window.addEventListener('load', r, { once: true });
  });
  Promise.all([minDelay, loaded]).then(hide);
}

function initHeaderScroll() {
  const headerContainer = document.getElementById('header-container');
  const bottomHeader = document.getElementById('bottom-header');
  const searchLink = document.querySelector('.search a');

  const onScroll = () => {
    const scrolled = window.pageYOffset > 20;
    headerContainer.classList.toggle('header-internal-active', scrolled);
    if (searchLink) searchLink.style.color = scrolled ? '#074045' : '#fff';
    const searchText = searchLink?.querySelector('h3');
    if (searchText) searchText.style.color = scrolled ? '#074045' : '#fff';
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.querySelectorAll('.nav-li.has-dropdown').forEach((item) => {
    item.addEventListener('mouseenter', () => bottomHeader.classList.add('bottom-header-hovered'));
    item.addEventListener('mouseleave', () => bottomHeader.classList.remove('bottom-header-hovered'));
  });
}

function initBurgerMenu() {
  const menu = document.getElementById('burger-menu');
  const btn = document.getElementById('burger-btn');
  const list = document.getElementById('burger-list');

  siteData.navItems.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'burger-li';
    li.innerHTML = `
      <div class="drop-box">
        <a href="${item.href}">${item.title}</a>
        <div class="click-arrow"><span class="b-arrow">▼</span></div>
      </div>
      <ul class="burger-children-ul">
        ${item.links.map((l) => `<li class="burger-child-li"><a class="burger-child-link" href="${l.href}">${l.label}</a></li>`).join('')}
      </ul>
    `;
    li.querySelector('.drop-box').addEventListener('click', (e) => {
      e.preventDefault();
      li.classList.toggle('active-burger-li');
    });
    list.appendChild(li);
  });

  const toggle = (open) => {
    menu.classList.toggle('active-burger-menu', open);
    document.body.style.overflowY = open ? 'hidden' : 'auto';
  };

  btn.addEventListener('click', () => toggle(!menu.classList.contains('active-burger-menu')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggle(false);
  });
}

function renderHero() {
  const wrapper = document.getElementById('hero-slides');
  siteData.hero.forEach((slide) => {
    const el = document.createElement('div');
    el.className = 'swiper-slide main-slider-item';
    el.innerHTML = `
      <img src="${slide.image}" alt="${slide.title}" />
      <div class="hero-slide-content">
        <h2>${slide.title}</h2>
        <p>${slide.subtitle}</p>
      </div>
      <div class="main-slider-bg"></div>
    `;
    wrapper.appendChild(el);
  });

  return new Swiper('#hero-swiper', {
    modules: [Navigation, Autoplay],
    loop: true,
    speed: 800,
    autoplay: { delay: 5000, disableOnInteraction: false },
    navigation: { prevEl: '#hero-prev', nextEl: '#hero-next' },
  });
}

function renderRedirect() {
  const grid = document.getElementById('redirect-grid');
  siteData.redirect.forEach((item) => {
    const card = document.createElement('a');
    card.className = 'banners-item';
    card.href = item.link;
    if (item.link.startsWith('http')) {
      card.target = '_blank';
      card.rel = 'noopener';
    }
    card.innerHTML = `
      <div class="banner-icon">${GRAD_ICON(item.color)}</div>
      <div class="banner-text"><h3>${item.title}</h3></div>
    `;
    grid.appendChild(card);
  });
}

function renderStats() {
  const grid = document.getElementById('stats-grid');
  siteData.stats.forEach((stat) => {
    const item = document.createElement('div');
    item.className = 'counter-item';
    item.innerHTML = `
      <span class="counter-up-number" data-target="${stat.value}" data-suffix="${stat.suffix || ''}">0</span>
      <span class="counter-up-text">${stat.label}</span>
    `;
    grid.appendChild(item);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const start = performance.now();
        const duration = 2000;
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = Math.floor(eased * target);
          el.textContent = val.toLocaleString() + suffix;
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target.toLocaleString() + suffix;
        };
        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll('.counter-up-number').forEach((el) => observer.observe(el));
}

function renderColleges() {
  const imageTrack = document.getElementById('college-images-track');
  const contentTrack = document.getElementById('college-content-track');

  siteData.colleges.forEach((college) => {
    const imageSlide = document.createElement('div');
    imageSlide.className = 'swiper-slide';
    imageSlide.innerHTML = `<img src="${college.image}" alt="${college.title}" />`;
    imageTrack.appendChild(imageSlide);

    const exploreAttrs = college.exploreLink.startsWith('http')
      ? 'target="_blank" rel="noopener"'
      : '';
    const contentSlide = document.createElement('div');
    contentSlide.className = 'swiper-slide';
    contentSlide.id = college.id;
    contentSlide.innerHTML = `
      <div class="college-content-inner">
        <span class="college-label">Colleges</span>
        <span class="college-divider"></span>
        <h3 class="college-slide-title">${college.shortTitle}</h3>
        <p class="college-slide-desc">${college.description}</p>
        <a href="${college.exploreLink}" class="college-explore-btn" ${exploreAttrs}>Explore</a>
      </div>
    `;
    contentTrack.appendChild(contentSlide);
  });

  const imageSwiper = new Swiper('#college-image-swiper', {
    modules: [Controller],
    allowTouchMove: false,
    speed: 700,
    loop: true,
  });

  const contentSwiper = new Swiper('#college-content-swiper', {
    modules: [Navigation, Autoplay, Controller],
    loop: true,
    speed: 700,
    autoplay: { delay: 5000, disableOnInteraction: false },
    navigation: { prevEl: '#college-prev', nextEl: '#college-next' },
    controller: { control: imageSwiper },
  });

  imageSwiper.controller.control = contentSwiper;
}

function renderNews() {
  const wrapper = document.getElementById('news-grid');
  siteData.news.forEach((item) => {
    const slide = document.createElement('div');
    slide.className = 'swiper-slide';
    slide.innerHTML = `
      <article class="news-slider-item">
        <a href="${item.link}" target="_blank" rel="noopener">
          <div class="news-img">
            <img src="${item.image}" alt="${item.title}" />
            <div class="news-time"><span>${item.date}</span></div>
          </div>
          <div class="news-title"><h3>${item.title}</h3></div>
        </a>
      </article>
    `;
    wrapper.appendChild(slide);
  });

  return new Swiper('#news-swiper', {
    modules: [Navigation],
    slidesPerView: 1,
    spaceBetween: 24,
    navigation: { prevEl: '#news-prev', nextEl: '#news-next' },
    breakpoints: {
      576: { slidesPerView: 2 },
      992: { slidesPerView: 3 },
    },
  });
}

function renderEvents() {
  const grid = document.getElementById('events-grid');
  const [first, ...rest] = siteData.events;

  const makeCard = (item) => `
    <a href="${links.contact}">
      <div class="events-img-box">
        <img src="${item.image}" alt="${item.title}" />
        <div class="event-time"><span>${item.date}</span></div>
      </div>
      <div class="events-text"><h3>${item.title}</h3></div>
    </a>
  `;

  const firstCard = document.createElement('article');
  firstCard.className = 'events-item first-event-item';
  firstCard.innerHTML = makeCard(first);
  grid.appendChild(firstCard);

  const rightCol = document.createElement('div');
  rightCol.className = 'events-right-col';
  rest.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'events-item second-event-item';
    card.innerHTML = makeCard(item);
    rightCol.appendChild(card);
  });
  grid.appendChild(rightCol);
}

function renderServices() {
  const grid = document.getElementById('services-grid');
  siteData.services.forEach((service) => {
    const card = document.createElement('a');
    card.className = 'submenu-item';
    card.href = service.link;
    card.innerHTML = `
      <span class="submenu-icon">${GRAD_ICON(service.color)}</span>
      <p>${service.title}</p>
    `;
    grid.appendChild(card);
  });
}

function initSubscribe() {
  document.getElementById('subscribe-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    if (input.value) {
      alert('Thank you for subscribing to Abitkar Knowledge City updates.');
      input.value = '';
    }
  });
}

function initMessenger() {
  const btn = document.querySelector('.messenger-widget');
  if (btn) {
    btn.addEventListener('click', () => window.open(links.whatsapp, '_blank', 'noopener'));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initSplash();
  initHeaderScroll();
  initBurgerMenu();
  renderRedirect();
  renderStats();
  renderColleges();
  renderEvents();
  renderServices();
  initSubscribe();
  initMessenger();
  renderHero();
  renderNews();
});
