// Shared by every mockup page: the options from the address, the drawings,
// the header and footer, the content used on more than one page, and the
// small interactions (carousel, flip cards, tabs, things that react to scroll).

const OPTIONS = new URLSearchParams(location.search);
const option = (name, fallback) => OPTIONS.get(name) || fallback;

document.documentElement.classList.toggle(
  'dark',
  option('theme', 'light') === 'dark',
);

// each headline in two halves: one above the drawing, one below
const HEADLINES = [
  ['Run by AI,', 'steered by you.'],
  ["Let's grow AI", 'that grows with you'],
  ["Let's grow a business", 'that runs itself'],
  ["Let's grow", 'your business with AI'],
  ["Let's make AI", 'grow with you'],
  ["Let's build AI", 'that grows with you'],
];

const SERVICES = [
  {
    name: 'AI strategy session',
    hook: 'Know where to start',
    situation: "You want AI to do more, but you don't know where to start.",
    text: "You get a clear answer on where AI pays off first, and the one number that will show it's working.",
  },
  {
    name: 'A foundation for AI',
    hook: 'Give AI a solid base',
    situation: 'Everyone uses AI a little, and none of it knows your business.',
    text: 'One shared base of your data, tools and rules. Your first agent runs on it, measured against a number you choose.',
  },
  {
    name: 'An AI team for your business',
    hook: 'Put AI to work everywhere',
    situation: 'You want AI that does real work, not one more tool.',
    text: 'Agents that work like team members. They need less checking as they prove themselves.',
  },
  {
    name: 'Your AI, made reliable',
    hook: 'Fix AI that fails',
    situation: 'Your AI gets things wrong, and someone keeps fixing its work.',
    text: "I find the cause, fix it, and show you in numbers that it works. The same mistake doesn't come back.",
  },
  {
    name: 'AI products that get better',
    hook: 'Build an AI product',
    situation: 'You have an idea for an AI product.',
    text: 'A first version real users can try, measured from day one. It improves as people use it.',
  },
];

const PROJECTS = [
  {
    name: 'Solantis',
    what: 'A live product that fills the gaps in a dataset with real values. Agents do the work, and a person approves the plan.',
    line: 'Reliable, measured agents in production.',
    where: 'solantis.app and GitHub',
    page: 'case-study',
    image: 'plan-desktop-light.webp',
  },
  {
    name: 'Solantis evals',
    what: 'The check that runs before every Solantis release.',
    line: 'A number decides whether an agent ships.',
    where: 'GitHub',
    image: 'result-desktop-light.webp',
  },
  {
    name: 'Engineering playbook',
    what: 'The rules my AI coding agents work under.',
    line: 'AI coding agents that follow rules a person sets.',
    where: 'GitHub',
  },
];

const QUESTIONS = [
  // one question per service, in the order of the services, then the one about the result
  [
    'Where does AI pay off first?',
    'Where work repeats and a number shows the result. The strategy session finds that place.',
  ],
  [
    'How do we make AI part of the business?',
    'With one shared base of your data, tools and rules. Every agent works from it.',
  ],
  [
    'Can AI take over real work?',
    'Yes, one process at a time. Agents get more to do as they prove themselves.',
  ],
  [
    'How do we get AI that gets better with use?',
    'Every correction becomes a rule and a test. So it improves with each week of use.',
  ],
  [
    'Can you build our AI product?',
    'Yes. You get a first version real users can try, measured from day one.',
  ],
  [
    'How do I know it pays off?',
    'We agree on one number and measure it before and after.',
  ],
];

// what someone asks before booking a call
const CALL_QUESTIONS = [
  [
    'Is the call really free?',
    'Yes. No invoice, and nothing you have to sign up for after it.',
  ],
  ['Do I need to prepare?', 'No. Bring the one process that bothers you most.'],
  [
    'Will you try to sell me something?',
    "No. If AI won't pay off for you, I'll tell you.",
  ],
  [
    "What if I'm not technical?",
    "You don't need to be. We talk about your business, not about models.",
  ],
  [
    'What happens after the call?',
    'You decide. If we fit, I send you a short proposal with one number to reach.',
  ],
  QUESTIONS[5],
];

