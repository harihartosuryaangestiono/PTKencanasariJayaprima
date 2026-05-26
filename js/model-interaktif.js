// Model Interaktif Plywood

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
    
    // Tambahkan event listener untuk hover
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('mouseenter', function() {
            const dropdownContent = this.querySelector('.about-dropdown');
            if (dropdownContent) {
                dropdownContent.style.display = 'block';
            }
        });
        
        dropdown.addEventListener('mouseleave', function() {
            const dropdownContent = this.querySelector('.about-dropdown');
            if (dropdownContent) {
                dropdownContent.style.display = 'none';
            }
        });
    });

    // ===== 3D MODEL INITIALIZATION =====
    initPlywoodModel();
});

// Fungsi untuk inisialisasi model 3D plywood
function initPlywoodModel() {
    // Dapatkan container untuk model
    const container = document.getElementById('plywoodModel');
    if (!container) return;

    // Variabel untuk menyimpan objek Three.js
    let scene, camera, renderer, controls;
    let plywoodGroup, faceVeneerTop, faceVeneerBottom, crossBandTop, crossBandBottom, core;
    let isExploded = false;
    let isRotating = false;
    let rotationInterval;

    // Inisialisasi scene
    function init() {
        // Buat scene
        scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf5f5f5);

        // Buat kamera
        camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
        camera.position.z = 5;

        // Buat renderer
        renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        container.appendChild(renderer.domElement);

        // Tambahkan kontrol orbit
        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.enableZoom = true;

        // Tambahkan pencahayaan
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(1, 1, 1);
        scene.add(directionalLight);

        // Buat model plywood
        createPlywoodModel();

        // Event listener untuk resize window
        window.addEventListener('resize', onWindowResize);

        // Mulai animasi
        animate();
    }

    // Fungsi untuk membuat model plywood
    function createPlywoodModel() {
        plywoodGroup = new THREE.Group();

        // Buat material untuk setiap lapisan
        const faceVeneerMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xA0522D, 
            roughness: 0.7,
            metalness: 0.1
        });
        
        const crossBandMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x8B4513, 
            roughness: 0.8,
            metalness: 0.1
        });
        
        const coreMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x654321, 
            roughness: 0.9,
            metalness: 0.1
        });

        // Buat geometri untuk setiap lapisan
        const plywoodWidth = 3;
        const plywoodHeight = 2;
        const faceVeneerThickness = 0.1;
        const crossBandThickness = 0.15;
        const coreThickness = 0.3;

        // Face Veneer (atas)
        const faceVeneerTopGeometry = new THREE.BoxGeometry(plywoodWidth, plywoodHeight, faceVeneerThickness);
        faceVeneerTop = new THREE.Mesh(faceVeneerTopGeometry, faceVeneerMaterial);
        faceVeneerTop.position.z = crossBandThickness + coreThickness + faceVeneerThickness/2;

        // Cross Band (atas)
        const crossBandTopGeometry = new THREE.BoxGeometry(plywoodWidth, plywoodHeight, crossBandThickness);
        crossBandTop = new THREE.Mesh(crossBandTopGeometry, crossBandMaterial);
        crossBandTop.position.z = coreThickness/2 + crossBandThickness/2;

        // Core
        const coreGeometry = new THREE.BoxGeometry(plywoodWidth, plywoodHeight, coreThickness);
        core = new THREE.Mesh(coreGeometry, coreMaterial);
        core.position.z = 0;

        // Cross Band (bawah)
        const crossBandBottomGeometry = new THREE.BoxGeometry(plywoodWidth, plywoodHeight, crossBandThickness);
        crossBandBottom = new THREE.Mesh(crossBandBottomGeometry, crossBandMaterial);
        crossBandBottom.position.z = -(coreThickness/2 + crossBandThickness/2);

        // Face Veneer (bawah)
        const faceVeneerBottomGeometry = new THREE.BoxGeometry(plywoodWidth, plywoodHeight, faceVeneerThickness);
        faceVeneerBottom = new THREE.Mesh(faceVeneerBottomGeometry, faceVeneerMaterial);
        faceVeneerBottom.position.z = -(crossBandThickness + coreThickness + faceVeneerThickness/2);

        // Tambahkan semua lapisan ke grup
        plywoodGroup.add(faceVeneerTop);
        plywoodGroup.add(crossBandTop);
        plywoodGroup.add(core);
        plywoodGroup.add(crossBandBottom);
        plywoodGroup.add(faceVeneerBottom);

        // Rotasi grup agar terlihat lebih baik
        plywoodGroup.rotation.x = Math.PI / 6;
        plywoodGroup.rotation.y = Math.PI / 6;

        // Tambahkan grup ke scene
        scene.add(plywoodGroup);
    }

    // Fungsi untuk explode view
    function explodeView() {
        const spacing = isExploded ? 0 : 0.3;
        const duration = 1;

        gsap.to(faceVeneerTop.position, {
            z: crossBandThickness + 0.3 + spacing * 2 + faceVeneerTop.geometry.parameters.depth/2,
            duration: duration,
            ease: "power2.inOut"
        });

        gsap.to(crossBandTop.position, {
            z: 0.3 + spacing + crossBandTop.geometry.parameters.depth/2,
            duration: duration,
            ease: "power2.inOut"
        });

        gsap.to(crossBandBottom.position, {
            z: -(0.3 + spacing + crossBandBottom.geometry.parameters.depth/2),
            duration: duration,
            ease: "power2.inOut"
        });

        gsap.to(faceVeneerBottom.position, {
            z: -(crossBandThickness + 0.3 + spacing * 2 + faceVeneerBottom.geometry.parameters.depth/2),
            duration: duration,
            ease: "power2.inOut"
        });

        isExploded = !isExploded;

        // Highlight layer info
        const layerInfos = document.querySelectorAll('.layer-info');
        layerInfos.forEach(info => {
            if (isExploded) {
                info.classList.add('active');
            } else {
                info.classList.remove('active');
            }
        });
    }

    // Fungsi untuk toggle rotasi
    function toggleRotation() {
        isRotating = !isRotating;
        
        if (isRotating) {
            rotationInterval = setInterval(() => {
                plywoodGroup.rotation.y += 0.01;
            }, 16);
        } else {
            clearInterval(rotationInterval);
        }
    }

    // Fungsi untuk reset model
    function resetModel() {
        // Reset explode view
        if (isExploded) {
            explodeView();
        }

        // Reset rotasi
        if (isRotating) {
            toggleRotation();
        }

        // Reset posisi kamera dan kontrol
        gsap.to(plywoodGroup.rotation, {
            x: Math.PI / 6,
            y: Math.PI / 6,
            z: 0,
            duration: 1,
            ease: "power2.inOut"
        });

        gsap.to(camera.position, {
            x: 0,
            y: 0,
            z: 5,
            duration: 1,
            ease: "power2.inOut",
            onComplete: () => {
                controls.reset();
            }
        });
    }

    // Fungsi untuk resize window
    function onWindowResize() {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    }

    // Fungsi animasi
    function animate() {
        requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
    }

    // Inisialisasi model
    init();

    // Event listeners untuk tombol kontrol
    document.getElementById('explodeBtn').addEventListener('click', explodeView);
    document.getElementById('rotateBtn').addEventListener('click', toggleRotation);
    document.getElementById('resetBtn').addEventListener('click', resetModel);

    // Event listeners untuk layer info
    document.getElementById('faceVeneer').addEventListener('mouseenter', () => {
        if (isExploded) {
            gsap.to(faceVeneerTop.scale, { x: 1.05, y: 1.05, z: 1.05, duration: 0.3 });
            gsap.to(faceVeneerBottom.scale, { x: 1.05, y: 1.05, z: 1.05, duration: 0.3 });
        }
    });

    document.getElementById('faceVeneer').addEventListener('mouseleave', () => {
        gsap.to(faceVeneerTop.scale, { x: 1, y: 1, z: 1, duration: 0.3 });
        gsap.to(faceVeneerBottom.scale, { x: 1, y: 1, z: 1, duration: 0.3 });
    });

    document.getElementById('crossBand').addEventListener('mouseenter', () => {
        if (isExploded) {
            gsap.to(crossBandTop.scale, { x: 1.05, y: 1.05, z: 1.05, duration: 0.3 });
            gsap.to(crossBandBottom.scale, { x: 1.05, y: 1.05, z: 1.05, duration: 0.3 });
        }
    });

    document.getElementById('crossBand').addEventListener('mouseleave', () => {
        gsap.to(crossBandTop.scale, { x: 1, y: 1, z: 1, duration: 0.3 });
        gsap.to(crossBandBottom.scale, { x: 1, y: 1, z: 1, duration: 0.3 });
    });

    document.getElementById('core').addEventListener('mouseenter', () => {
        if (isExploded) {
            gsap.to(core.scale, { x: 1.05, y: 1.05, z: 1.05, duration: 0.3 });
        }
    });

    document.getElementById('core').addEventListener('mouseleave', () => {
        gsap.to(core.scale, { x: 1, y: 1, z: 1, duration: 0.3 });
    });
}