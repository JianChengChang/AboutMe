(() => {
  /* ========================================================================
     1. Two-State Color Scheme Toggle (System Default <-> Opposite Override)
     ======================================================================== */
  const STORAGE_KEY = 'color-scheme';
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById('theme-toggle');
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function getStoredScheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  function applyScheme(stored) {
    if (metaScheme) {
      metaScheme.content = stored ?? 'light dark';
    }
  }

  themeToggle?.addEventListener('click', () => {
    const systemScheme = darkQuery.matches ? 'dark' : 'light';
    const currentRendered = getStoredScheme() ?? systemScheme;
    const targetScheme = currentRendered === 'dark' ? 'light' : 'dark';

    if (targetScheme === systemScheme) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
      applyScheme(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, targetScheme);
      } catch {}
      applyScheme(targetScheme);
    }
  });

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      applyScheme(getStoredScheme());
    }
  });

  /* ========================================================================
     2. Mobile Navigation Toggle
     ======================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    if (mobileNav) {
      mobileNav.hidden = expanded;
    }
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle?.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });

  /* ========================================================================
     3. Active Section Highlight in Nav
     ======================================================================== */
  const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const clearActive = () => {
      navLinks.forEach((link) => link.classList.remove('is-active'));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          clearActive();
          return;
        }
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));

    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY < 160) clearActive();
      },
      { passive: true }
    );
  }

  /* ========================================================================
     4. Copy Email Button
     ======================================================================== */
  const copyBtn = document.getElementById('copy-email');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    const label = copyBtn.querySelector('.copy-label');
    if (!email || !label) return;

    try {
      await navigator.clipboard.writeText(email);
      label.textContent = 'Copied!';
      setTimeout(() => {
        label.textContent = 'Copy Email';
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  /* ========================================================================
     5. Print / Save PDF Button
     ======================================================================== */
  const printBtn = document.getElementById('print-resume');
  printBtn?.addEventListener('click', () => {
    window.print();
  });

  /* ========================================================================
     6. Dynamic Footer Year
     ======================================================================== */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
