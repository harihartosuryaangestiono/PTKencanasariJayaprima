document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi GSAP
    gsap.registerPlugin(ScrollTrigger);

    // Progress Bar
    const progressBar = document.getElementById('progressBar');
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = `${scrolled}%`;
    });

    // Scroll to Top Button
    const scrollTopBtn = document.getElementById('scrollTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Animasi Hero Section
    const tl = gsap.timeline();
    tl.to('.subtitle', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out'
    })
    .to('.title', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.5')
    .to('.menu-item', {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    }, '-=0.5');

    // Animasi Scroll
    gsap.utils.toArray('.about-tab').forEach(tab => {
        gsap.from(tab, {
            scrollTrigger: {
                trigger: tab,
                start: 'top center+=100',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power3.out'
        });
    });

    // Navigasi Menu
    const menuItems = document.querySelectorAll('.menu-item');
    const tabs = document.querySelectorAll('.about-tab');
    const title = document.getElementById('section-title');
    let currentIndex = 0;

    function updateSection(index) {
        // Hapus kelas active
        menuItems.forEach(item => item.classList.remove('active'));
        tabs.forEach(tab => tab.classList.remove('active'));

        // Tambah kelas active
        menuItems[index].classList.add('active');
        tabs[index].classList.add('active');

        // Update judul dengan animasi
        gsap.to(title, {
            opacity: 0,
            y: -20,
            duration: 0.3,
            onComplete: () => {
                title.textContent = menuItems[index].textContent.toUpperCase();
                gsap.to(title, {
                    opacity: 1,
                    y: 0,
                    duration: 0.3
                });
            }
        });

        currentIndex = index;

        // Scroll ke tab yang aktif
        tabs[index].scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }

    // Event Listeners untuk Menu
    menuItems.forEach((item, index) => {
        item.addEventListener('click', () => updateSection(index));
    });

    // Navigasi dengan Tombol
    document.getElementById('prev-btn').addEventListener('click', () => {
        let newIndex = currentIndex - 1;
        if (newIndex < 0) newIndex = tabs.length - 1;
        updateSection(newIndex);
    });

    document.getElementById('next-btn').addEventListener('click', () => {
        let newIndex = currentIndex + 1;
        if (newIndex >= tabs.length) newIndex = 0;
        updateSection(newIndex);
    });

    // Efek Parallax
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const banner = document.querySelector('.hero-banner');
        banner.style.backgroundPositionY = scrolled * 0.5 + 'px';
    });

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Smooth Scroll untuk Link Anchor
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // Search Functionality
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const menuItems = document.querySelectorAll('.menu-item');
        
        if (searchTerm.length > 0) {
            searchResults.innerHTML = '';
            searchResults.style.display = 'block';
            
            menuItems.forEach((item, index) => {
                if (item.textContent.toLowerCase().includes(searchTerm)) {
                    const resultItem = document.createElement('div');
                    resultItem.classList.add('search-result-item');
                    resultItem.textContent = item.textContent;
                    resultItem.addEventListener('click', () => {
                        updateSection(index);
                        searchResults.style.display = 'none';
                        searchInput.value = '';
                    });
                    searchResults.appendChild(resultItem);
                }
            });
        } else {
            searchResults.style.display = 'none';
        }
    });

    // Click outside search results to close
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            searchResults.style.display = 'none';
        }
    });
});

// Scroll back to top with progress indicator
document.addEventListener('DOMContentLoaded', function() {
    var progressPath = document.querySelector('.progress-wrap path');
    if (progressPath) {
      var pathLength = progressPath.getTotalLength();
      progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
      progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
      progressPath.style.strokeDashoffset = pathLength;
      progressPath.getBoundingClientRect();
      progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';
      
      var updateProgress = function() {
        var scroll = window.scrollY;
        var height = document.documentElement.scrollHeight - window.innerHeight;
        var progress = pathLength - (scroll * pathLength / height);
        progressPath.style.strokeDashoffset = progress;
      }
      
      updateProgress();
      window.addEventListener('scroll', updateProgress);
      
      var offset = 50;
      var duration = 550;
      var progressWrap = document.querySelector('.progress-wrap');
      
      window.addEventListener('scroll', function() {
        if (window.scrollY > offset) {
          progressWrap.classList.add('active-progress');
        } else {
          progressWrap.classList.remove('active-progress');
        }
      });
      
      progressWrap.addEventListener('click', function(event) {
        event.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        return false;
      });
    }
  });

// Navigation buttons functionality dengan animasi halaman
const pages = [
    'brief-profile.html',
    'history.html',
    'philosophy.html',
    'factory.html',
    'market.html'
];

function getCurrentPageIndex() {
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop();
    return pages.indexOf(currentPage);
}

function navigateToPage(direction) {
    const currentIndex = getCurrentPageIndex();
    let nextIndex;
    
    if (direction === 'next') {
        nextIndex = currentIndex + 1;
        if (nextIndex >= pages.length) nextIndex = 0;
    } else {
        nextIndex = currentIndex - 1;
        if (nextIndex < 0) nextIndex = pages.length - 1;
    }

    // Animasi transisi halaman
    const content = document.querySelector('.about-content');
    gsap.to(content, {
        opacity: 0,
        x: direction === 'next' ? -100 : 100,
        duration: 0.5,
        ease: 'power2.inOut',
        onComplete: () => {
            window.location.href = pages[nextIndex];
        }
    });
}

