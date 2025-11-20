const EMAILJS_SERVICE_ID = 'service_i5q2z1d';
const EMAILJS_TEMPLATE_ID = 'template_39b9e56';
const EMAILJS_PUBLIC_KEY = 'X1xR6fM8s23JhDeyG';

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

function initRevealAnimations() {
    document.querySelectorAll('[data-animate]').forEach((element) => {
        const delay = element.getAttribute('data-delay');
        if (delay) {
            element.style.transitionDelay = `${delay}ms`;
        }
        revealObserver.observe(element);
    });
}

function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    navToggle?.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', (!expanded).toString());
        navLinksContainer?.classList.toggle('open');
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.forEach((item) => item.classList.remove('active'));
            link.classList.add('active');
            navToggle?.setAttribute('aria-expanded', 'false');
            navLinksContainer?.classList.remove('open');
        });
    });

    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    navLinks.forEach((link) => {
                        if (link.getAttribute('href') === `#${entry.target.id}`) {
                            link.classList.add('active');
                        } else {
                            link.classList.remove('active');
                        }
                    });
                }
            });
        },
        { threshold: 0.45 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
        sectionObserver.observe(section);
    });
}

function initEmailForm() {
    const form = document.getElementById('contactForm');
    const statusEl = document.getElementById('formStatus');
    const submitButton = form?.querySelector('button[type="submit"]');
    
    if (!form || !statusEl) return;

    // Initialize EmailJS when it's loaded
    if (window.emailjs) {
        emailjs.init({ 
            publicKey: EMAILJS_PUBLIC_KEY,
            blockHeadless: true,
            limitRate: {
                id: 'contact-form',
                throttle: 10000
            }
        });
    } else {
        // Wait for EmailJS to load
        window.addEventListener('load', () => {
            if (window.emailjs) {
                emailjs.init({ 
                    publicKey: EMAILJS_PUBLIC_KEY,
                    blockHeadless: true,
                    limitRate: {
                        id: 'contact-form',
                        throttle: 10000
                    }
                });
            }
        });
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        // Check if EmailJS is available
        if (!window.emailjs) {
            statusEl.textContent = 'Email service unavailable. Please email me directly at dhakshinravishankar1@gmail.com';
            statusEl.style.color = '#ef4444';
            return;
        }

        // Check if credentials are configured
        if (EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' || 
            EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID' || 
            EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
            statusEl.textContent = 'Email service not configured. Please contact me directly at dhakshinravishankar1@gmail.com';
            statusEl.style.color = '#ef4444';
            return;
        }

        // Disable submit button and show loading state
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.style.opacity = '0.6';
            submitButton.style.cursor = 'not-allowed';
        }

        statusEl.textContent = 'Transmitting...';
        statusEl.style.color = '#22d3ee';

        try {
            const formData = new FormData(form);
            const params = {
                from_name: formData.get('from_name'),
                reply_to: formData.get('reply_to'),
                message: formData.get('message'),
                to_email: formData.get('to_email') || 'dhakshinravishankar1@gmail.com',
            };

            const response = await emailjs.send(
                EMAILJS_SERVICE_ID, 
                EMAILJS_TEMPLATE_ID, 
                params
            );

            if (response.status === 200) {
                statusEl.textContent = '✓ Message dispatched! Expect a reply shortly.';
                statusEl.style.color = '#10b981';
                form.reset();
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    if (submitButton) {
                        submitButton.disabled = false;
                        submitButton.style.opacity = '1';
                        submitButton.style.cursor = 'pointer';
                    }
                    statusEl.textContent = '';
                }, 3000);
            }
        } catch (error) {
            console.error('EmailJS Error:', error);
            statusEl.textContent = 'Transmission failed. Please try again or email me directly at dhakshinravishankar1@gmail.com';
            statusEl.style.color = '#ef4444';
            
            // Re-enable button on error
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.style.opacity = '1';
                submitButton.style.cursor = 'pointer';
            }
        }
    });
}

function setCurrentYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

function initParallax() {
    const targets = document.querySelectorAll('[data-parallax]');
    if (!targets.length) return;

    window.addEventListener('mousemove', (event) => {
        const { innerWidth, innerHeight } = window;
        const x = (event.clientX / innerWidth - 0.5) * 12;
        const y = (event.clientY / innerHeight - 0.5) * 12;

        targets.forEach((el) => {
            el.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initRevealAnimations();
    initEmailForm();
    initParallax();
    setCurrentYear();
});
