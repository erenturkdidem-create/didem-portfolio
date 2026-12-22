document.addEventListener('DOMContentLoaded', () => {
  /* 1. Kebab Menu Toggle */
  const kebabWrapper = document.getElementById('main-nav');
  const kebabToggle = document.getElementById('kebab-toggle');

  kebabToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = kebabWrapper.classList.toggle('open');
    kebabToggle.setAttribute('aria-expanded', isOpen);
  });

  document.addEventListener('click', (e) => {
    if (!kebabWrapper.contains(e.target)) {
      kebabWrapper.classList.remove('open');
      kebabToggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      kebabWrapper.classList.remove('open');
      kebabToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* 2. Emoji Rain Easter Eggs (Candy & Nazar) */
  const rainContainer = document.getElementById('emoji-rain-container');

  function triggerEmojiRain(emoji) {
    const count = 36;
    for (let i = 0; i < count; i++) {
      const drop = document.createElement('span');
      drop.className = 'falling-emoji';
      drop.textContent = emoji;
      drop.style.left = `${Math.random() * 96}vw`;
      drop.style.fontSize = `${24 + Math.random() * 18}px`;
      const duration = 2.2 + Math.random() * 1.8;
      const delay = Math.random() * 0.6;
      drop.style.animationDuration = `${duration}s`;
      drop.style.animationDelay = `${delay}s`;

      rainContainer.appendChild(drop);
      setTimeout(() => drop.remove(), (duration + delay) * 1000 + 100);
    }
  }

  document.querySelectorAll('[data-rain]').forEach((btn) => {
    btn.addEventListener('click', () => {
      triggerEmojiRain(btn.getAttribute('data-rain'));
    });
  });

  /* 3. Mobile 2-Second SVG GIF Cycle & Portrait 3-Second Tap */
  const isTouchOrMobile = () => window.matchMedia('(hover: none)').matches || window.innerWidth <= 768;

  setInterval(() => {
    if (isTouchOrMobile()) {
      document.querySelectorAll('[data-mobile-cycle="true"]').forEach((box) => {
        box.classList.toggle('is-cycled');
      });
    } else {
      document.querySelectorAll('[data-mobile-cycle="true"]').forEach((box) => {
        box.classList.remove('is-cycled');
      });
    }
  }, 2000);

  const portraitCard = document.getElementById('portrait-card');
  let portraitTimer = null;

  const ouchColors = ['#51BBFE', '#FF006F', '#F6AD3F', '#3FDF89', '#454240'];

  portraitCard.addEventListener('click', () => {
    // 1. Restart the shake animation on every click
    portraitCard.classList.remove('is-shaking');
    void portraitCard.offsetWidth; // forces browser to restart animation
    portraitCard.classList.add('is-shaking');

    // 2. Create the "ouch!" pill with a random brand color & position
    const ouch = document.createElement('span');
    ouch.className = 'ouch-pill';
    ouch.textContent = 'ouch!';
    ouch.style.backgroundColor = ouchColors[Math.floor(Math.random() * ouchColors.length)];
    ouch.style.left = `${Math.random() * 70 - 10}%`;
    ouch.style.top = `${Math.random() * 75 - 10}%`;

    portraitCard.appendChild(ouch);

    // 3. Remove the pill after 0.9 seconds so the page stays clean
    setTimeout(() => ouch.remove(), 900);
  });

  portraitCard.addEventListener('click', () => {
    if (!isTouchOrMobile()) return;
    portraitCard.classList.add('is-active');
    clearTimeout(portraitTimer);
    portraitTimer = setTimeout(() => {
      portraitCard.classList.remove('is-active');
    }, 3000);
  });

/* Copy Email on Mail Icon Click + Random "copied!" Pill (No Blue) */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copiedColors = ['#FF006F', '#3FDF89', '#454240'];

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('erenturkdidem@gmail.com').catch(() => {});

      const pill = document.createElement('span');
      pill.className = 'ouch-pill';
      pill.textContent = 'copied!';
      pill.style.backgroundColor = copiedColors[Math.floor(Math.random() * copiedColors.length)];
      pill.style.left = `${Math.random() * 140 - 70}%`;
      pill.style.top = `${Math.random() * 120 - 60}%`;

      copyEmailBtn.appendChild(pill);
      setTimeout(() => pill.remove(), 900);
    });
  }

  /* 4. Interactive Service & Footer Pills + Language Bars */
  document.querySelectorAll('.service-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      pill.classList.toggle('is-toggled');
    });
  });

  document.querySelectorAll('.service-pill').forEach((pill) => {
    pill.style.width = `${pill.getBoundingClientRect().width}px`;
  });

  document.querySelectorAll('.lang-bar').forEach((bar) => {
    bar.addEventListener('click', () => {
      if (isTouchOrMobile()) {
        bar.classList.toggle('is-revealed');
      }
    });
  });

  /* 5. Load Projects from projects.json & Handle Detail View */
  const projectsGrid = document.getElementById('projects-grid');
  const mainView = document.getElementById('main-view');
  const mainNav = document.getElementById('main-nav');
  const detailView = document.getElementById('project-detail-view');
  const imagesStack = document.getElementById('project-images-stack');
  const wipContainer = document.getElementById('wip-container');
  const backBtn = document.getElementById('back-to-projects');

  let projectsData = [];

  async function loadProjects() {
    try {
      const response = await fetch('projects.json?v=' + Date.now());
      const data = await response.json();
      projectsData = data.projects || [];
      renderProjectsGrid();
    } catch (err) {
      console.error('Could not load projects.json:', err);
    }
  }

  function renderProjectsGrid() {
    
    projectsGrid.innerHTML = '';

    projectsData.forEach((project) => {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.setAttribute('tabindex', '0');

      card.innerHTML = `
        <img src="${project.thumbnail}" alt="${project.title}" class="project-thumb" loading="lazy" />
        <div class="project-overlay" style="mask-image: url('${project.thumbnail}'); -webkit-mask-image: url('${project.thumbnail}'); mask-size: cover; -webkit-mask-size: cover;">
          <div class="project-meta">
            <h3 class="text-16-bold">${project.title}</h3>
            <p class="text-12-reg">${project.subtitle}</p>
          </div>
          <span class="text-12-reg project-year">${project.year}</span>
        </div>
      `;

      card.addEventListener('click', () => {
        if (isTouchOrMobile()) {
          if (!card.classList.contains('is-mobile-active')) {
            document.querySelectorAll('.project-card').forEach((c) => c.classList.remove('is-mobile-active'));
            card.classList.add('is-mobile-active');
            return;
          }
        }
        openProjectDetail(project);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProjectDetail(project);
        }
      });

      projectsGrid.appendChild(card);
    });
  }

  function openProjectDetail(project) {
    mainView.classList.add('hidden');
    mainNav.classList.add('hidden');
    detailView.classList.remove('hidden');
    detailView.setAttribute('aria-hidden', 'false');
    window.scrollTo({ top: 0, behavior: 'instant' });

    imagesStack.innerHTML = '';

    if (project.images && project.images.length > 0) {
      wipContainer.classList.add('hidden');
      imagesStack.classList.remove('hidden');

      project.images.forEach((imgItem) => {
        const imgSrc = typeof imgItem === 'string' ? imgItem : imgItem.image;
        const img = document.createElement('img');
        img.src = imgSrc;
        img.alt = project.title;
        imagesStack.appendChild(img);
      });
    } else {
      imagesStack.classList.add('hidden');
      wipContainer.classList.remove('hidden');
    }
  }

  backBtn.addEventListener('click', () => {
    detailView.classList.add('hidden');
    detailView.setAttribute('aria-hidden', 'true');
    mainView.classList.remove('hidden');
    mainNav.classList.remove('hidden');

    document.querySelectorAll('.project-card').forEach((c) => c.classList.remove('is-mobile-active'));
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'instant' });
    }
  });

  loadProjects();
});