const TITLE = 'AI consultant and engineer';

let drawingCount = 0;
function gradient() {
  const id = `sun${++drawingCount}`;
  return {
    id,
    markup: `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c2b2f4"/><stop offset=".5" stop-color="#9fb9f8"/><stop offset="1" stop-color="#92dbe9"/></linearGradient>`,
  };
}

function logo(className) {
  const sun = gradient();
  return `<svg class="${className}" viewBox="0 7 100 100" aria-hidden="true">
    <defs>${sun.markup}<clipPath id="${sun.id}clip"><rect x="0" y="0" width="100" height="66"/></clipPath></defs>
    <g clip-path="url(#${sun.id}clip)"><path class="t-sun" d="M8 62 A42 42 0 0 1 92 62 Z" fill="url(#${sun.id})"/></g>
    <rect class="t-row" x="0" y="70" width="100" height="10" rx="5" fill="#5172cd"/>
    <rect class="t-row2" x="16" y="86" width="68" height="8" rx="4" fill="#5172cd" opacity=".6"/>
  </svg>`;
}

// the logo's rows as the ground, a tree of agents growing from them, the sun
// rising behind; the hero draws it once, the three steps build it up
function tree(className) {
  const sun = gradient();
  const nodes = [
    [200, 96, 2],
    [146, 150, 1],
    [254, 166, 3],
    [112, 84, 3],
    [288, 70, 1],
    [168, 56, 4],
    [232, 40, 2],
  ]
    .map(
      ([x, y, color]) =>
        `<circle cx="${x}" cy="${y}" r="9" fill="var(--brand-${color}-strong)"/>`,
    )
    .join('');
  return `<svg class="art ${className}" viewBox="0 0 400 380" aria-hidden="true">
    <defs>${sun.markup}<clipPath id="${sun.id}clip"><rect x="0" y="0" width="400" height="318"/></clipPath></defs>
    <g clip-path="url(#${sun.id}clip)"><path class="t-sun" d="M70 314 A130 130 0 0 1 330 314 Z" fill="url(#${sun.id})"/></g>
    <g class="t-tree" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <path pathLength="1" d="M200 316 V96"/>
      <path pathLength="1" d="M200 262 L146 208 V150"/>
      <path pathLength="1" d="M200 262 L254 208 V166"/>
      <path pathLength="1" d="M200 206 L112 118 V84"/>
      <path pathLength="1" d="M200 206 L288 118 V70"/>
      <path pathLength="1" d="M200 152 L168 120 V56"/>
      <path pathLength="1" d="M200 152 L232 120 V40"/>
    </g>
    <g class="t-nodes">${nodes}</g>
    <rect class="t-row" x="40" y="322" width="320" height="16" rx="8" fill="#5172cd"/>
    <rect class="t-row2" x="92" y="350" width="216" height="12" rx="6" fill="#5172cd" opacity=".6"/>
  </svg>`;
}

// a wide sunrise over the two rows
function sunrise() {
  const sun = gradient();
  return `<svg class="art hero-art" viewBox="0 0 800 400" aria-hidden="true">
    <defs>${sun.markup}<clipPath id="${sun.id}clip"><rect x="0" y="0" width="800" height="330"/></clipPath></defs>
    <g clip-path="url(#${sun.id}clip)"><path class="t-sun" d="M220 326 A180 180 0 0 1 580 326 Z" fill="url(#${sun.id})"/></g>
    <rect class="t-row" x="80" y="336" width="640" height="16" rx="8" fill="#5172cd"/>
    <rect class="t-row2" x="200" y="366" width="400" height="12" rx="6" fill="#5172cd" opacity=".6"/>
  </svg>`;
}

