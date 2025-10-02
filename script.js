// Mock data
const mockHandymen = [
    {
        id: 1,
        name: "Ahmad Supriadi",
        specialty: "Tukang Bangunan",
        rating: 4.8,
        experience: "8 tahun",
        location: "Jakarta Selatan",
        coverage: "Jabodetabek",
        photo: "https://images.unsplash.com/photo-1679679811837-c28b2586f533",
        description: "Spesialis renovasi rumah, pembangunan dari nol, dan perbaikan struktur bangunan. Berpengalaman menangani proyek residential dan komersial.",
        services: ["Renovasi Rumah", "Pembangunan Baru", "Perbaikan Struktur", "Finishing"],
        price: "Rp 150.000 - 300.000/hari",
        phone: "+62 812-3456-7890"
    },
    {
        id: 2,
        name: "Budi Hartanto",
        specialty: "Tukang Listrik",
        rating: 4.9,
        experience: "6 tahun",
        location: "Jakarta Timur", 
        coverage: "Jakarta & Bekasi",
        photo: "https://images.unsplash.com/photo-1748640857970-35c0c1e8413e",
        description: "Ahli instalasi listrik rumah tangga dan industri. Tersertifikat dan berpengalaman menangani berbagai masalah kelistrikan.",
        services: ["Instalasi Listrik", "Perbaikan MCB", "Pemasangan Lampu", "Maintenance Panel"],
        price: "Rp 100.000 - 200.000/hari",
        phone: "+62 813-9876-5432"
    },
    {
        id: 3,
        name: "Cahyo Nugroho",
        specialty: "Tukang Ledeng",
        rating: 4.7,
        experience: "5 tahun",
        location: "Jakarta Barat",
        coverage: "Jakarta & Tangerang",
        photo: "https://images.unsplash.com/photo-1651001525995-b7171e96eef8",
        description: "Spesialis perbaikan dan instalasi sistem pipa air, toilet, dan drainage. Siap melayani emergency 24 jam.",
        services: ["Perbaikan Pipa", "Instalasi Water Heater", "Unclog Toilet", "Maintenance Pompa"],
        price: "Rp 80.000 - 180.000/hari",
        phone: "+62 814-5678-9012"
    },
    {
        id: 4,
        name: "Dedi Kurniawan",
        specialty: "Tukang Cat",
        rating: 4.6,
        experience: "7 tahun",
        location: "Jakarta Utara",
        coverage: "Jabodetabek",
        photo: "https://images.unsplash.com/photo-1607710577593-5c806a0dc7b9",
        description: "Profesional cat interior dan eksterior dengan hasil finishing berkualitas tinggi. Menggunakan cat berkualitas premium.",
        services: ["Cat Interior", "Cat Eksterior", "Decorative Painting", "Wall Treatment"],
        price: "Rp 120.000 - 250.000/hari", 
        phone: "+62 815-2345-6789"
    },
    {
        id: 5,
        name: "Eko Prasetyo",
        specialty: "Tukang Kayu",
        rating: 4.8,
        experience: "10 tahun",
        location: "Jakarta Pusat",
        coverage: "Jabodetabek",
        photo: "https://images.unsplash.com/photo-1624101910729-b4f4371ff265",
        description: "Master craftsman kayu dengan keahlian furniture custom, kusen, dan wooden flooring. Hasil kerja rapi dan presisi.",
        services: ["Furniture Custom", "Kusen Jendela", "Wooden Flooring", "Kitchen Set"],
        price: "Rp 180.000 - 350.000/hari",
        phone: "+62 816-7890-1234"
    },
    {
        id: 6,
        name: "Fajar Setiawan", 
        specialty: "Tukang AC",
        rating: 4.7,
        experience: "4 tahun",
        location: "Depok",
        coverage: "Jabodetabek",
        photo: "https://images.unsplash.com/photo-1740754699699-c8b4b1635faf",
        description: "Spesialis service dan instalasi AC untuk rumah dan kantor. Bergaransi dan menggunakan spare parts original.",
        services: ["Instalasi AC", "Service AC", "Perbaikan Kompresor", "Maintenance Rutin"],
        price: "Rp 100.000 - 200.000/hari",
        phone: "+62 817-3456-7890"
    }
];

