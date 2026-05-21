document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Booking Modal Logic
    const modal = document.getElementById('bookingModal');
    const closeBtn = document.querySelector('.modal-close');
    const selectTourBtns = document.querySelectorAll('.select-tour-btn');
    const tourInput = document.getElementById('selectedTour');

    // Open Modal and pre-fill tour name
    selectTourBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const tourName = btn.getAttribute('data-tour');
            if (tourInput && tourName) {
                tourInput.value = tourName;
            }
            if (modal) {
                modal.classList.add('active');
            }
        });
    });

    // Close Modal
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            if (modal) {
                modal.classList.remove('active');
            }
        });
    }

    // Close modal when clicking outside content
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }

    // FormSubmit Native Configuration (Works locally and live)
    const bookingForm = document.getElementById('bookingForm');

    if (bookingForm) {
        // Set form attributes dynamically so it submits natively
        bookingForm.action = "https://formsubmit.co/nilukaperera94@gmail.com";
        bookingForm.method = "POST";

        bookingForm.addEventListener('submit', () => {
            const btn = bookingForm.querySelector('button[type="submit"]');
            btn.innerHTML = 'Redirecting...';
            // The browser will now navigate to FormSubmit's success page
            // which handles sending the email and verifying the address.
        });
    }
});