// the logo drawn in dots
function dotLogo() {
  const sun = gradient();
  return `<svg class="art hero-art" viewBox="0 0 400 380" aria-hidden="true">
    <defs>${sun.markup}
      <pattern id="${sun.id}dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="3.1" fill="#fff"/></pattern>
      <mask id="${sun.id}mask"><rect width="400" height="380" fill="url(#${sun.id}dots)"/></mask>
      <clipPath id="${sun.id}clip"><rect x="0" y="0" width="400" height="252"/></clipPath>
    </defs>
    <g mask="url(#${sun.id}mask)">
      <g clip-path="url(#${sun.id}clip)"><path class="t-sun" d="M40 250 A160 160 0 0 1 360 250 Z" fill="url(#${sun.id})"/></g>
      <rect class="t-row" x="10" y="270" width="380" height="40" rx="20" fill="#5172cd"/>
      <rect class="t-row2" x="70" y="330" width="260" height="30" rx="15" fill="#7f97dc"/>
    </g>
  </svg>`;
}

// the chosen drawing where a service has several: the tree and the loop
const CHOSEN_ART = { 2: 1, 3: 3 };

// one small drawing per service, from the same shapes as the logo
function serviceArt(number, variant = CHOSEN_ART[number] || 0) {
  const sun = gradient();
  const rows = `<rect x="20" y="126" width="180" height="10" rx="5" fill="#5172cd"/><rect x="50" y="144" width="120" height="8" rx="4" fill="#5172cd" opacity=".6"/>`;
  const line =
    'fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
  const drawings = [
    `<path d="M140 122 A30 30 0 0 1 200 122 Z" fill="url(#${sun.id})"/>
     <path d="M36 114 Q96 14 168 76" ${line} stroke="var(--brand-2-strong)" stroke-dasharray="2 12"/>
     <circle cx="36" cy="114" r="8" ${line} stroke="var(--brand-1-strong)"/>${rows}`,
    `<path d="M80 58 A30 30 0 0 1 140 58 Z" fill="url(#${sun.id})"/>
     <rect x="70" y="64" width="80" height="12" rx="6" fill="#5172cd"/>
     <rect x="45" y="86" width="130" height="12" rx="6" fill="#5172cd" opacity=".8"/>
     <rect x="20" y="108" width="180" height="12" rx="6" fill="#5172cd" opacity=".6"/>
     <rect x="20" y="130" width="180" height="12" rx="6" fill="#5172cd" opacity=".35"/>`,
    `<path d="M50 70 L85 40 L110 84 L140 52 L175 76" ${line} stroke="var(--brand-2)" />
     <path d="M50 124 V70 M85 124 V40 M110 124 V84 M140 124 V52 M175 124 V76" ${line} stroke="currentColor"/>
     <circle cx="50" cy="70" r="7" fill="var(--brand-1-strong)"/><circle cx="85" cy="40" r="7" fill="var(--brand-2-strong)"/>
     <circle cx="110" cy="84" r="7" fill="var(--brand-3-strong)"/><circle cx="140" cy="52" r="7" fill="var(--brand-4-strong)"/>
     <circle cx="175" cy="76" r="7" fill="var(--brand-1-strong)"/>${rows}`,
    `<path d="M20 84 L40 50 L58 106 L76 44 L94 94 L112 72 H196" ${line} stroke="var(--brand-2-strong)"/>
     <circle cx="196" cy="72" r="8" fill="var(--brand-1-strong)"/>${rows}`,
    `<path d="M66 124 A44 44 0 0 1 154 124 Z" fill="url(#${sun.id})"/>
     <path d="M110 124 V66" ${line} stroke="currentColor"/>
     <path d="M110 98 Q78 94 72 62 Q104 64 110 98 Z" fill="var(--brand-3-strong)"/>
     <path d="M110 82 Q142 78 148 46 Q116 48 110 82 Z" fill="var(--brand-1-strong)"/>${rows}`,
  ];
  const bigSun = `<path d="M66 124 A44 44 0 0 1 154 124 Z" fill="url(#${sun.id})"/>`;
  const dot = (x, y, color, radius = 7) =>
    `<circle cx="${x}" cy="${y}" r="${radius}" fill="var(--brand-${color}-strong)"/>`;
  // other drawings to choose from, for the third and fourth service
  const variants = {
    2: [
      drawings[2],
      `${bigSun}<g ${line} stroke="currentColor"><path d="M110 124 V44"/><path d="M110 104 L72 74 V54"/><path d="M110 104 L148 74 V48"/><path d="M110 80 L90 62 V32"/><path d="M110 80 L130 62 V28"/></g>
       ${dot(110, 44, 2)}${dot(72, 54, 1)}${dot(148, 48, 3)}${dot(90, 32, 4)}${dot(130, 28, 1)}${rows}`,
      `<path d="M80 124 A30 30 0 0 1 140 124 Z" fill="url(#${sun.id})"/>
       <path d="M40 110 A70 70 0 0 1 180 110" ${line} stroke="currentColor"/>
       ${dot(40, 110, 1)}${dot(60.5, 60.5, 2)}${dot(110, 40, 3)}${dot(159.5, 60.5, 4)}${dot(180, 110, 1)}${rows}`,
      `<rect x="24" y="44" width="112" height="10" rx="5" fill="#5172cd" opacity=".45"/>
       <rect x="84" y="84" width="112" height="10" rx="5" fill="#5172cd" opacity=".7"/>
       <path d="M56 30 L150 70 L80 112" ${line} stroke="currentColor"/>
       ${dot(56, 30, 1)}${dot(150, 70, 3)}${dot(80, 112, 4)}${rows}`,
    ],
    3: [
      drawings[3],
      `<g opacity=".45">${dot(24, 98, 1, 6)}${dot(42, 50, 2, 6)}${dot(60, 110, 3, 6)}${dot(78, 38, 4, 6)}${dot(96, 88, 1, 6)}</g>
       <path d="M118 72 H200" ${line} stroke="currentColor"/>
       ${dot(124, 72, 2)}${dot(148, 72, 2)}${dot(172, 72, 2)}${dot(196, 72, 2)}${rows}`,
      `${bigSun}<path d="M70 76 L100 106 L160 38" ${line} stroke="currentColor"/>${dot(160, 38, 1, 9)}${rows}`,
      `<path d="M110 34 A40 40 0 1 1 75.4 54" ${line} stroke="currentColor"/>
       <path d="M62.7 59.9 L75.4 54 L76.6 67.9" ${line} stroke="currentColor"/>
       ${dot(110, 74, 2, 10)}${rows}`,
    ],
  };
  const drawing = variants[number]
    ? variants[number][variant]
    : drawings[number];
  return `<svg class="sart" viewBox="0 0 220 160" aria-hidden="true"><defs>${sun.markup}</defs>${drawing}</svg>`;
}

