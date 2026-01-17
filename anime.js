// Filter functionality
const filterBtns = document.querySelectorAll('.filter-btn');
const sections = document.querySelectorAll('.anime-section');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Show/hide sections with animation
        sections.forEach(section => {
            if (filter === 'all') {
                section.style.display = 'block';
                setTimeout(() => {
                    section.style.opacity = '1';
                    section.style.transform = 'translateY(0)';
                }, 10);
            } else {
                if (section.dataset.category === filter) {
                    section.style.display = 'block';
                    setTimeout(() => {
                        section.style.opacity = '1';
                        section.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    section.style.opacity = '0';
                    section.style.transform = 'translateY(-20px)';
                    setTimeout(() => {
                        section.style.display = 'none';
                    }, 300);
                }
            }
        });
    });
});

// Search functionality
const searchInput = document.getElementById('animeSearch');
if (searchInput) {
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const animeItems = document.querySelectorAll('.anime-item');
        let visibleCount = 0;
        
        animeItems.forEach(item => {
            const title = item.querySelector('h3').textContent.toLowerCase();
            if (title.includes(searchTerm)) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
                visibleCount++;
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
        
        // Show "no results" message if nothing found
        const existingMessage = document.querySelector('.no-results-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        if (visibleCount === 0 && searchTerm !== '') {
            const message = document.createElement('div');
            message.className = 'no-results-message';
            message.style.cssText = `
                text-align: center;
                padding: 3rem;
                font-size: 1.2rem;
                color: #aaa;
                grid-column: 1 / -1;
            `;
            message.textContent = `No anime found for "${searchTerm}"`;
            
            const firstSection = document.querySelector('.anime-section');
            if (firstSection) {
                const animeList = firstSection.querySelector('.anime-list');
                animeList.appendChild(message);
            }
        }
    });
}

// Anime card hover effects
const animeCards = document.querySelectorAll('.anime-card');
animeCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        const playOverlay = this.querySelector('.play-overlay');
        if (playOverlay) {
            playOverlay.style.opacity = '1';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const playOverlay = this.querySelector('.play-overlay');
        if (playOverlay) {
            playOverlay.style.opacity = '0';
        }
    });
});

// Add smooth scroll to sections when clicking "View All"
const viewAllBtns = document.querySelectorAll('.view-all');
viewAllBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const section = btn.closest('.anime-section');
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Initialize sections with animation
document.addEventListener('DOMContentLoaded', () => {
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.5s ease';
        
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    // Don't interfere if user is typing in search
    if (e.target === searchInput) return;
    
    const focusedCard = document.activeElement;
    
    if (e.key === 'Enter' && focusedCard.classList.contains('anime-card')) {
        focusedCard.click();
    }
});

// Make anime cards focusable for keyboard navigation
animeCards.forEach(card => {
    card.setAttribute('tabindex', '0');
    
    card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const link = card.closest('a') || card.querySelector('a');
            if (link) {
                link.click();
            }
        }
    });
});

// Add loading animation for anime items
const animeItems = document.querySelectorAll('.anime-item');
animeItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'all 0.5s ease';
    
    setTimeout(() => {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
    }, index * 50);
});

// Add ripple effect on card click
animeCards.forEach(card => {
    card.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(138, 43, 226, 0.3);
            left: ${x}px;
            top: ${y}px;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Search input focus effects
if (searchInput) {
    searchInput.addEventListener('focus', function() {
        this.parentElement.classList.add('active');
    });
    
    searchInput.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('active');
        }
    });
}

// Badge animation
const badges = document.querySelectorAll('.episode-badge');
badges.forEach(badge => {
    if (badge.classList.contains('hot')) {
        // Add pulsing effect to hot badges
        setInterval(() => {
            badge.style.transform = 'scale(1.1)';
            setTimeout(() => {
                badge.style.transform = 'scale(1)';
            }, 500);
        }, 2000);
    }
});

console.log('Anime.js loaded successfully! 🎬');