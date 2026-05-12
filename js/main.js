// BearCasual - Interactive JavaScript
document.addEventListener('DOMContentLoaded', function() {
  initNavigation();
  initScrollAnimations();
  initFormValidation();
  initCopyright();
  initDarkMode();
  initAnimations();
  initLazyLoading();
});

// Navigation Active Link Management
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-links a');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const href = link.getAttribute('href').split('/').pop() || 'index.html';
    if (href === currentPage) {
      link.classList.add('active');
    }
    
    link.addEventListener('click', function() {
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

// Scroll Animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = `fadeInUp 0.6s ease forwards`;
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.service-card, .team-member, .feature, .news-card').forEach(el => {
    observer.observe(el);
  });
}

// Form Validation
function initFormValidation() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const inputs = form.querySelectorAll('input, textarea');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    let isValid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = '#ff006e';
      } else {
        input.style.borderColor = '#2a3f5f';
      }
    });

    if (isValid) {
      // Email validation for email input
      const emailInput = form.querySelector('input[type="email"]');
      if (emailInput && !isValidEmail(emailInput.value)) {
        emailInput.style.borderColor = '#ff006e';
        showNotification('Please enter a valid email address', 'error');
        return;
      }

      showNotification('Message sent successfully!', 'success');
      form.reset();
      inputs.forEach(input => {
        input.style.borderColor = '#2a3f5f';
      });
    } else {
      showNotification('Please fill all fields', 'error');
    }
  });

  inputs.forEach(input => {
    input.addEventListener('focus', function() {
      if (this.value.trim()) {
        this.style.borderColor = '#00ff88';
      }
    });

    input.addEventListener('blur', function() {
      if (this.value.trim()) {
        this.style.borderColor = '#00d9ff';
      } else {
        this.style.borderColor = '#2a3f5f';
      }
    });
  });
}

// Email Validation
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Notification System
function showNotification(message, type) {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    padding: 1rem 1.5rem;
    background: ${type === 'success' ? '#00ff88' : '#ff006e'};
    color: #000;
    border-radius: 8px;
    font-weight: 700;
    z-index: 2000;
    animation: slideIn 0.3s ease;
    box-shadow: 0 0 20px ${type === 'success' ? 'rgba(0, 255, 136, 0.5)' : 'rgba(255, 0, 110, 0.5)'};
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Copyright Year Update
function initCopyright() {
  const currentYear = new Date().getFullYear();
  const copyrightElements = document.querySelectorAll('.copyright-year');
  copyrightElements.forEach(el => {
    el.textContent = currentYear;
  });
}

// Dark Mode (always on, but can be toggled if needed)
function initDarkMode() {
  const darkModeToggle = document.querySelector('[data-dark-mode-toggle]');
  if (darkModeToggle) {
    darkModeToggle.addEventListener('click', function() {
      document.body.classList.toggle('dark-mode');
      localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
    });
  }
}

// Animation Utilities
function initAnimations() {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Add glow animation to CTA buttons on hover
  document.querySelectorAll('.cta-btn, .btn-primary').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
      this.classList.add('glow');
    });
    btn.addEventListener('mouseleave', function() {
      this.classList.remove('glow');
    });
  });
}

// Lazy Loading Images
function initLazyLoading() {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }
}

// Mobile Menu Toggle
function toggleMobileMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
}

// Scroll to Top Button
function initScrollToTop() {
  const scrollBtn = document.querySelector('.scroll-to-top');
  if (!scrollBtn) return;

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      scrollBtn.style.display = 'block';
    } else {
      scrollBtn.style.display = 'none';
    }
  });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Parallax effect for hero section
function initParallax() {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax');
    
    parallaxElements.forEach(el => {
      el.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
  });
}

// Counter Animation
function animateCounter(element, target, duration = 2000) {
  let count = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    count += increment;
    if (count >= target) {
      count = target;
      clearInterval(timer);
    }
    element.textContent = Math.floor(count).toLocaleString();
  }, 16);
}

// Add more animations on page load
window.addEventListener('load', () => {
  initScrollToTop();
  initParallax();
  
  // Animate counters if they exist
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        const target = parseInt(entry.target.textContent);
        animateCounter(entry.target, target);
        entry.target.dataset.animated = 'true';
        counterObserver.unobserve(entry.target);
      }
    });
  });

  counters.forEach(counter => counterObserver.observe(counter));
});

// Custom cursor effect (optional, can be enabled)
function initCustomCursor() {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border: 2px solid #00ff88;
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    box-shadow: 0 0 10px rgba(0, 255, 136, 0.5);
  `;
  document.body.appendChild(cursor);

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = (e.clientX - 10) + 'px';
    cursor.style.top = (e.clientY - 10) + 'px';
  });
}

// Call custom cursor (commented out by default)
// initCustomCursor();

// Export functions for potential external use
window.BearCasual = {
  showNotification,
  toggleMobileMenu,
  animateCounter,
  isValidEmail
};