const mockServices = [
    {
        id: 1,
        title: "Tukang Bangunan",
        description: "Renovasi, pembangunan, dan perbaikan struktur rumah profesional",
        icon: "hammer"
    },
    {
        id: 2, 
        title: "Tukang Listrik",
        description: "Instalasi dan perbaikan sistem kelistrikan bersertifikat",
        icon: "zap"
    },
    {
        id: 3,
        title: "Tukang Ledeng", 
        description: "Perbaikan pipa, instalasi air, dan sistem drainage",
        icon: "wrench"
    },
    {
        id: 4,
        title: "Tukang Cat",
        description: "Cat interior dan eksterior dengan hasil finishing premium",
        icon: "paintbrush"
    }
];

const mockTestimonials = [
    {
        id: 1,
        name: "Sarah Wijaya",
        rating: 5,
        comment: "Pelayanan sangat memuaskan! Tukang yang datang profesional dan hasil pekerjaannya rapi. Recommended banget!",
        photo: "https://images.unsplash.com/photo-1494790108755-2616b612b6c3?w=150&h=150&fit=crop&crop=face",
        location: "Jakarta Selatan"
    },
    {
        id: 2,
        name: "Rizki Pratama",
        rating: 5,
        comment: "Cepat, mudah, dan terpercaya. Dalam 1 jam sudah dapat tukang listrik yang handal. Terima kasih!",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        location: "Jakarta Timur"
    },
    {
        id: 3,
        name: "Maya Sari",
        rating: 4,
        comment: "Platform yang sangat membantu! Akhirnya tidak bingung lagi cari tukang yang bisa dipercaya.",
        photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        location: "Bekasi"
    }
];

const mockWorkSteps = [
    {
        step: 1,
        title: "Pilih Tukang",
        description: "Pilih tukang sesuai kebutuhan Anda dari daftar profesional terpercaya"
    },
    {
        step: 2, 
        title: "Hubungi & Atur Jadwal",
        description: "Hubungi langsung dan atur jadwal yang sesuai dengan kebutuhan Anda"
    },
    {
        step: 3,
        title: "Tukang Datang & Selesaikan Pekerjaan", 
        description: "Tukang profesional datang tepat waktu dan menyelesaikan pekerjaan dengan berkualitas"
    }
];

// Global variables
let currentTestimonialIndex = 0;
let testimonialInterval;
let selectedHandyman = null;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Lucide icons
    lucide.createIcons();
    
    // Populate content
    populateServices();
    populateHandymen();
    populateWorkSteps();
    populateTestimonials();
    
    // Start testimonial carousel
    startTestimonialCarousel();
    
    // Add scroll animations
    addScrollAnimations();
});

// Navigation functions
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = element.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
        
        // Close mobile menu if open
        closeMobileMenu();
    }
}

function toggleMobileMenu() {
    const mobileNav = document.querySelector('.mobile-nav');
    const menuIcon = document.querySelector('.menu-icon');
    const closeIcon = document.querySelector('.close-icon');
    
    mobileNav.classList.toggle('hidden');
    menuIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
}

function closeMobileMenu() {
    const mobileNav = document.querySelector('.mobile-nav');
    const menuIcon = document.querySelector('.menu-icon');
    const closeIcon = document.querySelector('.close-icon');
    
    mobileNav.classList.add('hidden');
    menuIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
}

// Content population functions
function populateServices() {
    const servicesGrid = document.getElementById('services-grid');
    
    mockServices.forEach((service, index) => {
        const serviceCard = document.createElement('div');
        serviceCard.className = `service-card animate-fade-up`;
        serviceCard.style.animationDelay = `${index * 200}ms`;
        
        serviceCard.innerHTML = `
            <div class="service-icon">
                <i data-lucide="${service.icon}"></i>
            </div>
            <h3 class="service-title">${service.title}</h3>
            <p class="service-desc">${service.description}</p>
        `;
        
        servicesGrid.appendChild(serviceCard);
    });
    
    // Re-initialize icons after adding content
    lucide.createIcons();
}