// color maps for the portrait: its dark, middle and light parts each take one color
const TINTS = {
  purple: ['#2e1f7a', '#8b74e8', '#f6f2ff'],
  blue: ['#1f2f7a', '#5172cd', '#f1f4ff'],
};

function tintFilters() {
  const channel = (colors, at) =>
    colors
      .map((color) => (parseInt(color.slice(at, at + 2), 16) / 255).toFixed(3))
      .join(' ');
  const filters = Object.entries(TINTS)
    .map(
      ([
        name,
        colors,
      ]) => `<filter id="tint-${name}" color-interpolation-filters="sRGB">
        <feColorMatrix type="matrix" values=".2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 0 0 0 1 0"/>
        <feComponentTransfer>
          <feFuncR type="table" tableValues="${channel(colors, 1)}"/>
          <feFuncG type="table" tableValues="${channel(colors, 3)}"/>
          <feFuncB type="table" tableValues="${channel(colors, 5)}"/>
        </feComponentTransfer>
      </filter>`,
    )
    .join('');
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${filters}</svg>`;
}

// the portrait, tinted in the brand's colors
function photo(className, tint, style) {
  const kind = tint || option('tint', 'purple');
  return `<span class="tint tint--${kind} ${className}"${style ? ` style="${style}"` : ''}><img src="../img/avatar-blue.png" alt="Alex Hepburn" /></span>`;
}

function header(page) {
  const current = (name) => (name === page ? ' aria-current="page"' : '');
  const kind = option('menu', 'full');
  return `<header class="site-header site-header--${kind}"><div class="col bar">
    <a class="brand" data-go="home">${logo('')}<span>Solantis Consulting</span></a>
    <nav class="site-nav" aria-label="Pages">
      <a data-go="work"${current('work')}>Work</a>
      <a data-go="services"${current('services')}>Services</a>
      <a data-go="about"${current('about')}>About</a>
    </nav>
    <button class="btn btn--icon bar-theme" data-theme-switch></button>
    <a class="btn bar-book" data-go="book"><span class="wide">Book a free call</span><span class="narrow">Book a call</span></a>
    ${kind === 'none' ? '' : '<button class="btn btn--icon menu-btn" aria-label="Open the menu" aria-expanded="false" aria-controls="menu">☰</button>'}
  </div>${kind === 'none' ? '' : phoneMenu(current)}</header>`;
}

// what the menu button opens on a phone
function phoneMenu(current) {
  return `<div class="menu" id="menu"><div class="menu-inner"><nav class="col" aria-label="Menu">
    <a data-go="work"${current('work')}>Work</a>
    <a data-go="services"${current('services')}>Services</a>
    <a data-go="about"${current('about')}>About</a>
    <button class="menu-theme" data-theme-switch data-with-text></button>
    <a class="btn btn--lg menu-book" data-go="book">Book a free call</a>
  </nav></div></div>`;
}

const MOON =
  '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>';
const SUN =
  '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>';

function drawThemeButtons() {
  const isDark = document.documentElement.classList.contains('dark');
  const text = `Switch to the ${isDark ? 'light' : 'dark'} theme`;
  document.querySelectorAll('[data-theme-switch]').forEach((button) => {
    button.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${isDark ? SUN : MOON}</svg>${'withText' in button.dataset ? text : ''}`;
    button.setAttribute('aria-label', text);
  });
}

