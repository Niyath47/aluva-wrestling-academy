document.addEventListener('DOMContentLoaded', () => {

    // ── Smooth scrolling for anchor links ──────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const offsetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        });
    });

    // ── Sticky navbar background on scroll ────────────────────────
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (!navbar) return;
        if (window.scrollY > 60) {
            navbar.style.backgroundColor = 'rgba(11, 18, 37, 0.98)';
            navbar.style.boxShadow = '0 4px 16px rgba(0,0,0,0.35)';
        } else {
            navbar.style.backgroundColor = 'rgba(11, 18, 37, 0.7)';
            navbar.style.boxShadow = 'none';
        }
    });

    // ── GA4 conversion tracking ──────────────────────────────────
    const trackClick = (selector, eventName, label) => {
        document.querySelectorAll(selector).forEach(link => {
            link.addEventListener('click', () => {
                if (typeof gtag === 'function') {
                    gtag('event', eventName, {
                        event_category: 'Enquiry',
                        event_label: label,
                        link_url: link.href
                    });
                }
            });
        });
    };
    trackClick('a[href^="https://wa.me"]', 'whatsapp_click', 'WhatsApp enquiry');
    trackClick('a[href^="tel:"]', 'phone_click', 'Phone call');

    // ── FAQ Accordion ─────────────────────────────────────────────
    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const item = button.closest('.faq-item');
            const isOpen = item.classList.contains('open');

            // Close all open items first
            document.querySelectorAll('.faq-item.open').forEach(openItem => {
                openItem.classList.remove('open');
                openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });

            // If it was closed, open it now
            if (!isOpen) {
                item.classList.add('open');
                button.setAttribute('aria-expanded', 'true');
            }
        });
    });

});
