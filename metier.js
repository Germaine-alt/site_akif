document.addEventListener("DOMContentLoaded", function () {

  // ==============================
  // HEADER
  // ==============================
  fetch("header.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("header").innerHTML = data;
      const headerEl = document.querySelector('.site-header');
      if (headerEl) {
        document.body.style.paddingTop = headerEl.offsetHeight + 'px';
      }

      // Menu burger (mobile)
      const burger = document.querySelector('.burger');
      const navPanel = document.querySelector('#navPanel');
      if (burger && navPanel) {
        burger.addEventListener('click', () => {
          const isOpen = navPanel.classList.toggle('open');
          burger.setAttribute('aria-expanded', isOpen);
        });
        navPanel.querySelectorAll('a').forEach(link => {
          link.addEventListener('click', () => navPanel.classList.remove('open'));
        });
      }

      // Marque le lien de nav actif selon la page courante
      const current = window.location.pathname.split('/').pop() || 'index.html';
      document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === current) link.classList.add('active');
      });

      // Expose la hauteur réelle du header en variable CSS, pour que le
      // panneau mobile (nav-panel) se cale toujours pile en dessous, même
      // si la taille du logo ou les paddings changent.
      if (headerEl) {
        document.documentElement.style.setProperty('--header-h', headerEl.offsetHeight + 'px');
      }
    })
    .catch(error => {
      console.error("Erreur lors du chargement du header :", error);
    });

  // ==============================
  // FOOTER
  // ==============================
  fetch("footer.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("footer").innerHTML = data;
    })
    .catch(error => {
      console.error("Erreur lors du chargement du footer :", error);
    });

    // ==============================
  // ALL
  // ==============================
  fetch("all.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("all").innerHTML = data;
  })
  .catch(error => {
    console.error("Erreur lors du chargement du all :", error);
  });

  // ==============================
  // AUTRES FONCTIONS
  // ==============================

  // Formulaire de contact
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = document.querySelector('#form-note');
      note.textContent = 'Merci ! Votre message a bien été envoyé, nous vous répondons rapidement.';
      note.classList.add('show');
      form.reset();
    });
  }
});



// ==============================
// SÉLECTEUR DE CATÉGORIE (garde en mémoire le choix manuel)
// ==============================
let selectedCat = 'combos'; // catégorie active par défaut au chargement

document.addEventListener('DOMContentLoaded', () => {
  const catButtons = document.querySelectorAll('.cat-item');
  const catPanels  = document.querySelectorAll('.menu-cat');

  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      selectedCat = btn.dataset.cat;

      catButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      catPanels.forEach(panel => {
        panel.classList.toggle('is-active', panel.dataset.catPanel === selectedCat);
      });
    });
  });
});

// ==============================
// RECHERCHE — plats & catégories
// ==============================
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.querySelector('#menuSearchInput');
  if (!searchInput) return;

  const catPanels = document.querySelectorAll('.menu-cat');
  const catButtons = document.querySelectorAll('.cat-item');

  function normalize(str) {
    return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  searchInput.addEventListener('input', () => {
    const query = normalize(searchInput.value.trim());

    // Recherche vide → on remet l'affichage normal (SEULE la catégorie mémorisée)
    if (!query) {
      document.querySelectorAll('.menu-row').forEach(r => r.classList.remove('is-hidden'));
      document.querySelectorAll('.menu-list-group').forEach(g => g.classList.remove('is-hidden'));

      catPanels.forEach(panel => {
        panel.classList.toggle('is-active', panel.dataset.catPanel === selectedCat);
      });
      catButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cat === selectedCat);
      });
      return;
    }

    // Mode recherche → on parcourt TOUTES les catégories
    const matchedCats = [];

    catPanels.forEach(panel => {
      let panelHasMatch = false;

      panel.querySelectorAll('.menu-list-group').forEach(group => {
        let groupHasMatch = false;

        group.querySelectorAll('.menu-row').forEach(row => {
          const name = row.querySelector('.menu-row-name')?.textContent || '';
          const desc = row.querySelector('.menu-row-desc')?.textContent || '';
          const match = normalize(name + ' ' + desc).includes(query);
          row.classList.toggle('is-hidden', !match);
          if (match) groupHasMatch = true;
        });

        group.classList.toggle('is-hidden', !groupHasMatch);
        if (groupHasMatch) panelHasMatch = true;
      });

      panel.classList.toggle('is-active', panelHasMatch);
      if (panelHasMatch) matchedCats.push(panel.dataset.catPanel);
    });

    catButtons.forEach(btn => {
      btn.classList.toggle('active', matchedCats.includes(btn.dataset.cat));
    });
  });
});







