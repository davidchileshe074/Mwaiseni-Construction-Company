document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize AOS
    AOS.init({
        duration: 800,
        offset: 100,
        once: true
    });

    // 2. Preloader
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.visibility = 'hidden';
                }, 500);
            }, 1500); // Slightly longer for "wow" effect
        });
    }

    // 3. Sticky Header & Scroll Indicators
    const header = document.getElementById('header');
    const scrollBar = document.getElementById('scroll-bar');
    const scrollTopBtn = document.getElementById('scroll-top');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll Progress Bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (scrollBar) scrollBar.style.width = scrolled + "%";

        // Scroll to Top Button
        if (scrollTopBtn) {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('active');
            } else {
                scrollTopBtn.classList.remove('active');
            }
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 4. Before/After Slider
    const slider = document.querySelector('.before-after-slider');
    if (slider) {
        const handle = document.getElementById('slider-handle');
        const afterImg = document.getElementById('after-img');
        
        const moveSlider = (e) => {
            let xPos;
            if (e.type === 'touchmove') {
                xPos = e.touches[0].pageX - slider.getBoundingClientRect().left;
            } else {
                xPos = e.pageX - slider.getBoundingClientRect().left;
            }
            
            let containerWidth = slider.offsetWidth;
            if (xPos < 0) xPos = 0;
            if (xPos > containerWidth) xPos = containerWidth;
            
            let percentage = (xPos / containerWidth) * 100;
            
            handle.style.left = percentage + '%';
            afterImg.style.width = percentage + '%';
        };

        slider.addEventListener('mousemove', moveSlider);
        slider.addEventListener('touchmove', moveSlider);
    }

    // 5. Quote Calculator
    const serviceType = document.getElementById('service-type');
    const areaSize = document.getElementById('area-size');
    const totalPriceDisplay = document.getElementById('total-price');

    const calculateQuote = () => {
        const rate = parseFloat(serviceType.value);
        const size = parseFloat(areaSize.value) || 0;
        let total = rate * size;
        
        // Format to currency
        totalPriceDisplay.textContent = total.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    if (serviceType && areaSize) {
        serviceType.addEventListener('change', calculateQuote);
        areaSize.addEventListener('input', calculateQuote);
        calculateQuote(); // Initial calculation
    }

    // 6. Stats Counter
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const runCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target') || parseInt(counter.innerText);
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target;
                }
            };
            
            // Set data-target first if not set
            if (!counter.getAttribute('data-target')) {
                counter.setAttribute('data-target', counter.innerText);
                counter.innerText = '0';
            }
            updateCount();
        });
    };

    // Trigger counters when in view
    const observerOptions = {
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                runCounters();
                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.project-stats');
    if (statsSection) {
        counterObserver.observe(statsSection);
    }

    // 7. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navOverlay = document.getElementById('nav-overlay');

    const toggleMenu = () => {
        navLinks.classList.toggle('active');
        if (navOverlay) navOverlay.classList.toggle('active');
        
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            document.body.style.overflow = 'hidden';
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            document.body.style.overflow = 'auto';
        }
    };

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMenu);
    }

    if (navOverlay) {
        navOverlay.addEventListener('click', toggleMenu);
    }

    // Close menu when link is clicked
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // 8. Gallery Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filter = btn.getAttribute('data-filter');
                
                galleryItems.forEach(item => {
                    if (filter === 'all' || item.classList.contains(filter)) {
                        item.style.display = 'block';
                        setTimeout(() => { item.style.opacity = '1'; }, 10);
                    } else {
                        item.style.opacity = '0';
                        setTimeout(() => { item.style.display = 'none'; }, 400);
                    }
                });
            });
        });
    }

    // 9. Custom Cursor
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    if (cursorDot && cursorOutline) {
        window.addEventListener("mousemove", (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Hover states
        const hoverTargets = document.querySelectorAll('a, button, .service-card, .gallery-item, .t-dot');
        hoverTargets.forEach(target => {
            target.addEventListener('mouseenter', () => {
                cursorDot.classList.add('hover');
                cursorOutline.classList.add('hover');
            });
            target.addEventListener('mouseleave', () => {
                cursorDot.classList.remove('hover');
                cursorOutline.classList.remove('hover');
            });
        });
    }

    // 10. Testimonial Carousel
    const tTrack = document.getElementById('t-track');
    const tDots = document.querySelectorAll('.t-dot');
    let currentSlide = 0;

    if (tTrack && tDots.length > 0) {
        const updateCarousel = (index) => {
            tTrack.style.transform = `translateX(-${index * 100}%)`;
            tDots.forEach(dot => dot.classList.remove('active'));
            tDots[index].classList.add('active');
            currentSlide = index;
        };

        tDots.forEach((dot, index) => {
            dot.addEventListener('click', () => updateCarousel(index));
        });

        // Auto slide
        setInterval(() => {
            currentSlide = (currentSlide + 1) % tDots.length;
            updateCarousel(currentSlide);
        }, 5000);
    }

    // 11. Lightbox Functions
    window.openLightbox = (src) => {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        if (lightbox && lightboxImg) {
            lightboxImg.src = src;
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeLightbox = () => {
        const lightbox = document.getElementById('lightbox');
        if (lightbox) {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };
});
