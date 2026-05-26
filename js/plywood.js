// Inisialisasi saat dokumen siap
$(document).ready(function() {
    // Progress Bar
    const progressBar = document.getElementById('progressBar');
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = `${scrolled}%`;
    });

    // Inisialisasi AOS
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true
    });

    // Scroll to top button
    var progressPath = document.querySelector('.progress-wrap path');
    var pathLength = progressPath.getTotalLength();
    progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
    progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
    progressPath.style.strokeDashoffset = pathLength;
    progressPath.getBoundingClientRect();
    progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';		
    
    var updateProgress = function () {
        var scroll = $(window).scrollTop();
        var height = $(document).height() - $(window).height();
        var progress = pathLength - (scroll * pathLength / height);
        progressPath.style.strokeDashoffset = progress;
    }
    
    updateProgress();
    
    $(window).scroll(function () {
        updateProgress();
        if ($(this).scrollTop() > 50) {
            $('.progress-wrap').addClass('active-progress');
        } else {
            $('.progress-wrap').removeClass('active-progress');
        }
    });
    
    $('.progress-wrap').on('click', function (event) {
        event.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, 500);
        return false;
    });

    // Filter Produk
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productContainer = document.querySelector('.product-container');
    const productItems = document.querySelectorAll('.product-item');

    // Tampilkan product container saat halaman dimuat
    setTimeout(() => {
        productContainer.classList.add('active');
    }, 500);

    // Function to filter products
    function filterProducts(filterValue) {
        productItems.forEach(item => {
            if (filterValue === 'all') {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 100);
            } else if (item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 100);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Hapus kelas active dari semua tombol
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Tambahkan kelas active ke tombol yang diklik
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');
            filterProducts(filterValue);
        });
    });

    // Display all products on page load
    // Set 'Semua Produk' button as active and filter all products
    const allProductsButton = document.querySelector('.filter-btn[data-filter="all"]');
    if (allProductsButton) {
        allProductsButton.classList.add('active');
        filterProducts('all');
    }

    // Modal Produk
    const viewDetailsButtons = document.querySelectorAll('.view-details');
    const productModal = document.getElementById('productModal');
    const closeModal = document.querySelector('.close-modal');
    const modalMainImage = document.getElementById('modalMainImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalBadge = document.getElementById('modalBadge');
    const modalDescription = document.getElementById('modalDescription');
    const modalSpecs = document.getElementById('modalSpecs');
    const thumbnails = document.querySelectorAll('.thumbnail');

    // Data produk
    const productData = {
        'lvl': {
            title: 'LVL Plywood',
            badge: 'Premium',
            description: 'LVL (Laminated Veneer Lumber) Plywood adalah produk kayu rekayasa yang terbuat dari lapisan veneer kayu yang direkatkan bersama dengan arah serat yang sama, memberikan kekuatan dan stabilitas yang luar biasa.',
            image: 'css/assets/LVL.jpg',
            specs: [
                { label: 'Ukuran', value: '3\' ~ 4\' / 900mm ~ 1,250mm x 6\' ~ 8\' / 1,800mm ~ 2,500mm' },
                { label: 'Ketebalan', value: '25mm ~ 75mm' },
                { label: 'Kegunaan', value: 'Konstruksi struktural, balok, kolom, rangka pintu dan jendela' },
                { label: 'Keunggulan', value: 'Kekuatan tinggi, stabilitas dimensi, tahan lenting' }
            ]
        },
        'mdcp': {
            title: 'MDCP (Medium Density Cement Panel)',
            badge: 'Tahan Api',
            description: 'MDCP adalah panel semen berkerapatan sedang yang menggabungkan serat kayu dengan semen, menghasilkan material yang tahan air, tahan api, dan tahan rayap untuk aplikasi eksterior dan interior.',
            image: 'css/assets/MDCP.jpg',
            specs: [
                { label: 'Ukuran', value: '1,220mm x 2,440mm' },
                { label: 'Ketebalan', value: '6mm ~ 18mm' },
                { label: 'Kegunaan', value: 'Dinding eksterior, partisi, langit-langit, lantai' },
                { label: 'Keunggulan', value: 'Tahan air, tahan api, tahan rayap, mudah dipasang' }
            ]
        },
        'hmcp': {
            title: 'HMCP (High Moisture Content Plywood)',
            badge: 'Tahan Air',
            description: 'HMCP adalah plywood yang dirancang khusus untuk lingkungan dengan kelembaban tinggi, dengan perlakuan khusus untuk mencegah pembengkakan dan kerusakan akibat air.',
            image: 'css/assets/HMCP.jpg',
            specs: [
                { label: 'Ukuran', value: '1,220mm x 2,440mm' },
                { label: 'Ketebalan', value: '9mm ~ 18mm' },
                { label: 'Kegunaan', value: 'Kamar mandi, dapur, area basah, eksterior' },
                { label: 'Keunggulan', value: 'Tahan kelembaban tinggi, stabilitas dimensi, tahan jamur' }
            ]
        },
        'flexy': {
            title: 'Flexy Plywood',
            badge: 'Fleksibel',
            description: 'Flexy Plywood adalah plywood tipis yang sangat fleksibel, dirancang untuk aplikasi melengkung dan bentuk tidak beraturan, ideal untuk desain interior kreatif dan furnitur modern.',
            image: 'css/assets/flex.jpg',
            specs: [
                { label: 'Ukuran', value: '1,220mm x 2,440mm' },
                { label: 'Ketebalan', value: '3mm ~ 5mm' },
                { label: 'Kegunaan', value: 'Furnitur melengkung, dekorasi interior, panel dinding melengkung' },
                { label: 'Keunggulan', value: 'Sangat fleksibel, mudah dibentuk, permukaan halus' }
            ]
        }
    };

    // Buka modal saat tombol detail diklik
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', () => {
            const productId = button.getAttribute('data-product');
            const product = productData[productId];

            if (product) {
                modalTitle.textContent = product.title;
                modalBadge.textContent = product.badge;
                modalDescription.textContent = product.description;
                modalMainImage.src = product.image;

                // Bersihkan dan isi spesifikasi
                modalSpecs.innerHTML = '';
                product.specs.forEach(spec => {
                    const specItem = document.createElement('div');
                    specItem.className = 'modal-spec-item';
                    specItem.innerHTML = `
                        <span class="spec-label">${spec.label}:</span>
                        <span>${spec.value}</span>
                    `;
                    modalSpecs.appendChild(specItem);
                });

                // Tampilkan modal dengan animasi
                productModal.style.display = 'flex';
                setTimeout(() => {
                    productModal.classList.add('active');
                }, 10);
                document.body.style.overflow = 'hidden'; // Mencegah scroll
            }
        });
    });

    // Tutup modal
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            productModal.classList.remove('active');
            setTimeout(() => {
                productModal.style.display = 'none';
            }, 300);
            document.body.style.overflow = 'auto'; // Aktifkan scroll kembali
        });
    }

    // Klik di luar modal untuk menutup
    window.addEventListener('click', (e) => {
        if (e.target === productModal) {
            productModal.classList.remove('active');
            setTimeout(() => {
                productModal.style.display = 'none';
            }, 300);
            document.body.style.overflow = 'auto';
        }
    });

    // Ganti gambar utama saat thumbnail diklik
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', () => {
            // Hapus kelas active dari semua thumbnail
            thumbnails.forEach(thumb => thumb.classList.remove('active'));
            // Tambahkan kelas active ke thumbnail yang diklik
            thumbnail.classList.add('active');
            // Ganti gambar utama
            modalMainImage.src = thumbnail.querySelector('img').src;
        });
    });
});

    

