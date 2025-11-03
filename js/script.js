// === DARK/LIGHT MODE TOGGLE ===
const modeToggle = document.getElementById('mode-toggle');
const body = document.body;

// Cek localStorage untuk mode yang tersimpan
const savedMode = localStorage.getItem('theme');
if (savedMode === 'dark') {
  body.classList.add('dark');
  modeToggle.textContent = '☀️';
}

modeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  
  // Animasi transisi smooth
  const isDark = body.classList.contains('dark');
  modeToggle.textContent = isDark ? '☀️' : '🌙';
  
  // Simpan preferensi ke localStorage
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  
  // Tambah efek bounce
  modeToggle.style.transform = 'scale(0.8)';
  setTimeout(() => {
    modeToggle.style.transform = 'scale(1)';
  }, 150);
});

// === SEARCH FUNCTIONALITY (VERSI NAVBAR SEMARANG ZOO) ===
const searchInput = document.getElementById('search');

if (searchInput) {
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const query = searchInput.value.trim().toLowerCase();

      if (query) {
        // Mapping kata kunci ke halaman/anchor
        const pages = {
          'beranda': 'index.html',
          'home': 'index.html',
          'berita': 'berita.html',
          'profil': 'profil.html',
          'satwa': 'satwa.html',
          'mamalia': 'satwa.html#mamalia',
          'reptil': 'satwa.html#reptil',
          'burung': 'satwa.html#burung',
          'kontak': 'kontak.html',
          'kontak kami': 'kontak.html',
          'hubungi': 'kontak.html',
          'tiket': 'tiket.html',
          'promo': 'promo.html',
          'diskon': 'promo.html',
          'faq': 'faq.html'
        };

        // Cek apakah query ada di daftar
        if (pages[query]) {
          window.location.href = pages[query];
        } else {
          alert('Halaman atau bagian "' + query + '" tidak ditemukan 😕');
        }

        // Reset input
        searchInput.value = '';
      }
    }
  });
}



// === SCROLL REVEAL ANIMATION ===
const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

const revealOnScroll = () => {
  scrollRevealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    // Reveal ketika elemen masuk viewport
    if (elementTop < windowHeight - 100) {
      element.classList.add('revealed');
    }
  });
};

// Jalankan saat page load
window.addEventListener('load', revealOnScroll);

// Jalankan saat scroll
window.addEventListener('scroll', revealOnScroll);

// === SMOOTH SCROLL untuk anchor links ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// === LOADING ANIMATION ===
window.addEventListener('load', () => {
  // Hapus loading bar jika ada
  const loadingBar = document.querySelector('.loading');
  if (loadingBar) {
    setTimeout(() => {
      loadingBar.style.opacity = '0';
      setTimeout(() => loadingBar.remove(), 300);
    }, 500);
  }
});

// === NAVBAR SCROLL EFFECT ===
let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  // Tambah shadow saat scroll
  if (currentScroll > 50) {
    header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
  }
  
  lastScroll = currentScroll;
});

// === ANIMASI TAMBAHAN untuk elemen tertentu ===
// Animasi counter untuk angka (jika ada)
const animateCounter = (element, target, duration = 2000) => {
  let start = 0;
  const increment = target / (duration / 16);
  
  const updateCounter = () => {
    start += increment;
    if (start < target) {
      element.textContent = Math.floor(start);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  };
  
  updateCounter();
};

// Bisa dipake untuk counter satwa, pengunjung, dll
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
  const target = parseInt(counter.getAttribute('data-target'));
  if (target) {
    animateCounter(counter, target);
  }
});

// === RESPONSIVE MENU TOGGLE (untuk mobile) ===
// Uncomment jika mau pakai burger menu
/*
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
    
    // Animasi burger icon
    menuBtn.classList.toggle('active');
  });
}
*/

// === FORM VALIDATION (untuk kontak form) ===
const contactForm = document.querySelector('form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const inputs = contactForm.querySelectorAll('input, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = '#ff3333';
        
        setTimeout(() => {
          input.style.borderColor = '#ddd';
        }, 2000);
      }
    });
    
    if (isValid) {
      alert('Pesan Anda berhasil dikirim! 🎉');
      contactForm.reset();
    } else {
      alert('Mohon lengkapi semua field!');
    }
  });
}

// === CONSOLE EASTER EGG ===
console.log('%c🦁 Selamat datang di Semarang Zoo! 🐘', 'font-size: 20px; color: #2e7d32; font-weight: bold;');
console.log('%cWebsite ini dibuat dengan ❤️ untuk tugas UTS Pemrograman Web Dasar', 'font-size: 12px; color: #666;');