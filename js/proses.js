/**
 * Proses.js - JavaScript untuk halaman proses pembuatan plywood
 */

// Fungsi untuk counter animasi
function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Fungsi untuk inisialisasi model plywood
// Fungsi untuk inisialisasi model plywood 3D
function initPlywoodModel() {
    const plywoodModelContainer = document.getElementById('plywoodModel');
    if (!plywoodModelContainer) return;

    // Buat elemen model
    const plywoodModel = document.createElement('div');
    plywoodModel.className = 'plywood-model';
    plywoodModelContainer.appendChild(plywoodModel);

    // Buat elemen untuk lapisan plywood
    const plywoodLayers = document.createElement('div');
    plywoodLayers.className = 'plywood-layers';
    plywoodModel.appendChild(plywoodLayers);

    // Definisikan lapisan plywood (dari belakang ke depan)
    const layers = [
        { type: 'back', name: 'Back Veneer', thickness: '0.6mm', direction: 'horizontal', color: '#C19A6B' },
        { type: 'crossband', name: 'Cross Band', thickness: '1.5mm', direction: 'vertical', color: '#B8860B' },
        { type: 'core', name: 'Core', thickness: '2.5mm', direction: 'horizontal', color: '#8B4513' },
        { type: 'crossband', name: 'Cross Band', thickness: '1.5mm', direction: 'vertical', color: '#B8860B' },
        { type: 'face', name: 'Face Veneer', thickness: '0.6mm', direction: 'horizontal', color: '#D2B48C' }
    ];

    // Buat lapisan-lapisan plywood
    layers.forEach((layer, index) => {
        const layerElement = document.createElement('div');
        layerElement.className = `plywood-layer ${layer.type}`;
        layerElement.style.backgroundColor = layer.color;
        
        // Posisi z untuk setiap lapisan
        const zPosition = (index - Math.floor(layers.length / 2)) * 6;
        layerElement.style.transform = `translateZ(${zPosition}px)`;
        
        // Tambahkan tekstur serat kayu dengan CSS
        const grainOverlay = document.createElement('div');
        grainOverlay.className = `grain-overlay ${layer.direction}`;
        layerElement.appendChild(grainOverlay);
        
        // Tambahkan sisi-sisi untuk efek kedalaman
        const edges = ['front', 'back', 'left', 'right'];
        edges.forEach(edge => {
            const edgeElement = document.createElement('div');
            edgeElement.className = `layer-edge ${edge}`;
            edgeElement.style.backgroundColor = layer.color;
            layerElement.appendChild(edgeElement);
        });
        
        // Tambahkan label lapisan yang lebih jelas
        const labelElement = document.createElement('div');
        labelElement.className = 'layer-label';
        
        const layerName = document.createElement('div');
        layerName.className = 'layer-name';
        layerName.textContent = layer.name;
        
        const layerThickness = document.createElement('div');
        layerThickness.className = 'layer-thickness';
        layerThickness.textContent = `Ketebalan: ${layer.thickness}`;
        
        labelElement.appendChild(layerName);
        labelElement.appendChild(layerThickness);
        
        // Posisikan label dengan lebih baik
        if (index < 2) {
            labelElement.style.left = '-180px';
        } else if (index > 2) {
            labelElement.style.right = '-180px';
        } else {
            // Label untuk lapisan tengah
            labelElement.style.top = '-80px';
        }
        
        layerElement.appendChild(labelElement);
        plywoodLayers.appendChild(layerElement);
    });

    // Variabel untuk kontrol interaksi
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let rotation = { x: 10, y: 30 };
    let scale = 1;
    let isExploded = false;
    let autoRotate = false;
    let autoRotateInterval;

    // Fungsi untuk auto-rotate
    function startAutoRotate() {
        if (autoRotateInterval) clearInterval(autoRotateInterval);
        autoRotateInterval = setInterval(() => {
            rotation.y += 0.5;
            plywoodLayers.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${scale})`;
        }, 30);
    }

    function stopAutoRotate() {
        if (autoRotateInterval) {
            clearInterval(autoRotateInterval);
            autoRotateInterval = null;
        }
    }

    // Event listener untuk mouse down
    plywoodModelContainer.addEventListener('mousedown', function(e) {
        isDragging = true;
        previousMousePosition = { x: e.clientX, y: e.clientY };
        stopAutoRotate();
    });

    // Event listener untuk mouse move
    document.addEventListener('mousemove', function(e) {
        if (!isDragging) return;
        
        const deltaMove = {
            x: e.clientX - previousMousePosition.x,
            y: e.clientY - previousMousePosition.y
        };
        
        // Rotasi berdasarkan pergerakan mouse dengan sensitivitas yang lebih baik
        rotation.y += deltaMove.x * 0.3;
        rotation.x = Math.max(-30, Math.min(30, rotation.x + deltaMove.y * 0.3));
        
        // Terapkan transformasi dengan animasi yang lebih halus
        plywoodLayers.style.transition = 'transform 0.1s ease';
        plywoodLayers.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${scale})`;
        
        previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    // Event listener untuk mouse up
    document.addEventListener('mouseup', function() {
        isDragging = false;
        if (autoRotate) startAutoRotate();
    });

    // Event listener untuk mouse leave
    plywoodModelContainer.addEventListener('mouseleave', function() {
        isDragging = false;
        if (autoRotate) startAutoRotate();
    });

    // Tambahkan dukungan untuk sentuhan pada perangkat mobile
    plywoodModelContainer.addEventListener('touchstart', function(e) {
        isDragging = true;
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        stopAutoRotate();
        e.preventDefault();
    });

    plywoodModelContainer.addEventListener('touchmove', function(e) {
        if (!isDragging) return;
        
        const deltaMove = {
            x: e.touches[0].clientX - previousMousePosition.x,
            y: e.touches[0].clientY - previousMousePosition.y
        };
        
        rotation.y += deltaMove.x * 0.3;
        rotation.x = Math.max(-30, Math.min(30, rotation.x + deltaMove.y * 0.3));
        
        plywoodLayers.style.transition = 'transform 0.1s ease';
        plywoodLayers.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${scale})`;
        
        previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        e.preventDefault();
    });

    plywoodModelContainer.addEventListener('touchend', function(e) {
        isDragging = false;
        if (autoRotate) startAutoRotate();
        e.preventDefault();
    });

    // Tambahkan kontrol tombol dengan ikon yang lebih jelas
    const rotateLeftBtn = document.getElementById('rotateLeft');
    const rotateRightBtn = document.getElementById('rotateRight');
    const zoomInBtn = document.getElementById('zoomIn');
    const zoomOutBtn = document.getElementById('zoomOut');
    const explodeViewBtn = document.getElementById('explodeView');
    const resetViewBtn = document.getElementById('resetView');
    const autoRotateBtn = document.createElement('button');
    autoRotateBtn.id = 'autoRotateBtn';
    autoRotateBtn.className = 'control-btn';
    autoRotateBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Putar Otomatis';
    
    // Tambahkan tombol auto-rotate ke dalam grup kontrol
    const controlGroups = document.querySelectorAll('.control-group');
    if (controlGroups.length > 0) {
        controlGroups[0].appendChild(autoRotateBtn);
    }

    // Fungsi untuk menambahkan efek klik pada tombol
    function addButtonEffect(button) {
        if (!button) return;
        
        button.addEventListener('mousedown', function() {
            this.classList.add('btn-active');
        });
        
        button.addEventListener('mouseup', function() {
            this.classList.remove('btn-active');
        });
        
        button.addEventListener('mouseleave', function() {
            this.classList.remove('btn-active');
        });
    }

    // Tambahkan efek klik pada semua tombol
    [rotateLeftBtn, rotateRightBtn, zoomInBtn, zoomOutBtn, explodeViewBtn, resetViewBtn, autoRotateBtn].forEach(btn => {
        if (btn) addButtonEffect(btn);
    });

    if (rotateLeftBtn) {
        rotateLeftBtn.addEventListener('click', function() {
            rotation.y -= 45;
            plywoodLayers.style.transition = 'transform 0.5s ease';
            plywoodLayers.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${scale})`;
        });
    }

    if (rotateRightBtn) {
        rotateRightBtn.addEventListener('click', function() {
            rotation.y += 45;
            plywoodLayers.style.transition = 'transform 0.5s ease';
            plywoodLayers.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${scale})`;
        });
    }

    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', function() {
            scale = Math.min(2, scale + 0.1);
            plywoodLayers.style.transition = 'transform 0.3s ease';
            plywoodLayers.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${scale})`;
        });
    }

    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', function() {
            scale = Math.max(0.5, scale - 0.1);
            plywoodLayers.style.transition = 'transform 0.3s ease';
            plywoodLayers.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${scale})`;
        });
    }

    if (autoRotateBtn) {
        autoRotateBtn.addEventListener('click', function() {
            autoRotate = !autoRotate;
            if (autoRotate) {
                this.innerHTML = '<i class="fas fa-pause"></i> Hentikan Rotasi';
                startAutoRotate();
            } else {
                this.innerHTML = '<i class="fas fa-sync-alt"></i> Putar Otomatis';
                stopAutoRotate();
            }
        });
    }

    if (explodeViewBtn) {
        explodeViewBtn.addEventListener('click', function() {
            isExploded = !isExploded;
            
            if (isExploded) {
                // Animasi explode view yang lebih halus
                const layerElements = document.querySelectorAll('.plywood-layer');
                layerElements.forEach((layer, index) => {
                    layer.style.transition = 'transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                    const explodeDistance = (index - Math.floor(layerElements.length / 2)) * 50;
                    layer.style.transform = `translateZ(${explodeDistance}px)`;
                    
                    // Tambahkan rotasi sedikit untuk efek yang lebih dinamis
                    if (index % 2 === 0) {
                        layer.style.transform += ' rotateY(5deg)';
                    } else {
                        layer.style.transform += ' rotateY(-5deg)';
                    }
                });
                
                plywoodLayers.classList.add('exploded');
                this.innerHTML = '<i class="fas fa-compress-alt"></i> Gabungkan Lapisan';
                
                // Tampilkan label lapisan dengan animasi fade in
                const layerLabels = document.querySelectorAll('.layer-label');
                layerLabels.forEach(label => {
                    label.style.transition = 'opacity 0.5s ease 0.3s';
                    label.style.opacity = '1';
                });
            } else {
                // Kembalikan ke tampilan normal dengan animasi
                const layerElements = document.querySelectorAll('.plywood-layer');
                layerElements.forEach((layer, index) => {
                    layer.style.transition = 'transform 0.5s ease';
                    const zPosition = (index - Math.floor(layerElements.length / 2)) * 6;
                    layer.style.transform = `translateZ(${zPosition}px)`;
                });
                
                plywoodLayers.classList.remove('exploded');
                this.innerHTML = '<i class="fas fa-layer-group"></i> Tampilkan Lapisan';
                
                // Sembunyikan label lapisan
                const layerLabels = document.querySelectorAll('.layer-label');
                layerLabels.forEach(label => {
                    label.style.transition = 'opacity 0.3s ease';
                    label.style.opacity = '0';
                });
            }
        });
    }

    if (resetViewBtn) {
        resetViewBtn.addEventListener('click', function() {
            // Reset semua parameter dengan animasi yang halus
            rotation = { x: 10, y: 30 };
            scale = 1;
            isExploded = false;
            autoRotate = false;
            stopAutoRotate();
            
            plywoodLayers.style.transition = 'transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            plywoodLayers.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${scale})`;
            
            // Kembalikan posisi lapisan
            const layerElements = document.querySelectorAll('.plywood-layer');
            layerElements.forEach((layer, index) => {
                layer.style.transition = 'transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                const zPosition = (index - Math.floor(layerElements.length / 2)) * 6;
                layer.style.transform = `translateZ(${zPosition}px)`;
                layer.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.2)';
            });
            
            plywoodLayers.classList.remove('exploded');
            
            if (explodeViewBtn) {
                explodeViewBtn.innerHTML = '<i class="fas fa-layer-group"></i> Tampilkan Lapisan';
            }
            
            if (autoRotateBtn) {
                autoRotateBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Putar Otomatis';
            }
            
            // Sembunyikan label lapisan
            const layerLabels = document.querySelectorAll('.layer-label');
            layerLabels.forEach(label => {
                label.style.opacity = '0';
            });
            
            // Tambahkan efek flash untuk menunjukkan reset
            const flashEffect = document.createElement('div');
            flashEffect.className = 'flash-effect';
            plywoodModel.appendChild(flashEffect);
            
            setTimeout(() => {
                plywoodModel.removeChild(flashEffect);
            }, 500);
        });
    }

    // Tambahkan interaksi dengan info lapisan yang lebih responsif
    const layerInfoItems = document.querySelectorAll('.layer-info-item');
    layerInfoItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const layerType = this.getAttribute('data-layer');
            const layers = document.querySelectorAll(`.plywood-layer.${layerType}`);
            
            // Highlight lapisan dengan animasi yang lebih halus
            layers.forEach(layer => {
                layer.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease';
                
                // Ekstrak nilai z saat ini
                let currentZ = 0;
                const transformValue = layer.style.transform;
                if (transformValue) {
                    const match = transformValue.match(/translateZ\((\-?\d+)px\)/);
                    if (match && match[1]) {
                        currentZ = parseInt(match[1]);
                    }
                }
                
                layer.style.transform = `translateZ(${currentZ + 30}px)`;
                layer.style.boxShadow = '0 0 30px rgba(9, 0, 138, 0.7)';
                layer.classList.add('highlight');
            });
            
            // Tambahkan efek hover pada item info
            this.classList.add('active-info');
        });
        
        item.addEventListener('mouseleave', function() {
            if (isExploded) return;
            
            const layers = document.querySelectorAll('.plywood-layer');
            layers.forEach((layer, index) => {
                layer.style.transition = 'transform 0.5s ease, box-shadow 0.3s ease';
                const zPosition = (index - Math.floor(layers.length / 2)) * 6;
                layer.style.transform = `translateZ(${zPosition}px)`;
                layer.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.2)';
                layer.classList.remove('highlight');
            });
            
            // Hapus efek hover pada item info
            this.classList.remove('active-info');
        });
    });

    // Tambahkan efek hover pada model
    plywoodModelContainer.addEventListener('mouseenter', function() {
        plywoodLayers.classList.add('hover-effect');
    });
    
    plywoodModelContainer.addEventListener('mouseleave', function() {
        plywoodLayers.classList.remove('hover-effect');
    });

    // Inisialisasi tampilan awal
    plywoodLayers.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${scale})`;
    
    // Tambahkan efek ambient light
    const ambientLight = document.createElement('div');
    ambientLight.className = 'ambient-light';
    plywoodModel.appendChild(ambientLight);
    
    // Tambahkan instruksi penggunaan
    const instructions = document.createElement('div');
    instructions.className = 'model-instructions';
    instructions.innerHTML = '<p><i class="fas fa-mouse-pointer"></i> Klik dan geser untuk memutar model</p>';
    plywoodModelContainer.appendChild(instructions);
    
    // Sembunyikan instruksi setelah interaksi pertama
    plywoodModelContainer.addEventListener('mousedown', function() {
        instructions.style.opacity = '0';
        setTimeout(() => {
            instructions.style.display = 'none';
        }, 500);
    }, { once: true });
}

// Panggil fungsi inisialisasi saat dokumen dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi AOS
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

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
                });
            });
        }
    });

    // ===== TAB FUNCTIONALITY =====
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // Fungsi untuk mengaktifkan tab
    function activateTab(tabId) {
        // Nonaktifkan semua tab
        tabBtns.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Aktifkan tab yang dipilih
        const selectedBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
        const selectedContent = document.getElementById(tabId);
        
        if (selectedBtn && selectedContent) {
            selectedBtn.classList.add('active');
            selectedContent.classList.add('active');
            
            // Animasi konten dengan AOS
            const animElements = selectedContent.querySelectorAll('[data-aos]');
            animElements.forEach(el => {
                el.classList.remove('aos-animate');
                setTimeout(() => {
                    el.classList.add('aos-animate');
                }, 50);
            });
        }
    }
    
    // Event listener untuk klik pada tab
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            activateTab(tabId);
        });
    });
    
    // Aktifkan tab pertama secara default
    if (tabBtns.length > 0) {
        const firstTabId = tabBtns[0].getAttribute('data-tab');
        activateTab(firstTabId);
    }

    // Inisialisasi model interaktif plywood
    initPlywoodModel();
    
    // Inisialisasi counter animasi
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statNumbers.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const endValue = parseInt(target.getAttribute('data-value'));
                    animateCounter(target, 0, endValue, 2000);
                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(number => {
            const value = number.textContent;
            number.setAttribute('data-value', value);
            number.textContent = '0';
            observer.observe(number);
        });
    }
});