/* ===== AI SOLUTIONS AGENCY — SCRIPT ===== */

(function () {
    'use strict';

    // ======================================================
    // CONTACT CONFIG
    // Update these values with your own details/backend email.
    // ======================================================
    const CONTACT_CONFIG = {
        email: 'KDMGAMINGYT777@GMAIL.COM',
        phone: '9618667957',
        addressLines: ['SRM UNIVERSITY', 'GUNTUR DISTRICT, ANDHRA PRADESH', 'INDIA'],
        formSubject: 'New message from ROBO LABS website',
    };

    function applyContactConfig() {
        const emailLink = document.getElementById('contactEmailLink');
        const phoneEl = document.getElementById('contactPhone');
        const addressEl = document.getElementById('contactAddress');
        const subjectEl = document.getElementById('contactSubject');
        const contactFormEl = document.getElementById('contactForm');

        if (emailLink) {
            emailLink.href = `mailto:${CONTACT_CONFIG.email}`;
            emailLink.textContent = CONTACT_CONFIG.email;
        }

        if (phoneEl) {
            phoneEl.textContent = CONTACT_CONFIG.phone;
        }

        if (addressEl) {
            addressEl.innerHTML = CONTACT_CONFIG.addressLines.join('<br>');
        }

        if (subjectEl) {
            subjectEl.value = CONTACT_CONFIG.formSubject;
        }

        if (contactFormEl) {
            contactFormEl.action = `https://formsubmit.co/${CONTACT_CONFIG.email}`;
        }
    }

    applyContactConfig();

    // ======================================================
    // TESTIMONIALS DATA
    // ======================================================
    const testimonials = [
        { testimonial: "My favorite solution in the market. We work 5x faster with ROBO LABS.", by: "Alex, CEO at TechCorp", img: "https://i.pravatar.cc/150?img=1" },
        { testimonial: "I'm confident my data is safe with ROBO LABS. I can't say that about other providers.", by: "Dan, CTO at SecureNet", img: "https://i.pravatar.cc/150?img=2" },
        { testimonial: "We were lost before we found ROBO LABS. Can't thank you guys enough!", by: "Stephanie, COO at InnovateCo", img: "https://i.pravatar.cc/150?img=3" },
        { testimonial: "ROBO LABS makes planning for the future seamless. Can't recommend them enough!", by: "Marie, CFO at FuturePlanning", img: "https://i.pravatar.cc/150?img=4" },
        { testimonial: "If I could give 11 stars, I'd give 12.", by: "Andre, Head of Design at CreativeSolutions", img: "https://i.pravatar.cc/150?img=5" },
        { testimonial: "SO HAPPY WE FOUND YOU! I'd bet you've saved me 100 hours so far.", by: "Jeremy, Product Manager at TimeWise", img: "https://i.pravatar.cc/150?img=6" },
        { testimonial: "Took some convincing, but now that we're on ROBO LABS, we're never going back.", by: "Pam, Marketing Director at BrandBuilders", img: "https://i.pravatar.cc/150?img=7" },
        { testimonial: "I would be lost without the in-depth analytics. The ROI is EASILY 100X for us.", by: "Daniel, Data Scientist at AnalyticsPro", img: "https://i.pravatar.cc/150?img=8" },
        { testimonial: "It's just the best. Period.", by: "Fernando, UX Designer at UserFirst", img: "https://i.pravatar.cc/150?img=9" },
        { testimonial: "I switched 5 years ago and never looked back.", by: "Andy, DevOps Engineer at CloudMasters", img: "https://i.pravatar.cc/150?img=10" },
        { testimonial: "I've been searching for a solution like this for YEARS. So glad I finally found one!", by: "Pete, Sales Director at RevenueRockets", img: "https://i.pravatar.cc/150?img=11" },
        { testimonial: "So simple and intuitive, we got the team up to speed in 10 minutes.", by: "Marina, HR Manager at TalentForge", img: "https://i.pravatar.cc/150?img=12" },
        { testimonial: "Customer support is unparalleled. They're always there when we need them.", by: "Olivia, Success Manager at ClientCare", img: "https://i.pravatar.cc/150?img=13" },
        { testimonial: "The efficiency gains since implementing are off the charts!", by: "Raj, Ops Manager at StreamlineSolutions", img: "https://i.pravatar.cc/150?img=14" },
        { testimonial: "ROBO LABS has revolutionized how we handle our workflow. Game-changer!", by: "Lila, Workflow Specialist at ProcessPro", img: "https://i.pravatar.cc/150?img=15" },
    ];

    // ======================================================
    // TESTIMONIALS AUTO-SLIDE (LEFT -> CENTER POP -> RIGHT)
    // ======================================================
    const carousel = document.getElementById('testimonialsCarousel');
    let centerIndex = 0;
    let autoplayTimer = null;
    let isAnimating = false;
    const cycleMs = 2400;
    const POS = {
        left: { x: -280, y: 6, scale: 0.88, rotate: -5, opacity: 0.5, zIndex: 5 },
        center: { x: 0, y: -12, scale: 1, rotate: 0, opacity: 1, zIndex: 10 },
        right: { x: 280, y: 6, scale: 0.88, rotate: 5, opacity: 0.5, zIndex: 5 },
    };

    function getIndex(offset) {
        const total = testimonials.length;
        return ((centerIndex + offset) % total + total) % total;
    }

    function createCard(index, isActive) {
        const t = testimonials[index];
        const card = document.createElement('div');
        card.className = `testimonial-card${isActive ? ' active' : ''}`;
        card.innerHTML = `
            <span class="card-corner-line"></span>
            <img class="card-avatar" src="${t.img}" alt="${t.by.split(',')[0]}" loading="lazy">
            <h3 class="card-quote">"${t.testimonial}"</h3>
            <p class="card-author">- ${t.by}</p>
        `;
        return card;
    }

    function placeCard(card, pos) {
        gsap.set(card, {
            x: pos.x,
            y: pos.y,
            scale: pos.scale,
            rotate: pos.rotate,
            opacity: pos.opacity,
            zIndex: pos.zIndex,
            transform: 'translate(-50%, -50%)',
        });
    }

    function renderCards() {
        if (!carousel) return;
        carousel.innerHTML = '';

        const leftCard = createCard(getIndex(-1), false);
        const centerCard = createCard(getIndex(0), true);
        const rightCard = createCard(getIndex(1), false);

        carousel.appendChild(leftCard);
        carousel.appendChild(centerCard);
        carousel.appendChild(rightCard);

        placeCard(leftCard, POS.left);
        placeCard(centerCard, POS.center);
        placeCard(rightCard, POS.right);
    }

    function animateToNextCard() {
        if (!carousel || isAnimating) return;

        const cards = carousel.querySelectorAll('.testimonial-card');
        if (cards.length < 3) {
            renderCards();
            return;
        }

        const leftCard = cards[0];
        const centerCard = cards[1];
        const rightCard = cards[2];

        isAnimating = true;
        centerCard.classList.add('active');

        const incomingCard = createCard(getIndex(-2), false);
        carousel.appendChild(incomingCard);
        placeCard(incomingCard, {
            x: -460,
            y: 8,
            scale: 0.8,
            rotate: -8,
            opacity: 0,
            zIndex: 4,
        });

        const tlCards = gsap.timeline({
            onComplete: () => {
                centerIndex = getIndex(-1);
                renderCards();
                isAnimating = false;
            }
        });

        // Wheel-like rotational pulse for forward motion.
        tlCards.to(carousel, {
            rotate: -1.8,
            duration: 0.18,
            ease: 'power2.out',
            yoyo: true,
            repeat: 1,
        }, 0);

        tlCards.to(centerCard, {
            scale: 1.12,
            duration: 0.2,
            ease: 'power3.out',
            yoyo: true,
            repeat: 1,
        });

        tlCards.to(incomingCard, {
            x: POS.left.x,
            y: POS.left.y,
            scale: POS.left.scale,
            rotate: POS.left.rotate,
            opacity: POS.left.opacity,
            zIndex: POS.left.zIndex,
            duration: 0.5,
            ease: 'power3.out',
        }, '-=0.1');

        tlCards.to(leftCard, {
            x: POS.center.x,
            y: POS.center.y,
            scale: POS.center.scale,
            rotate: POS.center.rotate,
            opacity: POS.center.opacity,
            zIndex: POS.center.zIndex,
            duration: 0.5,
            ease: 'power3.out',
            onStart: () => {
                leftCard.classList.add('active');
            },
            onComplete: () => {
                centerCard.classList.remove('active');
                leftCard.classList.add('active');
            }
        }, '<');

        tlCards.to(centerCard, {
            x: POS.right.x,
            y: POS.right.y,
            scale: POS.right.scale,
            rotate: POS.right.rotate,
            opacity: POS.right.opacity,
            zIndex: POS.right.zIndex,
            duration: 0.5,
            ease: 'power3.out',
            onComplete: () => {
                centerCard.classList.remove('active');
            }
        }, '<');

        tlCards.to(rightCard, {
            x: 460,
            y: 8,
            scale: 0.8,
            rotate: 8,
            opacity: 0,
            zIndex: 1,
            duration: 0.5,
            ease: 'power3.in',
        }, '<');
    }

    function animateToPrevCard() {
        if (!carousel || isAnimating) return;

        const cards = carousel.querySelectorAll('.testimonial-card');
        if (cards.length < 3) {
            renderCards();
            return;
        }

        const leftCard = cards[0];
        const centerCard = cards[1];
        const rightCard = cards[2];

        isAnimating = true;
        centerCard.classList.add('active');

        const incomingCard = createCard(getIndex(2), false);
        carousel.appendChild(incomingCard);
        placeCard(incomingCard, {
            x: 460,
            y: 8,
            scale: 0.8,
            rotate: 8,
            opacity: 0,
            zIndex: 4,
        });

        const tlCards = gsap.timeline({
            onComplete: () => {
                centerIndex = getIndex(1);
                renderCards();
                isAnimating = false;
            }
        });

        // Wheel-like rotational pulse for backward motion.
        tlCards.to(carousel, {
            rotate: 1.8,
            duration: 0.18,
            ease: 'power2.out',
            yoyo: true,
            repeat: 1,
        }, 0);

        tlCards.to(centerCard, {
            scale: 1.12,
            duration: 0.2,
            ease: 'power3.out',
            yoyo: true,
            repeat: 1,
        });

        tlCards.to(incomingCard, {
            x: POS.right.x,
            y: POS.right.y,
            scale: POS.right.scale,
            rotate: POS.right.rotate,
            opacity: POS.right.opacity,
            zIndex: POS.right.zIndex,
            duration: 0.5,
            ease: 'power3.out',
        }, '-=0.1');

        tlCards.to(rightCard, {
            x: POS.center.x,
            y: POS.center.y,
            scale: POS.center.scale,
            rotate: POS.center.rotate,
            opacity: POS.center.opacity,
            zIndex: POS.center.zIndex,
            duration: 0.5,
            ease: 'power3.out',
            onStart: () => {
                rightCard.classList.add('active');
            },
            onComplete: () => {
                centerCard.classList.remove('active');
                rightCard.classList.add('active');
            }
        }, '<');

        tlCards.to(centerCard, {
            x: POS.left.x,
            y: POS.left.y,
            scale: POS.left.scale,
            rotate: POS.left.rotate,
            opacity: POS.left.opacity,
            zIndex: POS.left.zIndex,
            duration: 0.5,
            ease: 'power3.out',
            onComplete: () => {
                centerCard.classList.remove('active');
            }
        }, '<');

        tlCards.to(leftCard, {
            x: -460,
            y: 8,
            scale: 0.8,
            rotate: -8,
            opacity: 0,
            zIndex: 1,
            duration: 0.5,
            ease: 'power3.in',
        }, '<');
    }

    function animateByDirection(direction) {
        if (direction > 0) {
            animateToPrevCard();
            return;
        }
        animateToNextCard();
    }

    function startAutoplay() {
        if (autoplayTimer) clearInterval(autoplayTimer);
        autoplayTimer = setInterval(animateToNextCard, cycleMs);
    }

    function stopAutoplay() {
        if (!autoplayTimer) return;
        clearInterval(autoplayTimer);
        autoplayTimer = null;
    }

    renderCards();
    startAutoplay();

    if (carousel) {
        carousel.addEventListener('mouseenter', stopAutoplay);
        carousel.addEventListener('mouseleave', startAutoplay);

        let lastGestureAt = 0;
        const gestureCooldownMs = 420;

        function handleGesture(direction) {
            const now = Date.now();
            if (isAnimating || now - lastGestureAt < gestureCooldownMs) return;
            lastGestureAt = now;
            stopAutoplay();
            animateByDirection(direction);
            setTimeout(startAutoplay, 2800);
        }

        carousel.addEventListener('wheel', (e) => {
            const axis = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
            if (Math.abs(axis) < 18) return;

            e.preventDefault();
            handleGesture(axis > 0 ? 1 : -1);
        }, { passive: false });

        let touchStartX = 0;
        let touchStartY = 0;

        carousel.addEventListener('touchstart', (e) => {
            const t = e.touches[0];
            touchStartX = t.clientX;
            touchStartY = t.clientY;
        }, { passive: true });

        carousel.addEventListener('touchend', (e) => {
            const t = e.changedTouches[0];
            const dx = t.clientX - touchStartX;
            const dy = t.clientY - touchStartY;

            if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
            handleGesture(dx < 0 ? 1 : -1);
        }, { passive: true });
    }

    // ======================================================
    // GSAP ANIMATIONS
    // ======================================================
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to('.navbar', { opacity: 1, y: 0, duration: 1 }, 0.2);
    tl.to('.hero-robot', { opacity: 1, duration: 1.8 }, 0.4);
    tl.to('.hero-line-the', { opacity: 1, y: 0, duration: 0.8 }, 0.6);
    tl.to('.hero-line-ai', { opacity: 1, y: 0, duration: 0.8 }, 0.75);
    tl.to('.hero-line-solutions', { opacity: 1, y: 0, duration: 0.8 }, 0.9);
    tl.to('.hero-line-agency', { opacity: 1, y: 0, duration: 0.8 }, 1.05);
    tl.to('.hero-info', { opacity: 1, y: 0, duration: 1 }, 1.2);

    // Testimonials section — scroll reveal
    gsap.to('.testimonials-header', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '#testimonials',
            start: 'top 80%',
        }
    });

    gsap.to('.testimonials-carousel', {
        opacity: 1,
        duration: 1,
        delay: 0.2,
        scrollTrigger: {
            trigger: '#testimonials',
            start: 'top 70%',
        }
    });

    // Contact section — scroll reveal
    gsap.to('.contact-inner', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '#contact',
            start: 'top 80%',
        }
    });

    // ======================================================
    // FORM SUBMIT — AJAX to FormSubmit.co
    // ======================================================
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');

    if (contactForm && submitBtn) {
        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Sending...</span>`;

            try {
                const formData = new FormData(contactForm);

                const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_CONFIG.email)}`, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (res.ok) {
                    submitBtn.innerHTML = `
                        <span>Sent!</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                            <path d="M20 6L9 17l-5-5" />
                        </svg>
                    `;
                    submitBtn.classList.add('sent');
                    contactForm.reset();

                    // Reset button after 3s
                    setTimeout(() => {
                        submitBtn.classList.remove('sent');
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = `
                            <span>Send Message</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                            </svg>
                        `;
                    }, 3000);
                } else {
                    throw new Error('Failed');
                }
            } catch (err) {
                submitBtn.innerHTML = `<span>Error — try again</span>`;
                submitBtn.disabled = false;
                setTimeout(() => {
                    submitBtn.innerHTML = `
                        <span>Send Message</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                        </svg>
                    `;
                }, 2000);
            }
        });
    }

})();
