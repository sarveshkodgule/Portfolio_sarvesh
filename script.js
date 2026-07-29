document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     THEME PANEL CONTROLLER
     ========================================== */
  const themePanel = document.getElementById('theme-panel');
  const themeTogglePanelBtn = document.getElementById('theme-toggle-panel-btn');
  const themeOptBtns = document.querySelectorAll('.theme-opt-btn');

  // Toggle Theme Panel
  themeTogglePanelBtn.addEventListener('click', () => {
    themePanel.classList.toggle('open');
  });

  // Switch Theme Function
  function switchTheme(themeName) {
    // Remove all previous theme classes
    document.body.className = '';
    
    // Add new theme class
    const themeClass = `theme-${themeName}`;
    document.body.classList.add(themeClass);

    // Save choice to localStorage
    localStorage.setItem('user-portfolio-theme', themeName);

    // Update active button state in customizer
    themeOptBtns.forEach(btn => {
      if (btn.getAttribute('data-theme') === themeName) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  // Load Saved Theme or Default
  const savedTheme = localStorage.getItem('user-portfolio-theme') || 'crisp-navy';
  switchTheme(savedTheme);

  // Attach Event Listeners to Buttons
  themeOptBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.getAttribute('data-theme');
      switchTheme(theme);
    });
  });

  // Close panel when clicking outside of it
  document.addEventListener('click', (e) => {
    if (!themePanel.contains(e.target) && themePanel.classList.contains('open')) {
      themePanel.classList.remove('open');
    }
  });


  /* ==========================================
     CUSTOM SPOTLIGHT CURSOR
     ========================================== */
  const cursorGlow = document.getElementById('cursor-glow');
  
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.setProperty('--x', `${e.clientX}px`);
    cursorGlow.style.setProperty('--y', `${e.clientY}px`);
  });


  /* ==========================================
     HEADER SCROLL & MOB MENU
     ========================================== */
  const header = document.getElementById('header');
  const navToggleBtn = document.getElementById('nav-toggle-btn');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  navToggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close mobile menu when nav item clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });


  /* ==========================================
     HERO TYPING ROTATION ANIMATION
     ========================================== */
  const typingSpan = document.getElementById('typing-text');
  const words = ['dynamic web apps', 'robust backends', 'seamless UX design', 'scalable solutions'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      // Deleting characters
      typingSpan.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      // Typing characters
      typingSpan.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    // Logic transition checkpoints
    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at complete word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500; // brief pause before next word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();


  /* ==========================================
     INTERSECTION OBSERVER (SCROLL REVEAL)
     ========================================== */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once shown
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  /* ==========================================
     PROJECTS PORTFOLIO FILTER
     ========================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active button style
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterVal === 'all' || category === filterVal) {
          // Show card with scaling animation
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          // Hide card smoothly
          card.style.opacity = '0';
          card.style.transform = 'scale(0.8)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });


  /* ==========================================
     BACK TO TOP BUTTON
     ========================================== */
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });


  /* ==========================================
     CONTACT FORM HANDLING & SIMULATED SEND
     ========================================== */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Reset status
    formStatus.className = 'form-status';
    formStatus.style.display = 'none';

    // Retrieve input values
    const nameVal = document.getElementById('name').value.trim();
    const emailVal = document.getElementById('email').value.trim();
    const subjectVal = document.getElementById('subject').value.trim();
    const messageVal = document.getElementById('message').value.trim();

    // Light Validation
    if (!nameVal || !emailVal || !subjectVal || !messageVal) {
      showStatus('All fields are required. Please fill in the details.', 'error');
      return;
    }

    if (!isValidEmail(emailVal)) {
      showStatus('Please enter a valid email address.', 'error');
      return;
    }

    // Submit button loading animation
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending Message...';
    submitBtn.disabled = true;

    // Simulate Server Request (2 seconds)
    setTimeout(() => {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      showStatus(`Thank you, ${nameVal}! Your message has been sent successfully.`, 'success');
      contactForm.reset();
    }, 1800);
  });

  function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  function showStatus(message, type) {
    formStatus.textContent = message;
    formStatus.className = `form-status ${type}`;
    formStatus.style.display = 'block';
  }


  /* ==========================================
     DYNAMIC FOOTER CURRENT YEAR
     ========================================== */
  const currentYearSpan = document.getElementById('current-year');
  currentYearSpan.textContent = new Date().getFullYear();

});
