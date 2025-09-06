// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize space background
    initSpaceBackground();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize glitch text effect
    initGlitchText();
    
    // Initialize floating elements
    initFloatingElements();
    
    // Initialize form submission
    initContactForm();
});

// Space Background Animation
function initSpaceBackground() {
    const canvas = document.getElementById('space-background');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);
    
    // Star properties
    const stars = [];
    const starCount = Math.floor(window.innerWidth * window.innerHeight / 1000);
    const starColors = ['#ffffff', '#ffe9c4', '#d4fbff', '#ffcfd4', '#e9d1ff'];
    
    // Nebula properties
    const nebulae = [];
    const nebulaCount = 3;
    const nebulaColors = [
        ['rgba(138, 43, 226, 0.2)', 'rgba(0, 191, 255, 0.2)'],
        ['rgba(255, 20, 147, 0.2)', 'rgba(138, 43, 226, 0.2)'],
        ['rgba(0, 191, 255, 0.2)', 'rgba(255, 20, 147, 0.2)']
    ];
    
    // Initialize stars
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            color: starColors[Math.floor(Math.random() * starColors.length)],
            speed: Math.random() * 0.05,
            alpha: Math.random(),
            alphaChange: Math.random() * 0.01
        });
    }
    
    // Initialize nebulae
    for (let i = 0; i < nebulaCount; i++) {
        nebulae.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 300 + 200,
            colors: nebulaColors[i % nebulaColors.length],
            speed: Math.random() * 0.1 - 0.05,
            angle: Math.random() * Math.PI * 2
        });
    }
    
    // Animation function
    function animate() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw nebulae
        for (let nebula of nebulae) {
            // Update nebula position
            nebula.angle += nebula.speed * 0.01;
            nebula.x += Math.cos(nebula.angle) * 0.2;
            nebula.y += Math.sin(nebula.angle) * 0.2;
            
            // Create gradient
            const gradient = ctx.createRadialGradient(
                nebula.x, nebula.y, 0,
                nebula.x, nebula.y, nebula.radius
            );
            
            gradient.addColorStop(0, nebula.colors[0]);
            gradient.addColorStop(1, nebula.colors[1]);
            
            // Draw nebula
            ctx.beginPath();
            ctx.arc(nebula.x, nebula.y, nebula.radius, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();
        }
        
        // Draw stars
        for (let star of stars) {
            // Update star position
            star.y += star.speed;
            
            // Reset star position if it goes off screen
            if (star.y > canvas.height) {
                star.y = 0;
                star.x = Math.random() * canvas.width;
            }
            
            // Update star alpha (twinkling effect)
            star.alpha += star.alphaChange;
            if (star.alpha > 1 || star.alpha < 0.3) {
                star.alphaChange = -star.alphaChange;
            }
            
            // Draw star
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = star.color;
            ctx.globalAlpha = star.alpha;
            ctx.fill();
            ctx.globalAlpha = 1;
        }
        
        // Continue animation
        requestAnimationFrame(animate);
    }
    
    // Start animation
    animate();
}

// Navigation functionality
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const nav = document.querySelector('.main-nav');
    
    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Change navigation background on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.style.padding = '10px 40px';
            nav.style.backgroundColor = 'rgba(10, 10, 26, 0.95)';
        } else {
            nav.style.padding = '20px 40px';
            nav.style.backgroundColor = 'rgba(10, 10, 26, 0.8)';
        }
    });
}

// Glitch text effect
function initGlitchText() {
    const glitchText = document.querySelector('.glitch-text');
    if (glitchText) {
        glitchText.setAttribute('data-text', glitchText.textContent);
    }
}

// Floating elements animation
function initFloatingElements() {
    // Project cards hover effect
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.03)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Social icons hover effect
    const socialIcons = document.querySelectorAll('.social-icon');
    
    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.1)';
            this.style.boxShadow = '0 0 20px var(--primary-color)';
            this.style.color = 'var(--primary-color)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
            this.style.color = 'var(--text-color)';
        });
    });
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Here you would typically send the form data to a server
            // For demonstration, we'll just log it and show a success message
            console.log('Form submitted:', { name, email, subject, message });
            
            // Show success message (you can customize this)
            alert('Thank you for your message! I will get back to you soon.');
            
            // Reset form
            contactForm.reset();
        });
    }
}

// Scroll reveal animation
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('.section');
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight * 0.75) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
});

// Initialize sections for scroll reveal
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 1s ease, transform 1s ease';
});

// Make sure the hero section is visible initially
document.querySelector('#hero').style.opacity = '1';
document.querySelector('#hero').style.transform = 'translateY(0)';