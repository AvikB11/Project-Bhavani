/* =========================================================
   1. HAMBURGER MENU DRAWER TOGGLE
   ========================================================= */
const menuToggle = document.getElementById('menuToggle');
const navDrawer = document.getElementById('navDrawer');
const drawerLinks = document.querySelectorAll('.drawer-link');

// Open or close the full-screen drawer when clicking the 3-line button
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('open');
  navDrawer.classList.toggle('open');
});

// Close the drawer automatically when a user clicks any section link
drawerLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('open');
    navDrawer.classList.remove('open');
  });
});

/* =========================================================
   2. SCROLL OBSERVER (PIGMENT SHIFTING & STAMP UNLOCKING)
   ========================================================= */
const sections = document.querySelectorAll('section, footer');
const stamps = document.querySelectorAll('.stamp');
const pillarIds = ['mulam', 'shilpam', 'samskriti', 'vijnanam', 'vishvam'];
const unlockedPillars = new Set();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const currentSection = entry.target;
      const sectionId = currentSection.id;

      // Trigger the curtain reveal animation for mosaic tiles
      currentSection.classList.add('in-view');

      // Smoothly transition the page's background, text, and accent colors
      if (currentSection.dataset.bg) {
        document.documentElement.style.setProperty('--bg-current', currentSection.dataset.bg);
        document.documentElement.style.setProperty('--text-current', currentSection.dataset.text);
        document.documentElement.style.setProperty('--accent-current', currentSection.dataset.accent);
      }

      // Mark the visited pillar as unlocked in the Finale Seal
      if (pillarIds.includes(sectionId)) {
        unlockedPillars.add(sectionId);

        stamps.forEach((stamp) => {
          if (unlockedPillars.has(stamp.dataset.stamp)) {
            stamp.classList.add('earned');
          }
        });

        // Update the finale message once all 5 pillars have been visited
        if (unlockedPillars.size === pillarIds.length) {
          document.getElementById('finale-title').textContent =
            'A Living Civilization — Complete';
          document.getElementById('finale-status').textContent =
            'मूलम् • कला • चेतना • विज्ञानम् • विश्वम् — All five pillars unlocked.';
        }
      }
    }
  });
}, { threshold: 0.4 });

// Attach the observer to every section and the footer
sections.forEach((section) => observer.observe(section));
