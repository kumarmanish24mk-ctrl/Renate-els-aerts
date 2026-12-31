document.addEventListener('DOMContentLoaded', () => {
    // Find all gallery containers on the page
    const galleryContainers = document.querySelectorAll('.docs-grid, .artwork-story-grid');
    if (galleryContainers.length === 0) return;

    // Detect language from <html> tag for accessible ARIA labels
    const isDutch = document.documentElement.lang === 'nl';

    // Inject modal dynamically into DOM
    const modal = document.createElement('div');
    modal.className = 'lightbox-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', isDutch ? 'Afbeelding vergroten' : 'Enlarge image');
    modal.innerHTML = `
        <button class="lightbox-close" aria-label="${isDutch ? 'Sluiten' : 'Close'}">&times;</button>
        <button class="lightbox-nav lightbox-prev" aria-label="${isDutch ? 'Vorige afbeelding' : 'Previous image'}">&#10094;</button>
        <img class="lightbox-content" src="" alt="Vergrote weergave">
        <button class="lightbox-nav lightbox-next" aria-label="${isDutch ? 'Volgende afbeelding' : 'Next image'}">&#10095;</button>
    `;
    document.body.appendChild(modal);

    const modalImg = modal.querySelector('.lightbox-content');
    const closeBtn = modal.querySelector('.lightbox-close');
    const prevBtn = modal.querySelector('.lightbox-prev');
    const nextBtn = modal.querySelector('.lightbox-next');

    // State scoped to the currently active gallery section
    let currentGalleryCards = [];
    let currentIndex = 0;

    const updateModalImage = (index) => {
        currentIndex = index;
        const img = currentGalleryCards[currentIndex].querySelector('img');
        if (img) {
            modalImg.src = img.src;
            modalImg.alt = img.alt;
        }
    };

    const openModal = (cardsGroup, index) => {
        currentGalleryCards = cardsGroup;
        updateModalImage(index);
        modal.classList.add('is-active');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.classList.remove('is-active');
        document.body.style.overflow = '';
    };

    const showPrev = () => {
        if (currentGalleryCards.length === 0) return;
        const newIndex = (currentIndex - 1 + currentGalleryCards.length) % currentGalleryCards.length;
        updateModalImage(newIndex);
    };

    const showNext = () => {
        if (currentGalleryCards.length === 0) return;
        const newIndex = (currentIndex + 1) % currentGalleryCards.length;
        updateModalImage(newIndex);
    };

    // Attach event listeners scoped to each individual gallery section
    galleryContainers.forEach(container => {
        const sectionCards = Array.from(container.querySelectorAll('.doc-card, .story-card'));

        sectionCards.forEach((card, index) => {
            const img = card.querySelector('img');
            if (!img) return;

            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', `${isDutch ? 'Bekijk' : 'View'} ${img.alt}`);

            card.addEventListener('click', () => openModal(sectionCards, index));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(sectionCards, index);
                }
            });
        });
    });

    closeBtn.addEventListener('click', closeModal);
    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showPrev();
    });
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showNext();
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('is-active')) return;

        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
    });
});