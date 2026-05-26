/**
 * History.js - JavaScript untuk halaman sejarah
 * Dibuat untuk website KSJP
 */

document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi AOS
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true
    });

    // Inisialisasi GSAP
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // ===== PROGRESS BAR =====
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            progressBar.style.width = `${scrolled}%`;
        });
    }

    // ===== SCROLL TO TOP BUTTON =====
    const progressWrap = document.querySelector('.progress-wrap');
    const progressPath = document.querySelector('.progress-wrap path');
    
    if (progressPath && progressWrap) {
        // Inisialisasi path untuk animasi lingkaran
        const pathLength = progressPath.getTotalLength();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
        progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';
        
        // Fungsi untuk update progress lingkaran
        const updateProgress = function() {
            const scroll = window.scrollY;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            const progress = pathLength - (scroll * pathLength / height);
            progressPath.style.strokeDashoffset = progress;
        }
        
        // Panggil updateProgress saat scroll
        updateProgress();
        window.addEventListener('scroll', updateProgress);
        
        // Tampilkan/sembunyikan tombol berdasarkan posisi scroll
        const offset = 50;
        window.addEventListener('scroll', function() {
            if (window.scrollY > offset) {
                progressWrap.classList.add('active-progress');
            } else {
                progressWrap.classList.remove('active-progress');
            }
        });
        
        // Event listener untuk tombol scroll to top
        progressWrap.addEventListener('click', function(event) {
            event.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            return false;
        });
    }

    // ===== MOBILE MENU TOGGLE =====
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // ===== DROPDOWN MENU =====
    const dropdowns = document.querySelectorAll('.has-dropdown');
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            if (e.target.tagName === 'A' && e.target.parentElement.classList.contains('has-dropdown')) {
                e.preventDefault();
                const dropdownContent = this.querySelector('.about-dropdown');
                if (dropdownContent) {
                    dropdownContent.style.display = dropdownContent.style.display === 'block' ? 'none' : 'block';
                }
            }
        });
        
        // Biarkan link dalam dropdown berfungsi normal
        const dropdownContent = dropdown.querySelector('.about-dropdown');
        if (dropdownContent) {
            const dropdownLinks = dropdownContent.querySelectorAll('a');
            dropdownLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.stopPropagation();
                    dropdownContent.style.display = 'none';
                });
            });
        }
    });

    // ===== NAVIGASI ANTAR HALAMAN =====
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
        if (content && typeof gsap !== 'undefined') {
            gsap.to(content, {
                opacity: 0,
                x: direction === 'next' ? -100 : 100,
                duration: 0.5,
                ease: 'power2.inOut',
                onComplete: () => {
                    window.location.href = pages[nextIndex];
                }
            });
        } else {
            window.location.href = pages[nextIndex];
        }
    }

    // Event listener untuk tombol navigasi
    const prevBtn = document.querySelector('.nav-btn.prev');
    const nextBtn = document.querySelector('.nav-btn.next');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            navigateToPage('prev');
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            navigateToPage('next');
        });
    }

    // ===== TIMELINE FUNCTIONALITY =====
    const timelineEvents = document.querySelectorAll('.timeline-event');
    const yearMarkers = document.querySelectorAll('.year-marker');
    const timelineProgress = document.querySelector('.timeline-progress');
    
    // Set initial active event
    if (timelineEvents.length > 0) {
        timelineEvents[0].classList.add('active');
        if (yearMarkers.length > 0) {
            yearMarkers[0].classList.add('active');
        }
    }
    
    // Year marker click event
    yearMarkers.forEach(marker => {
        marker.addEventListener('click', () => {
            const year = marker.getAttribute('data-year');
            const targetEvent = document.querySelector(`.timeline-event[data-year="${year}"]`);
            
            if (targetEvent) {
                // Remove active class from all events and markers
                timelineEvents.forEach(event => event.classList.remove('active'));
                yearMarkers.forEach(m => m.classList.remove('active'));
                
                // Add active class to target event and marker
                targetEvent.classList.add('active');
                marker.classList.add('active');
                
                // Scroll to the event
                const offset = 100; // Offset from the top
                const targetPosition = targetEvent.getBoundingClientRect().top + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update timeline progress
                const index = Array.from(timelineEvents).indexOf(targetEvent);
                if (timelineProgress && timelineEvents.length > 1) {
                    const progress = (index / (timelineEvents.length - 1)) * 100;
                    timelineProgress.style.height = `${progress}%`;
                }
            }
        });
    });
    
    // Scroll event for timeline
    if (timelineEvents.length > 0) {
        window.addEventListener('scroll', () => {
            let activeEventIndex = 0;
            
            timelineEvents.forEach((event, index) => {
                const rect = event.getBoundingClientRect();
                const offset = window.innerHeight * 0.5;
                
                if (rect.top <= offset && rect.bottom >= offset) {
                    // Remove active class from all events and markers
                    timelineEvents.forEach(e => e.classList.remove('active'));
                    yearMarkers.forEach(m => m.classList.remove('active'));
                    
                    // Add active class to current event and corresponding marker
                    event.classList.add('active');
                    const year = event.getAttribute('data-year');
                    const marker = document.querySelector(`.year-marker[data-year="${year}"]`);
                    if (marker) {
                        marker.classList.add('active');
                    }
                    
                    activeEventIndex = index;
                }
            });
            
            // Update timeline progress
            if (timelineProgress && timelineEvents.length > 1) {
                const progress = (activeEventIndex / (timelineEvents.length - 1)) * 100;
                timelineProgress.style.height = `${progress}%`;
            }
        });
    }
    
    // ===== GSAP ANIMATIONS =====
    if (typeof gsap !== 'undefined') {
        // Animasi hero section
        const heroText = document.querySelector('.hero-text');
        if (heroText) {
            gsap.from('.subtitle', {
                opacity: 0,
                y: 20,
                duration: 1,
                delay: 0.5
            });
            
            gsap.from('.title', {
                opacity: 0,
                y: 30,
                duration: 1,
                delay: 0.8
            });
        }
        
        // Animasi timeline events
        if (timelineEvents.length > 0) {
            timelineEvents.forEach((event) => {
                gsap.from(event, {
                    scrollTrigger: {
                        trigger: event,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    },
                    opacity: 0,
                    y: 50,
                    duration: 1
                });
            });
        }
    }
    
    // Update menu aktif berdasarkan halaman saat ini
    const menuItems = document.querySelectorAll('.menu-item');
    const currentIndex = getCurrentPageIndex();
    
    menuItems.forEach((item, index) => {
        if (index === currentIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    
});