function setUpHeader() {
  drawThemeButtons();
  document.querySelectorAll('[data-theme-switch]').forEach((button) => {
    button.onclick = () => {
      const isDark = document.documentElement.classList.toggle('dark');
      drawThemeButtons();
      parent.postMessage({ mockTheme: isDark ? 'dark' : 'light' }, '*');
    };
  });

  const bar = document.querySelector('.site-header');
  const button = bar.querySelector('.menu-btn');
  if (!button) return;
  const setOpen = (isOpen) => {
    bar.classList.toggle('is-open', isOpen);
    button.textContent = isOpen ? '✕' : '☰';
    button.setAttribute('aria-expanded', String(isOpen));
    button.setAttribute(
      'aria-label',
      isOpen ? 'Close the menu' : 'Open the menu',
    );
  };
  button.onclick = () => setOpen(!bar.classList.contains('is-open'));
  addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
  addEventListener('click', (event) => {
    if (!bar.contains(event.target)) setOpen(false);
  });
}

function footer() {
  return `<footer class="site-footer"><div class="col bar">
    <a class="brand" data-go="home">${logo('')}<span>Solantis Consulting</span></a>
    <a class="link" data-go="work">Work</a>
    <a class="link" data-go="services">Services</a>
    <a class="link" data-go="about">About</a>
    <a class="link" data-go="book">Book a free call</a>
    <a class="link" href="#">LinkedIn</a>
    <a class="link" href="#">GitHub</a>
    <a class="link" href="#">Privacy policy</a>
  </div></footer>`;
}

