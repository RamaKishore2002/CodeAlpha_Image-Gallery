document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentVisibleImages = [];
    let currentIndex = 0;

    // Initialize visible images array
    updateVisibleImages();

    // --- 1. Filtering Logic ---
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Filter the gallery items
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });

            // Update the array of currently visible images for lightbox navigation
            updateVisibleImages();
        });
    });

    function updateVisibleImages() {
        currentVisibleImages = Array.from(galleryItems).filter(item => !item.classList.contains('hide'));
    }

    // --- 2. Lightbox Open/Close Logic ---
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
            
            // Set the current index based on visible images
            currentIndex = currentVisibleImages.indexOf(item);
        });
    });

    closeBtn.addEventListener('click', closeLightbox);
    
    // Close on outside click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
    }

    // --- 3. Lightbox Navigation Logic ---
    prevBtn.addEventListener('click', () => navigate(-1));
    nextBtn.addEventListener('click', () => navigate(1));

    function navigate(direction) {
        currentIndex += direction;

        // Loop back to start/end if out of bounds
        if (currentIndex < 0) {
            currentIndex = currentVisibleImages.length - 1;
        } else if (currentIndex >= currentVisibleImages.length) {
            currentIndex = 0;
        }

        // Update lightbox image
        const newImg = currentVisibleImages[currentIndex].querySelector('img');
        lightboxImg.src = newImg.src;
    }

    // Keyboard navigation (Esc to close, Arrows to navigate)
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigate(-1);
        if (e.key === 'ArrowRight') navigate(1);
    });
});