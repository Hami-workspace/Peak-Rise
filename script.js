// script.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navbar = document.getElementById('navbar');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navbar.classList.toggle('active');
            // Toggle icon between bars and times (close)
            const icon = navToggle.querySelector('i');
            if (navbar.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // 2. Sticky Header
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Active Link Switching based on scroll position
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Add offset for header height
            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 4. Scroll Reveal Animations (Intersection Observer)
    const revealElements = document.querySelectorAll('[data-reveal]');

    // Using Intersection Observer for elements to slide in/fade in when visible
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before it comes into full view
    };

    const revealOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed if you don't want them to animate out on scroll up
                // observer.unobserve(entry.target); 
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 5. BMI Calculator Logic
    const bmiForm = document.getElementById('bmi-form');
    if (bmiForm) {
        bmiForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const weight = parseFloat(document.getElementById('weight').value);
            const heightCm = parseFloat(document.getElementById('height').value);
            const heightM = heightCm / 100;

            if (weight > 0 && heightM > 0) {
                const bmi = (weight / (heightM * heightM)).toFixed(1);

                let category = '';
                let message = '';
                let colorClass = '';

                if (bmi < 18.5) {
                    category = 'Underweight';
                    message = 'Time to build some mass with our Gain Muscle plan!';
                    colorClass = '#3498db'; /* Matches chart */
                } else if (bmi >= 18.5 && bmi <= 24.9) {
                    category = 'Normal weight';
                    message = 'Great job! Maintain your physique with balanced workouts.';
                    colorClass = '#2ecc71';
                } else if (bmi >= 25 && bmi <= 29.9) {
                    category = 'Overweight';
                    message = 'Our Lose Weight plan can help you reach your goals!';
                    colorClass = '#f1c40f';
                } else if (bmi >= 30 && bmi <= 34.9) {
                    category = 'Obesity Class I';
                    message = 'Start your weight loss journey today with our guided routines.';
                    colorClass = '#e67e22';
                } else {
                    category = 'Obesity Class II & III';
                    message = 'Start your weight loss journey today with our guided routines.';
                    colorClass = '#e74c3c';
                }

                const resultCard = document.getElementById('bmi-result-card');
                const scoreSpan = document.getElementById('bmi-score');
                const categoryStrong = document.getElementById('bmi-category');
                const messageP = document.getElementById('bmi-message');

                scoreSpan.textContent = bmi;
                categoryStrong.textContent = category;
                categoryStrong.style.color = colorClass;
                scoreSpan.style.color = colorClass; // Override gradient for specific color
                // Clear background clip if gradient was applied
                scoreSpan.style.background = 'none';
                scoreSpan.style.webkitBackgroundClip = 'initial';

                messageP.textContent = message;

                resultCard.style.display = 'block';

                // Highlight chart row
                const chartRows = document.querySelectorAll('.chart-row');
                chartRows.forEach(row => {
                    row.style.backgroundColor = 'transparent';
                    if (row.querySelector('span').textContent.includes(category) ||
                        (category.includes('Obesity') && row.querySelector('span').textContent.includes('Obesity'))) {
                        row.style.backgroundColor = 'rgba(255,255,255,0.05)';
                    }
                });
            }
        });
    }

    // 6. Pricing Accordion & Modal
    const freePlanBtn = document.getElementById('free-plan-btn');
    const freePlanContent = document.getElementById('free-plan-content');

    if (freePlanBtn && freePlanContent) {
        freePlanBtn.addEventListener('click', () => {
            freePlanBtn.classList.toggle('active');
            if (freePlanContent.style.maxHeight) {
                freePlanContent.style.maxHeight = null;
            } else {
                freePlanContent.style.maxHeight = freePlanContent.scrollHeight + "px";
            }
        });
    }

    const payBtns = document.querySelectorAll('.pay-btn');
    const modal = document.getElementById('payment-modal');
    const closeModal = document.getElementById('close-modal');
    const modalPlanName = document.getElementById('modal-plan-name');
    const modalPlanPrice = document.getElementById('modal-plan-price');
    const modalTotal = document.getElementById('modal-total');

    if (modal) {
        payBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const plan = btn.getAttribute('data-plan');
                const price = btn.getAttribute('data-price');

                modalPlanName.textContent = plan;
                modalPlanPrice.textContent = `$${price}.00/mo`;
                modalTotal.textContent = `$${price}.00`;

                modal.classList.add('active');
            });
        });

        closeModal.addEventListener('click', () => {
            modal.classList.remove('active');
        });

        // Close on outside click
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }
});
