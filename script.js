/**
 * Gallery Data
 * Structure: { image, title, description, category }
 */
const galleryImages = [
    {
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
        title: "Mountain Adventure",
        description: "A beautiful mountain landscape captured during a peaceful morning.",
        category: "Nature"
    },
    {
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        title: "Ocean View",
        description: "A peaceful view of the crystal clear ocean waves hitting the shore.",
        category: "Travel"
    },
    {
        image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=80",
        title: "Modern City",
        description: "The vibrant energy of a modern city at twilight with bright lights.",
        category: "Architecture"
    },
    {
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
        title: "Coding Workspace",
        description: "A clean and organized developer workspace with high-tech equipment.",
        category: "Technology"
    },
    {
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
        title: "Deep Forest",
        description: "Sunlight filtering through the dense canopy of an ancient green forest.",
        category: "Nature"
    },
    {
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
        title: "Glass Skyscraper",
        description: "Stunning reflection of the blue sky on a modern glass architectural marvel.",
        category: "Architecture"
    },
    {
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
        title: "Digital Collaboration",
        description: "Modern technology enabling global collaboration and connectivity.",
        category: "Technology"
    },
    {
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
        title: "Mountain Lake",
        description: "A serene lake surrounded by majestic snow-capped peaks in the distance.",
        category: "Travel"
    },
    {
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        title: "Yosemite Valley",
        description: "The breathtaking iconic view of Yosemite National Park's granite cliffs.",
        category: "Nature"
    },
    {
        image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
        title: "Misty Mountains",
        description: "Fog rolling over the emerald green hills during a quiet morning.",
        category: "Nature"
    },
    {
        image: "https://images.unsplash.com/photo-1533134486753-c833f074868f?auto=format&fit=crop&w=800&q=80",
        title: "Geometric Design",
        description: "Abstract geometric architecture focusing on lines and shadows.",
        category: "Architecture"
    },
    {
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
        title: "Circuit Board",
        description: "The intricate complexity of a modern computer motherboard.",
        category: "Technology"
    }
];

// Configuration
const INITIAL_ITEMS = 8;
const ITEMS_PER_LOAD = 4;

// State
let currentFilteredImages = [...galleryImages];
let visibleCount = INITIAL_ITEMS;
let activeCategory = 'all';
let currentSearchQuery = '';
let currentLightboxIndex = 0;

// DOM Elements
const galleryGrid = document.getElementById('galleryGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const noResults = document.getElementById('noResults');
const imageSearch = document.getElementById('imageSearch');
const filterButtons = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc = document.getElementById('lightboxDesc');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

/**
 * Initialize Gallery
 */
function init() {
    renderGallery();
    setupEventListeners();
}

/**
 * Render Gallery Cards
 */
function renderGallery() {
    galleryGrid.innerHTML = '';
    
    // Filter by category and search query
    currentFilteredImages = galleryImages.filter(img => {
        const matchesCategory = activeCategory === 'all' || img.category === activeCategory;
        const matchesSearch = img.title.toLowerCase().includes(currentSearchQuery.toLowerCase()) || 
                             img.description.toLowerCase().includes(currentSearchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const itemsToShow = currentFilteredImages.slice(0, visibleCount);

    if (itemsToShow.length === 0) {
        noResults.classList.remove('hidden');
        loadMoreBtn.classList.add('hidden');
    } else {
        noResults.classList.add('hidden');
        
        itemsToShow.forEach((imgData, index) => {
            const card = createCard(imgData, index);
            galleryGrid.appendChild(card);
        });

        // Toggle Load More button
        if (visibleCount >= currentFilteredImages.length) {
            loadMoreBtn.classList.add('hidden');
        } else {
            loadMoreBtn.classList.remove('hidden');
        }
    }
}

/**
 * Create Gallery Card Element
 */
function createCard(data, index) {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `View ${data.title}`);
    item.tabIndex = 0;

    item.innerHTML = `
        <div class="image-box">
            <img src="${data.image}" alt="${data.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/800x600?text=Image+Unavailable'">
        </div>
        <div class="item-info">
            <h3>${data.title}</h3>
            <p>${data.description}</p>
        </div>
    `;

    item.addEventListener('click', () => openLightbox(index));
    item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') openLightbox(index);
    });

    return item;
}

/**
 * Event Listeners
 */
function setupEventListeners() {
    // Search
    imageSearch.addEventListener('input', (e) => {
        currentSearchQuery = e.target.value;
        visibleCount = INITIAL_ITEMS;
        renderGallery();
    });

    // Filter Buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = btn.dataset.category;
            visibleCount = INITIAL_ITEMS;
            renderGallery();
        });
    });

    // Load More
    loadMoreBtn.addEventListener('click', () => {
        visibleCount += ITEMS_PER_LOAD;
        renderGallery();
    });

    // Lightbox Controls
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', showPrevImage);
    lightboxNext.addEventListener('click', showNextImage);
    
    // Close on backdrop click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard Controls
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('hidden')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
    });

    // Mobile Swipe Support
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, {passive: true});

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, {passive: true});

    function handleSwipe() {
        const threshold = 50;
        if (touchEndX < touchStartX - threshold) {
            showNextImage(); // Swipe Left -> Next
        } else if (touchEndX > touchStartX + threshold) {
            showPrevImage(); // Swipe Right -> Prev
        }
    }
}

/**
 * Lightbox Functions
 */
function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightboxContent();
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeLightbox() {
    lightbox.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function updateLightboxContent() {
    const imgData = currentFilteredImages[currentLightboxIndex];
    lightboxImg.src = imgData.image;
    lightboxImg.alt = imgData.title;
    lightboxTitle.textContent = imgData.title;
    lightboxDesc.textContent = imgData.description;
}

function showPrevImage() {
    currentLightboxIndex = (currentLightboxIndex - 1 + currentFilteredImages.length) % currentFilteredImages.length;
    updateLightboxContent();
}

function showNextImage() {
    currentLightboxIndex = (currentLightboxIndex + 1) % currentFilteredImages.length;
    updateLightboxContent();
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