document.addEventListener('DOMContentLoaded', () => {
  const catButtons = document.querySelectorAll('.cat-item');
  const catPanels  = document.querySelectorAll('.menu-cat');

  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.cat;

      catButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      catPanels.forEach(panel => {
        panel.classList.toggle('is-active', panel.dataset.catPanel === target);
      });
    });
  });
});




document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.value-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => observer.observe(card));
});




document.addEventListener('DOMContentLoaded', () => {
  // Bascule entre les deux emplacements (page Contact)
  const locButtons = document.querySelectorAll('.loc-tab');
  const locPanels   = document.querySelectorAll('.loc-panel');

  locButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.loc;

      locButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      locPanels.forEach(panel => {
        panel.classList.toggle('is-active', panel.dataset.locPanel === target);
      });
    });
  });


  // Ouvre automatiquement le bon onglet si on arrive via #agoe ou #adidogome
  const hashLoc = window.location.hash.replace('#', '');
  if (hashLoc) {
    const targetBtn = document.querySelector(`.loc-tab[data-loc="${hashLoc}"]`);
    if (targetBtn) targetBtn.click();
  }

});


document.addEventListener('DOMContentLoaded', () => {
  const galleryItems = document.querySelectorAll('.gallery-item img');
  if (!galleryItems.length) return;

  const overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.innerHTML = '<img class="lightbox-img" src="" alt="">';
  document.body.appendChild(overlay);

  const lightboxImg = overlay.querySelector('.lightbox-img');

  galleryItems.forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      overlay.classList.add('open');
    });
  });

  overlay.addEventListener('click', () => overlay.classList.remove('open'));
}); 

document.addEventListener('DOMContentLoaded', () => {
  const dishCards = document.querySelectorAll('.dish-card');
  const dishObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        dishObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  dishCards.forEach(card => dishObserver.observe(card));
});




document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('#galleryTrack');
  const dotsWrap = document.querySelector('#galleryDots');
  if (!track || !dotsWrap) return;

  const pageWidth = () => track.clientWidth;
  const pageCount = () => Math.max(1, Math.round(track.scrollWidth / pageWidth()));

  function buildDots() {
    dotsWrap.innerHTML = '';
    for (let i = 0; i < pageCount(); i++) {
      const dot = document.createElement('button');
      dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Aller à la page ${i + 1}`);
      dot.addEventListener('click', () => {
        track.scrollTo({ left: i * pageWidth(), behavior: 'smooth' });
      });
      dotsWrap.appendChild(dot);
    }
  }

  function updateActiveDot() {
    const dots = dotsWrap.querySelectorAll('.gallery-dot');
    const active = Math.round(track.scrollLeft / pageWidth());
    dots.forEach((d, i) => d.classList.toggle('active', i === active));
  }

  let scrollTimeout;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(updateActiveDot, 80);
  });

  buildDots();
  window.addEventListener('resize', buildDots);
});

// ==============================
// HORAIRES D'OUVERTURE — statut en direct
// ==============================
document.addEventListener('DOMContentLoaded', () => {
  const statusEl = document.querySelector('#hoursStatus');
  const rows = document.querySelectorAll('.hours-row');
  if (!statusEl && !rows.length) return;

  // Lundi(1) à Samedi(6) : 08h00 - 04h00 (nuit incluse). Dimanche(0) : fermé.
  const openDays = [1, 2, 3, 4, 5, 6];

  function updateStatus() {
    const now = new Date();
    const day = now.getDay(); // 0 = dimanche
    const t = now.getHours() + now.getMinutes() / 60;
    const yesterday = (day + 6) % 7;

    let isOpen = false;
    if (openDays.includes(day) && t >= 8) isOpen = true;
    if (openDays.includes(yesterday) && t < 4) isOpen = true;

    if (statusEl) {
      statusEl.classList.toggle('is-open', isOpen);
      statusEl.classList.toggle('is-closed', !isOpen);
      statusEl.innerHTML = isOpen
        ? '<span class="dot"></span> Ouvert maintenant'
        : '<span class="dot"></span> Fermé pour le moment';
    }

    rows.forEach(row => {
      const rowDay = parseInt(row.dataset.day, 10);
      row.classList.toggle('is-today', rowDay === day);
    });
  }

  updateStatus();
  setInterval(updateStatus, 60000);
});

// ==============================
// GALERIE — filtres par catégorie
// ==============================
document.addEventListener('DOMContentLoaded', () => {
  const filters = document.querySelectorAll('.gallery-filter');
  const items = document.querySelectorAll('.gallery-item');
  if (!filters.length || !items.length) return;

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      items.forEach(item => {
        const match = cat === 'tous' || item.dataset.cat === cat;
        item.classList.toggle('is-hidden', !match);
      });

      // Recalcule les points du carrousel après filtrage
      window.dispatchEvent(new Event('resize'));
    });
  });
});