function populateHandymen() {
    const handymenGrid = document.getElementById('handymen-grid');
    
    mockHandymen.forEach((handyman, index) => {
        const handymanCard = document.createElement('div');
        handymanCard.className = `handyman-card animate-fade-up`;
        handymanCard.style.animationDelay = `${index * 150}ms`;
        
        handymanCard.innerHTML = `
            <img src="${handyman.photo}" alt="${handyman.name}" class="handyman-photo">
            <h3 class="handyman-name">${handyman.name}</h3>
            <div class="handyman-specialty">${handyman.specialty}</div>
            <div class="handyman-info">
                <div class="rating">
                    <i data-lucide="star" class="star"></i>
                    <span>${handyman.rating}</span>
                </div>
                <span>•</span>
                <div class="experience">
                    <i data-lucide="clock"></i>
                    <span>${handyman.experience}</span>
                </div>
            </div>
            <div class="handyman-info">
                <i data-lucide="map-pin"></i>
                <span>${handyman.location}</span>
            </div>
            <button class="handyman-btn" onclick="openHandymanModal(${handyman.id})">
                Lihat Detail
            </button>
        `;
        
        handymenGrid.appendChild(handymanCard);
    });
    
    // Re-initialize icons
    lucide.createIcons();
}

function populateWorkSteps() {
    const workSteps = document.getElementById('work-steps');
    
    mockWorkSteps.forEach((step, index) => {
        const stepElement = document.createElement('div');
        stepElement.className = `work-step animate-fade-up`;
        stepElement.style.animationDelay = `${index * 300}ms`;
        
        stepElement.innerHTML = `
            <div class="step-number">${step.step}</div>
            <div class="step-content">
                <h3>${step.title}</h3>
                <p>${step.description}</p>
            </div>
        `;
        
        workSteps.appendChild(stepElement);
    });
}

function populateTestimonials() {
    updateTestimonialDisplay();
    updateCarouselDots();
}

// Testimonial carousel functions
function startTestimonialCarousel() {
    testimonialInterval = setInterval(() => {
        nextTestimonial();
    }, 5000);
}

function stopTestimonialCarousel() {
    if (testimonialInterval) {
        clearInterval(testimonialInterval);
    }
}

function nextTestimonial() {
    currentTestimonialIndex = (currentTestimonialIndex + 1) % mockTestimonials.length;
    updateTestimonialDisplay();
    updateCarouselDots();
}

function prevTestimonial() {
    currentTestimonialIndex = (currentTestimonialIndex - 1 + mockTestimonials.length) % mockTestimonials.length;
    updateTestimonialDisplay();
    updateCarouselDots();
    
    // Restart carousel timer
    stopTestimonialCarousel();
    startTestimonialCarousel();
}

function goToTestimonial(index) {
    currentTestimonialIndex = index;
    updateTestimonialDisplay();
    updateCarouselDots();
    
    // Restart carousel timer
    stopTestimonialCarousel();
    startTestimonialCarousel();
}

function updateTestimonialDisplay() {
    const testimonialCard = document.getElementById('testimonial-card');
    const testimonial = mockTestimonials[currentTestimonialIndex];
    
    // Generate star rating
    let stars = '';
    for (let i = 0; i < 5; i++) {
        if (i < testimonial.rating) {
            stars += '<i data-lucide="star" class="star"></i>';
        } else {
            stars += '<i data-lucide="star" style="color: #d1d5db;"></i>';
        }
    }
    
    testimonialCard.innerHTML = `
        <div class="testimonial-rating">${stars}</div>
        <blockquote class="testimonial-comment">"${testimonial.comment}"</blockquote>
        <div class="testimonial-author">
            <img src="${testimonial.photo}" alt="${testimonial.name}" class="author-photo">
            <div>
                <div class="author-name">${testimonial.name}</div>
                <div class="author-location">${testimonial.location}</div>
            </div>
        </div>
    `;
    
    // Re-initialize icons
    lucide.createIcons();
}

