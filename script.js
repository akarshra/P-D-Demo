/* ==========================================================================
   P&D EVENTS - Interactive Logic & Premium FX
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. Cinematic Preloader & Entrance
    // ==========================================================================
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', () => {
        // Add a small delay for premium feels
        setTimeout(() => {
            preloader.style.opacity = '0';
            document.body.style.overflowY = 'auto';
            setTimeout(() => {
                preloader.style.display = 'none';
                
                // Initialize entrance reveals for hero elements
                document.querySelectorAll('.reveal-text, .reveal-text-delay, .reveal-text-delay-2').forEach(el => {
                    el.style.opacity = '1';
                });
            }, 800);
        }, 1200);
    });

    // Fallback if load event takes too long
    setTimeout(() => {
        if (preloader.style.display !== 'none') {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 800);
        }
    }, 4000);


    // ==========================================================================
    // 2. Custom Cursor Glow (Desktop Only)
    // ==========================================================================
    const cursorGlow = document.getElementById('cursor-glow');
    
    if (cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
            cursorGlow.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            cursorGlow.style.opacity = '0';
        });
    }


    // ==========================================================================
    // 3. Shrinking Header & Scroll Indicators
    // ==========================================================================
    const header = document.querySelector('.main-header');
    const scrollProgress = document.getElementById('scroll-progress');

    const updateScrollMetrics = () => {
        const scrollY = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = documentHeight > 0 ? scrollY / documentHeight : 0;

        // A. Header Shrink & Blur toggle
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // B. Scroll Progress Bar
        if (scrollProgress) {
            scrollProgress.style.width = `${scrollPercent * 100}%`;
        }

        // C. Active Nav State highlighting on scroll
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSectionId = '';
        sections.forEach(sec => {
            const secTop = sec.offsetTop - 150;
            const secHeight = sec.clientHeight;
            if (scrollY >= secTop && scrollY < secTop + secHeight) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    };

    window.addEventListener('scroll', updateScrollMetrics);
    updateScrollMetrics(); // Run once initially


    // ==========================================================================
    // 4. Mobile Drawer Navigation
    // ==========================================================================
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const drawerClose = document.querySelector('.drawer-close');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    const openDrawer = () => {
        drawer.classList.add('open');
        document.body.style.overflow = 'hidden'; // Lock page scroll
    };

    const closeDrawer = () => {
        drawer.classList.remove('open');
        document.body.style.overflow = ''; // Unlock page scroll
    };

    if (menuToggle) menuToggle.addEventListener('click', openDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    
    drawerLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeDrawer();
        });
    });


    // ==========================================================================
    // 5. Scroll-Triggered Animated Counters
    // ==========================================================================
    const counters = document.querySelectorAll('.counter-num');
    let countersAnimated = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const stepTime = Math.abs(Math.floor(duration / target));
            
            let count = 0;
            const timer = setInterval(() => {
                count += Math.ceil(target / 100);
                if (count >= target) {
                    counter.innerText = target;
                    clearInterval(timer);
                } else {
                    counter.innerText = count;
                }
            }, stepTime > 15 ? stepTime : 15);
        });
    };

    // Intersection Observer for counter triggers
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                animateCounters();
                countersAnimated = true;
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    const counterGrid = document.querySelector('.counter-grid');
    if (counterGrid) {
        counterObserver.observe(counterGrid);
    }


    // ==========================================================================
    // 6. Pinterest Masonry Grid Portfolio Filters
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active state from all
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                // Add fade out animation first, then toggle hidden class
                if (filterValue === 'all' || category === filterValue) {
                    item.classList.remove('hidden');
                    // Trigger reflow for animation
                    void item.offsetWidth;
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        if (item.style.opacity === '0') {
                            item.classList.add('hidden');
                        }
                    }, 400);
                }
            });
        });
    });


    // ==========================================================================
    // 7. Lightbox Gallery Slider
    // ==========================================================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCat = document.getElementById('lightbox-category');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxCloseBtn = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let currentGalleryIndex = 0;
    let visibleGalleryItems = [];

    const updateLightboxImage = () => {
        if (visibleGalleryItems.length === 0) return;
        const currentItem = visibleGalleryItems[currentGalleryIndex];
        const img = currentItem.querySelector('img');
        const category = currentItem.querySelector('.item-category').innerText;
        const title = currentItem.querySelector('.item-title').innerText;
        
        lightboxImg.src = img.src;
        lightboxCat.innerText = category;
        lightboxTitle.innerText = title;
    };

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Get all current visible gallery items (taking filters into account)
            visibleGalleryItems = Array.from(galleryItems).filter(i => !i.classList.contains('hidden'));
            currentGalleryIndex = visibleGalleryItems.indexOf(item);
            
            updateLightboxImage();
            lightbox.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    };

    if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
    
    // Close on clicking outside lightbox container contents
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    const prevImage = () => {
        if (visibleGalleryItems.length === 0) return;
        currentGalleryIndex = (currentGalleryIndex - 1 + visibleGalleryItems.length) % visibleGalleryItems.length;
        updateLightboxImage();
    };

    const nextImage = () => {
        if (visibleGalleryItems.length === 0) return;
        currentGalleryIndex = (currentGalleryIndex + 1) % visibleGalleryItems.length;
        updateLightboxImage();
    };

    if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);
    if (lightboxNext) lightboxNext.addEventListener('click', nextImage);

    // Keyboard support for Lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'ArrowRight') nextImage();
    });


    // ==========================================================================
    // 8. Event Process Timeline Animated Connector
    // ==========================================================================
    const timelineFill = document.getElementById('process-line-fill');
    const processSteps = document.querySelectorAll('.process-step');

    const updateTimelineProgress = () => {
        if (!timelineFill || processSteps.length === 0) return;

        const processSection = document.getElementById('process');
        if (!processSection) return;

        const rect = processSection.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        
        // Calculate relative position of section inside scroller viewport
        const totalHeight = rect.height - 200;
        const scrolledDistance = viewportHeight / 2 - rect.top;
        
        let percent = scrolledDistance / totalHeight;
        percent = Math.min(Math.max(percent, 0), 1);
        
        timelineFill.style.height = `${percent * 100}%`;

        // Highlight step numbers as they are reached by the connector line
        processSteps.forEach(step => {
            const stepRect = step.getBoundingClientRect();
            if (stepRect.top < viewportHeight / 2 + 50) {
                step.querySelector('.step-badge').style.backgroundColor = 'var(--color-gold)';
                step.querySelector('.step-badge').style.color = 'var(--color-white)';
            } else {
                step.querySelector('.step-badge').style.backgroundColor = 'var(--color-white)';
                step.querySelector('.step-badge').style.color = 'var(--color-gold)';
            }
        });
    };

    window.addEventListener('scroll', updateTimelineProgress);


    // ==========================================================================
    // 9. Testimonials Carousel
    // ==========================================================================
    const track = document.getElementById('testimonial-track');
    const dots = document.querySelectorAll('.dot-btn');
    const slides = Array.from(document.querySelectorAll('.testimonial-card'));
    let activeSlideIndex = 0;
    let carouselTimer;

    const updateCarousel = (index) => {
        activeSlideIndex = index;
        
        // Update track translation
        if (track) {
            track.style.transform = `translateX(-${index * 100}%)`;
        }

        // Update active class on slides for scaling/opacity styling
        slides.forEach((slide, idx) => {
            slide.classList.remove('active');
            if (idx === index) slide.classList.add('active');
        });

        // Update active class on dots
        dots.forEach((dot, idx) => {
            dot.classList.remove('active');
            if (idx === index) dot.classList.add('active');
        });
    };

    const startCarouselTimer = () => {
        clearInterval(carouselTimer);
        carouselTimer = setInterval(() => {
            const nextIdx = (activeSlideIndex + 1) % slides.length;
            updateCarousel(nextIdx);
        }, 6000); // Transition every 6 seconds
    };

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const slideIndex = parseInt(dot.getAttribute('data-slide'));
            updateCarousel(slideIndex);
            startCarouselTimer(); // Reset timer on click
        });
    });

    startCarouselTimer();


    // ==========================================================================
    // 10. FAQ Interactive Accordion (with smooth height calculations)
    // ==========================================================================
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const faqItem = btn.parentElement;
            const answer = faqItem.querySelector('.faq-answer');
            const isOpen = faqItem.classList.contains('open');

            // Close all other FAQs first (Accordion behavior)
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('open');
                item.querySelector('.faq-answer').style.maxHeight = '0';
            });

            if (!isOpen) {
                faqItem.classList.add('open');
                // Calculate scrollHeight dynamically to slide down smoothly
                answer.style.maxHeight = `${answer.scrollHeight}px`;
            }
        });
    });


    // ==========================================================================
    // 11. Canvas Particles Engine (Golden & Rose Gold Confetti)
    // ==========================================================================
    const ctaButtons = document.querySelectorAll('.cta-btn');
    
    // Create a shared canvas for our button confetti effects
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '99999';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    const colors = ['#D4AF37', '#B76E79', '#FAF8F5', '#f4efe9', '#e8c460'];

    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 5 + 3;
            this.speedX = Math.random() * 8 - 4;
            this.speedY = Math.random() * -10 - 2;
            this.gravity = 0.35;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 10 - 5;
            this.opacity = 1;
        }

        update() {
            this.x += this.speedX;
            this.speedY += this.gravity;
            this.y += this.speedY;
            this.rotation += this.rotationSpeed;
            this.opacity -= 0.015;
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.opacity;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }

    const spawnConfetti = (x, y) => {
        for (let i = 0; i < 40; i++) {
            particles.push(new Particle(x, y));
        }
    };

    const animateParticles = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles = particles.filter(p => p.opacity > 0);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        requestAnimationFrame(animateParticles);
    };
    
    animateParticles();

    // Trigger confetti on hover and click on CTA buttons
    ctaButtons.forEach(btn => {
        btn.addEventListener('mouseenter', (e) => {
            const rect = btn.getBoundingClientRect();
            // Spawn at center top of button
            spawnConfetti(rect.left + rect.width / 2, rect.top);
        });

        btn.addEventListener('click', (e) => {
            spawnConfetti(e.clientX, e.clientY);
        });
    });


    // ==========================================================================
    // 12. Consultation Form Validation & Dialog Portals
    // ==========================================================================
    const form = document.getElementById('booking-form');
    const successDialog = document.getElementById('success-dialog');
    const dialogCloseBtn = document.getElementById('dialog-close-btn');

    const showDialog = () => {
        successDialog.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    const closeDialog = () => {
        successDialog.classList.remove('open');
        document.body.style.overflow = '';
    };

    if (dialogCloseBtn) dialogCloseBtn.addEventListener('click', closeDialog);
    
    if (successDialog) {
        successDialog.addEventListener('click', (e) => {
            if (e.target === successDialog) closeDialog();
        });
    }

    // Input-specific validate helpers
    const setError = (inputEl, isError) => {
        const group = inputEl.closest('.form-group');
        if (group) {
            if (isError) {
                group.classList.add('invalid');
            } else {
                group.classList.remove('invalid');
            }
        }
    };

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('name');
            const phoneInput = document.getElementById('phone');
            const emailInput = document.getElementById('email');
            const eventSelect = document.getElementById('event-type');
            const budgetSelect = document.getElementById('budget');
            const messageInput = document.getElementById('message');
            
            let isFormValid = true;

            // Validate Name
            if (nameInput.value.trim() === '') {
                setError(nameInput, true);
                isFormValid = false;
            } else {
                setError(nameInput, false);
            }

            // Validate Phone (10 digits check)
            const phonePattern = /^[6-9]\d{9}$/;
            if (!phonePattern.test(phoneInput.value.trim())) {
                setError(phoneInput, true);
                isFormValid = false;
            } else {
                setError(phoneInput, false);
            }

            // Validate Email (if provided)
            if (emailInput.value.trim() !== '') {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(emailInput.value.trim())) {
                    setError(emailInput, true);
                    isFormValid = false;
                } else {
                    setError(emailInput, false);
                }
            } else {
                setError(emailInput, false);
            }

            // Validate Event Category select
            if (eventSelect.value === '') {
                setError(eventSelect, true);
                isFormValid = false;
            } else {
                setError(eventSelect, false);
            }

            // Validate Budget range select
            if (budgetSelect.value === '') {
                setError(budgetSelect, true);
                isFormValid = false;
            } else {
                setError(budgetSelect, false);
            }

            // Validate Message Textarea
            if (messageInput.value.trim() === '') {
                setError(messageInput, true);
                isFormValid = false;
            } else {
                setError(messageInput, false);
            }

            // Submitting flow
            if (isFormValid) {
                // Here we would make an API call to submit form data
                console.log('Consultation Form Submitted Successfully:', {
                    name: nameInput.value,
                    phone: phoneInput.value,
                    email: emailInput.value,
                    category: eventSelect.value,
                    budget: budgetSelect.value,
                    message: messageInput.value
                });

                // Clear input values
                form.reset();
                showDialog();
            }
        });

        // Real-time error removal on input focus/type
        form.querySelectorAll('input, select, textarea').forEach(input => {
            input.addEventListener('input', () => {
                setError(input, false);
            });
            input.addEventListener('change', () => {
                setError(input, false);
            });
        });
    }


    // ==========================================================================
    // 13. JS Fallbacks for Scroll-Driven Animations in older / unsupported browsers
    // ==========================================================================
    if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
        console.log('Scroll-Driven Animations not supported natively. Loading intersection fallbacks...');
        
        const animatedElements = document.querySelectorAll(
            '.fade-in-up, .about-text-col, .about-image-frame, .service-card, .why-card, .gallery-item, .process-step, .insta-post, .faq-item, .booking-cta-box'
        );

        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                    // Keep element visible after scroll port exit
                    scrollObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px' // Trigger slightly before element completely enters center viewport
        });

        animatedElements.forEach(el => {
            // Apply default initial styles since CSS animation is bypassed
            el.style.opacity = '0';
            if (el.classList.contains('booking-cta-box')) {
                el.style.transform = 'scale(0.95)';
            } else {
                el.style.transform = 'translateY(40px)';
            }
            el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
            
            scrollObserver.observe(el);
        });
    }

});