function closing() {
  return `<section class="band"><div class="col">
    <div class="gcard gcard--main closing">
      <p class="big">Let's find where AI pays off for you.</p>
      <p>One free call. You talk to me, not to a sales team.</p>
      <p style="margin-top:24px"><a class="btn btn--lg" data-go="book">Book a free call</a></p>
      <div class="closing-me">${photo('avatar')}<span><b>Alex Hepburn</b><br>${TITLE}, Solantis Consulting</span></div>
    </div>
  </div></section>`;
}

const GLOWS = ['g2', 'g1', 'g3', 'g4', 'g2'];

function serviceSlides() {
  return SERVICES.map(
    (service, number) => `<article class="gcard ${GLOWS[number]} slide">
      ${serviceArt(number)}
      <div>
        <h3 class="big">${service.name}</h3>
        <p>${service.situation}</p>
        <div class="slide-actions"><a class="btn" data-go="service">Explore</a><a class="link" data-go="book">Book a free call</a></div>
      </div>
    </article>`,
  ).join('');
}

function serviceBigCards() {
  return SERVICES.map(
    (
      service,
      number,
    ) => `<article class="gcard ${GLOWS[number]} svc${number === 4 ? ' svc--wide' : ''}" id="service-${number}">
      ${serviceArt(number)}
      <h2 class="big">${service.name}</h2>
      <p><b>${service.situation}</b></p>
      <p>${service.text}</p>
      <p style="padding-top:8px"><a class="btn" data-go="service">Explore</a></p>
    </article>`,
  ).join('');
}

function serviceChips() {
  return SERVICES.map(
    (service, number) =>
      `<button class="chip" data-target="service-${number}">${service.hook}</button>`,
  ).join('');
}

function projectSlides() {
  const slides = PROJECTS.slice(1)
    .map(
      (project, number) => `<article class="gcard ${GLOWS[number + 2]} slide">
      ${project.image ? `<img class="shot" src="../img/${project.image}" alt="A screen of ${project.name}" />` : '<div class="ph">A picture of the playbook at work</div>'}
      <div>
        <h3 class="big">${project.name}</h3>
        <p>${project.line}</p>
        <div class="slide-actions"><a class="btn" data-go="${project.page || 'work'}">See the project</a></div>
      </div>
    </article>`,
    )
    .join('');
  return `${slides}<article class="later pslide"><strong>Next project</strong><br>The content pipeline goes here once it's public.</article>`;
}

// a picture for each project on the Work page
function projectVisual(number) {
  if (number === 0) {
    return '<img class="shot" src="../img/plan-desktop-light.webp" alt="The plan screen of Solantis" />';
  }
  if (number === 1) {
    const run = (kind) => `<i class="run run--${kind}"></i>`;
    const row = (name, kinds) =>
      `<span>${name}</span>${kinds.map(run).join('')}`;
    return `<div class="pic">
      <div class="runs">
        ${row('Stock positions', ['ok', 'gap', 'gap'])}
        ${row('Customer accounts', ['ok', 'ok', 'bad'])}
        ${row('Rental listings', ['ok', 'ok', 'ok'])}
      </div>
      <p class="helper legend">${run('ok')} every value right ${run('gap')} some left empty ${run('bad')} a guess, counted as invented</p>
    </div>`;
  }
  return `<div class="pic"><ul class="rules">
    <li>A person approves the plan</li>
    <li>Tests come before the code</li>
    <li>An independent review before every PR</li>
    <li>A person merges</li>
  </ul></div>`;
}