// Event listener untuk tombol navigasi
document.querySelector('.nav-btn.prev').addEventListener('click', () => {
    navigateToPage('prev');
});

document.querySelector('.nav-btn.next').addEventListener('click', () => {
    navigateToPage('next');
});

// Update menu aktif berdasarkan halaman saat ini
function updateActiveMenu() {
    const currentIndex = getCurrentPageIndex();
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach((item, index) => {
        if (index === currentIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Panggil updateActiveMenu saat halaman dimuat
document.addEventListener('DOMContentLoaded', updateActiveMenu);

const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach((item) => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const href = item.querySelector('a').getAttribute('href');
        
        // Jika href mengarah ke halaman lain (tidak dimulai dengan #)
        if (!href.startsWith('#')) {
            window.location.href = href;
        } else {
            // Hapus 'active' class dari semua menu items
            menuItems.forEach(item => item.classList.remove('active'));
            // Tambahkan 'active' class ke item yang diklik
            item.classList.add('active');
            
            // Update judul
            const title = document.getElementById('section-title');
            title.textContent = item.textContent.toUpperCase();
            
            // Scroll ke section yang sesuai jika ada
            const targetSection = document.querySelector(href);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

function updateActiveSection(index) {
    // Update menu items
    menuItems.forEach(item => item.classList.remove('active'));
    menuItems[index].classList.add('active');

    // Update title
    const titles = [
        'PROFIL SINGKAT',
        'KEBIJAKAN INTEGRASI',
        'SEJARAH',
        'NILAI PERUSAHAAN',
        'MANUFAKTUR',
        'PASAR'
    ];
    sectionTitle.textContent = titles[index];

    // Scroll to section
    const targetSection = document.querySelector(`#${sections[index]}`);
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
}

prevBtn.addEventListener('click', () => {
    currentSectionIndex = (currentSectionIndex - 1 + sections.length) % sections.length;
    updateActiveSection(currentSectionIndex);
});

nextBtn.addEventListener('click', () => {
    currentSectionIndex = (currentSectionIndex + 1) % sections.length;
    updateActiveSection(currentSectionIndex);
});

// Menu item click handling
menuItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        currentSectionIndex = index;
        updateActiveSection(currentSectionIndex);
    });
});

// Initialize AOS
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true
    });
});

document.addEventListener('DOMContentLoaded', function() {
    document.addEventListener('DOMContentLoaded', function() {
        // Fungsi untuk progress bar
        const progressBar = document.getElementById('progressBar');
        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            progressBar.style.width = `${scrolled}%`;
        });
    });

    // Fungsi untuk menu sidebar
    const menuItems = document.querySelectorAll('.menu-item');
    const currentPage = window.location.pathname.split('/').pop().split('.')[0];
    
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const href = item.querySelector('a').getAttribute('href');
            
            // Jika link mengarah ke halaman yang berbeda
            if (!href.startsWith('#')) {
                window.location.href = href;
                return;
            }
            
            e.preventDefault();
            
            // Update active state
            menuItems.forEach(mi => mi.classList.remove('active'));
            item.classList.add('active');
            
            // Update judul section
            const sectionTitle = document.getElementById('section-title');
            if (sectionTitle) {
                sectionTitle.textContent = item.querySelector('a').textContent.toUpperCase();
            }
            
            // Scroll ke section yang sesuai
            const targetSection = document.querySelector(href);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Fungsi untuk dropdown menu
    const dropdowns = document.querySelectorAll('.has-dropdown');
    dropdowns.forEach(dropdown => {
        const dropdownToggle = dropdown.querySelector('a');
        const dropdownContent = dropdown.querySelector('.about-dropdown');
        
        dropdownToggle.addEventListener('click', function(e) {
            e.preventDefault();
            dropdownContent.style.display = dropdownContent.style.display === 'block' ? 'none' : 'block';
        });
        
        // Biarkan link dalam dropdown berfungsi normal
        const dropdownLinks = dropdownContent.querySelectorAll('a');
        dropdownLinks.forEach(link => {
            link.addEventListener('click', function() {
                dropdownContent.style.display = 'none';
            });
        });
    });

    // Fungsi untuk scroll to top
    const scrollTop = document.querySelector('.progress-wrap');
    if (scrollTop) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 100) {
                scrollTop.classList.add('active-progress');
            } else {
                scrollTop.classList.remove('active-progress');
            }
        });

        scrollTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
    const dropdowns = document.querySelectorAll('.has-dropdown');
    
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            if (e.target.tagName === 'A' && e.target.parentElement.classList.contains('has-dropdown')) {
                e.preventDefault(); // Ini mencegah navigasi
                const dropdownContent = this.querySelector('.about-dropdown');
                dropdownContent.style.display = dropdownContent.style.display === 'block' ? 'none' : 'block';
            }
        });
    });