function updateCarouselDots() {
    const dotsContainer = document.getElementById('carousel-dots');
    
    let dotsHTML = '';
    mockTestimonials.forEach((_, index) => {
        const isActive = index === currentTestimonialIndex ? 'active' : '';
        dotsHTML += `<div class="dot ${isActive}" onclick="goToTestimonial(${index})"></div>`;
    });
    
    dotsContainer.innerHTML = dotsHTML;
}

// Modal functions
function openHandymanModal(handymanId) {
    selectedHandyman = mockHandymen.find(h => h.id === handymanId);
    if (!selectedHandyman) return;
    
    const modal = document.getElementById('handyman-modal');
    const modalBody = document.getElementById('modal-body');
    
    // Generate services tags
    let servicesHTML = '';
    selectedHandyman.services.forEach(service => {
        servicesHTML += `<div class="service-tag">${service}</div>`;
    });
    
    // Generate star rating
    let stars = '';
    for (let i = 0; i < 5; i++) {
        if (i < Math.floor(selectedHandyman.rating)) {
            stars += '<i data-lucide="star" class="star"></i>';
        } else {
            stars += '<i data-lucide="star" style="color: #d1d5db;"></i>';
        }
    }
    
    modalBody.innerHTML = `
        <div class="modal-profile">
            <img src="${selectedHandyman.photo}" alt="${selectedHandyman.name}" class="modal-photo">
            <div class="modal-info">
                <h3>${selectedHandyman.name}</h3>
                <div class="modal-specialty">${selectedHandyman.specialty}</div>
                <div class="modal-details">
                    <div class="rating">${stars} <span>${selectedHandyman.rating}</span></div>
                    <div class="experience">
                        <i data-lucide="clock"></i>
                        <span>${selectedHandyman.experience}</span>
                    </div>
                    <div class="location">
                        <i data-lucide="map-pin"></i>
                        <span>${selectedHandyman.location}</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="modal-section">
            <h4>Deskripsi</h4>
            <p>${selectedHandyman.description}</p>
        </div>
        
        <div class="modal-section">
            <h4>Layanan</h4>
            <div class="services-tags">${servicesHTML}</div>
        </div>
        
        <div class="details-grid">
            <div class="detail-item">
                <h5>Jangkauan Area</h5>
                <p>${selectedHandyman.coverage}</p>
            </div>
            <div class="detail-item">
                <h5>Harga</h5>
                <p>${selectedHandyman.price}</p>
            </div>
        </div>
        
        <div class="modal-actions">
            <button class="action-btn whatsapp-btn" onclick="handleContact('whatsapp')">
                <i data-lucide="message-circle"></i>
                WhatsApp
            </button>
            <button class="action-btn call-btn" onclick="handleContact('call')">
                <i data-lucide="phone"></i>
                Telepon
            </button>
        </div>
    `;
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    // Re-initialize icons
    lucide.createIcons();
}

function closeHandymanModal() {
    const modal = document.getElementById('handyman-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    selectedHandyman = null;
}

function handleContact(method) {
    if (!selectedHandyman) return;
    
    if (method === 'whatsapp') {
        console.log(`Menghubungi ${selectedHandyman.name} via WhatsApp: ${selectedHandyman.phone}`);
        alert(`Menghubungi ${selectedHandyman.name} via WhatsApp`);
    } else if (method === 'call') {
        console.log(`Menelepon ${selectedHandyman.name}: ${selectedHandyman.phone}`);
        alert(`Menelepon ${selectedHandyman.name}: ${selectedHandyman.phone}`);
    }
}

// Animation functions
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    const animatedElements = document.querySelectorAll('[class*="animate-"]');
    animatedElements.forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-overlay')) {
        closeHandymanModal();
    }
});

// Close modal with escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeHandymanModal();
    }
});

// Handle window resize
window.addEventListener('resize', function() {
    closeMobileMenu();
});