function projectRows() {
  return PROJECTS.map(
    (
      project,
      number,
    ) => `<article class="gcard ${GLOWS[number + 1]} prow${number % 2 ? ' prow--flip' : ''}">
      <div class="prow-visual">${projectVisual(number)}</div>
      <div>
        <h2 class="big">${project.name}</h2>
        <p>${project.what}</p>
        <div class="slide-actions">
          ${project.page ? `<a class="btn" data-go="${project.page}">Read the case study</a><a class="link" href="#">Try it</a>` : ''}
          <a class="${project.page ? 'link' : 'btn btn--outline'}" href="#">See the code</a>
        </div>
      </div>
    </article>`,
  ).join('');
}

function flipCards(count, questions = QUESTIONS) {
  return questions
    .slice(0, count)
    .map(
      (
        [question, answer],
        number,
      ) => `<button class="flip" aria-expanded="false">
        <span class="flip-inner">
          <span class="flip-face gcard ${GLOWS[number]}"><span class="big">${question}</span><span class="btn">Reveal</span></span>
          <span class="flip-face flip-back gcard ${GLOWS[number]}"><p>${answer}</p><span class="btn btn--outline">Back</span></span>
        </span>
      </button>`,
    )
    .join('');
}

function setUpCarousels() {
  document.querySelectorAll('.carousel').forEach((carousel) => {
    const track = carousel.querySelector('.carousel-track');
    const dots = carousel.querySelector('.dots');
    const slides = [...track.children];
    const goTo = (number) =>
      slides[number].scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    dots.innerHTML = slides
      .map(
        (_, number) => `<button aria-label="Show card ${number + 1}"></button>`,
      )
      .join('');
    const buttons = [...dots.children];
    let current = 0;
    const mark = () => {
      const middle = track.scrollLeft + track.clientWidth / 2;
      current = slides.reduce(
        (nearest, slide, number) =>
          Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - middle) <
          Math.abs(
            slides[nearest].offsetLeft +
              slides[nearest].offsetWidth / 2 -
              middle,
          )
            ? number
            : nearest,
        0,
      );
      buttons.forEach((button, number) =>
        button.setAttribute('aria-current', String(number === current)),
      );
    };
    buttons.forEach((button, number) => (button.onclick = () => goTo(number)));
    carousel.querySelector('[data-prev]').onclick = () =>
      goTo(Math.max(0, current - 1));
    carousel.querySelector('[data-next]').onclick = () =>
      goTo(Math.min(slides.length - 1, current + 1));
    track.addEventListener('scroll', mark, { passive: true });
    mark();
  });
}

function setUpScrollReactions() {
  const once = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          once.unobserve(entry.target);
        }
      }),
    { threshold: 0.2 },
  );
  document
    .querySelectorAll('.reveal')
    .forEach((element) => once.observe(element));

  // the statement in the middle of the screen is the current one
  const middle = { rootMargin: '-45% 0px -45% 0px' };
  const statements = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) =>
        entry.target.classList.toggle('on', entry.isIntersecting),
      ),
    middle,
  );
  document
    .querySelectorAll('.statement')
    .forEach((element) => statements.observe(element));

  const scene = document.querySelector('.scene');
  if (scene) {
    const steps = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            scene.dataset.step = entry.target.dataset.step;
        });
        // a step starts as soon as it enters the lower quarter of the screen
      },
      { rootMargin: '-72% 0px -24% 0px' },
    );
    scene
      .querySelectorAll('.sstep')
      .forEach((element) => steps.observe(element));
  }
}

