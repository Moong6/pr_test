// ==================== 
// Smooth Scroll Animation on Scroll
// ====================

document.addEventListener('DOMContentLoaded', function() {
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);
    
    // Observe all elements with data-aos attribute
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => observer.observe(el));
    
    
    // ==================== 
    // Form Validation & Submission
    // ====================
    
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validate form
        if (!validateForm(name, email, message)) {
            return;
        }
        
        // Simulate form submission
        console.log('=== 커피챗 신청 정보 ===');
        console.log('성함 및 소속:', name);
        console.log('이메일:', email);
        console.log('문의 내용:', message);
        console.log('제출 시간:', new Date().toLocaleString('ko-KR'));
        console.log('=======================');
        
        // Show success message
        successMessage.classList.add('show');
        contactForm.style.display = 'none';
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Reset form after 5 seconds
        setTimeout(() => {
            contactForm.reset();
            contactForm.style.display = 'block';
            successMessage.classList.remove('show');
        }, 5000);
    });
    
    
    // ==================== 
    // Form Validation Function
    // ====================
    
    function validateForm(name, email, message) {
        // Validate name
        if (name.length < 2) {
            alert('성함을 2자 이상 입력해주세요.');
            return false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('올바른 이메일 주소를 입력해주세요.');
            return false;
        }
        
        // Validate message
        if (message.length < 10) {
            alert('문의 내용을 10자 이상 입력해주세요.');
            return false;
        }
        
        return true;
    }
    
    
    // ==================== 
    // Input Focus Effects
    // ====================
    
    const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
    
    
    // ==================== 
    // Smooth Scroll for Anchor Links
    // ====================
    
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
    
    
    // ==================== 
    // Dynamic Year in Footer
    // ====================
    
    const copyrightText = document.querySelector('.copyright');
    const currentYear = new Date().getFullYear();
    copyrightText.textContent = `© ${currentYear} Jong-cheon Han. All rights reserved.`;
    
    
    // ==================== 
    // Parallax Effect on Hero Section (optional)
    // ====================
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    
    // ==================== 
    // Add hover effect to expertise cards
    // ====================
    
    const expertiseCards = document.querySelectorAll('.expertise-card');
    
    expertiseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
});


// ==================== 
// Console Welcome Message
// ====================

console.log('%c안녕하세요! Jong-cheon Han입니다.', 'font-size: 20px; font-weight: bold; color: #1F2D5A;');
console.log('%c이 웹사이트는 HTML, CSS, JavaScript로 제작되었습니다.', 'font-size: 14px; color: #666;');
console.log('%c커피챗 신청을 원하시면 폼을 작성해주세요! ☕', 'font-size: 14px; color: #FFB400;');