function setUpHero() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const kind = option('hero', 'a');
  document.body.classList.add(`hero-${kind}`);
  const [top, bottom] = HEADLINES[Number(option('h', '0'))];
  hero.querySelector('[data-top]').textContent = top;
  hero.querySelector('[data-bottom]').textContent = bottom;
  const art = hero.querySelector('[data-art]');
  if (kind === 'a') art.outerHTML = tree('hero-art');
  if (kind === 'b') {
    art.outerHTML = sunrise();
    hero.classList.add('dark', 'band--dark');
    addEventListener(
      'scroll',
      () =>
        hero.style.setProperty(
          '--p',
          Math.min(1, scrollY / (innerHeight * 0.6)),
        ),
      { passive: true },
    );
  }
  if (kind === 'c') {
    art.outerHTML = logo('art hero-art');
    hero.addEventListener('pointermove', (event) => {
      const box = hero.getBoundingClientRect();
      hero.style.setProperty(
        '--mx',
        `${event.clientX - box.left - box.width / 2}px`,
      );
      hero.style.setProperty(
        '--my',
        `${event.clientY - box.top - box.height / 2}px`,
      );
    });
  }
  if (kind === 'd') {
    art.outerHTML = dotLogo();
    hero.classList.add('dark', 'band--dark');
  }
  if (kind === 'e') {
    art.outerHTML = photo('hero-art portrait');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  const fill = (selector, html) =>
    document.querySelectorAll(selector).forEach((element) => {
      element.outerHTML = html(element);
    });
  const fillInside = (selector, html) =>
    document.querySelectorAll(selector).forEach((element) => {
      element.innerHTML = html(element);
    });

  fill('[data-part="header"]', () => header(page));
  fill('[data-part="footer"]', footer);
  fill('[data-part="closing"]', closing);
  fill('[data-tree]', () => tree(''));
  fill('[data-service-art]', (element) =>
    serviceArt(
      Number(element.dataset.serviceArt),
      element.dataset.variant ? Number(element.dataset.variant) : undefined,
    ),
  );
  fill('[data-photo]', (element) =>
    photo(
      element.dataset.photo,
      element.dataset.tint,
      element.getAttribute('style'),
    ),
  );
  document.querySelectorAll('[data-title]').forEach((element) => {
    element.textContent = TITLE;
  });
  fillInside('[data-services="slides"]', serviceSlides);
  fillInside('[data-services="big"]', serviceBigCards);
  fillInside('[data-services="chips"]', serviceChips);
  fillInside('[data-projects="slides"]', projectSlides);
  fillInside('[data-projects="rows"]', projectRows);
  fillInside('[data-flips]', (element) => {
    if (element.dataset.list === 'call')
      return flipCards(CALL_QUESTIONS.length, CALL_QUESTIONS);
    // data-pick names the questions a page shows, by their place in the list
    const picked = element.dataset.pick
      ? element.dataset.pick.split(',').map((place) => QUESTIONS[Number(place)])
      : QUESTIONS;
    return flipCards(picked.length, picked);
  });
  document.body.insertAdjacentHTML('beforeend', tintFilters());

  setUpHeader();
  setUpHero();
  if (page === 'home' && option('order', 'steps') === 'services') {
    const services = document.querySelector('[data-sec="services"]');
    services.parentNode.insertBefore(
      services,
      document.querySelector('[data-sec="approach"]'),
    );
  }

  document.querySelectorAll('[data-go]').forEach((link) => {
    link.href = `${link.dataset.go}.html${location.search}`;
  });
  document.querySelectorAll('.flip').forEach((card) => {
    card.onclick = () =>
      card.setAttribute(
        'aria-expanded',
        String(card.classList.toggle('is-open')),
      );
  });
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.onclick = () => {
      const card = document.getElementById(chip.dataset.target);
      document
        .querySelectorAll('.svc')
        .forEach((other) => other.classList.remove('is-lit'));
      card.classList.add('is-lit');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
  });
  document.querySelectorAll('.tab').forEach((tab) => {
    tab.onclick = () => {
      document
        .querySelectorAll('.tab')
        .forEach((other) =>
          other.setAttribute('aria-selected', String(other === tab)),
        );
      document.querySelectorAll('[data-panel]').forEach((panel) => {
        panel.hidden = panel.dataset.panel !== tab.dataset.tab;
      });
    };
  });
  setUpCarousels();
  setUpScrollReactions();
  parent.postMessage({ mockPage: page }, '*');
});
