document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const ctaButton = document.querySelector('.cta-button');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            
            
            if (!document.querySelector('.mobile-nav')) {
                const mobileNav = document.createElement('div');
                mobileNav.classList.add('mobile-nav');
                
                
                const navLinksClone = navLinks.cloneNode(true);
                mobileNav.appendChild(navLinksClone);
                
               
                if (ctaButton) {
                    const ctaClone = ctaButton.cloneNode(true);
                    mobileNav.appendChild(ctaClone);
                }
                
                
                document.body.appendChild(mobileNav);
                
                
                mobileNav.style.position = 'fixed';
                mobileNav.style.top = '80px';
                mobileNav.style.left = '0';
                mobileNav.style.width = '100%';
                mobileNav.style.backgroundColor = 'white';
                mobileNav.style.padding = '20px';
                mobileNav.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
                mobileNav.style.zIndex = '999';
                mobileNav.style.display = 'none';
                mobileNav.style.flexDirection = 'column';
                mobileNav.style.gap = '20px';
                
               
                navLinksClone.style.flexDirection = 'column';
                navLinksClone.style.gap = '15px';
            }
            
            
            const mobileNav = document.querySelector('.mobile-nav');
            if (mobileNav) {
                if (mobileNav.style.display === 'none' || mobileNav.style.display === '') {
                    mobileNav.style.display = 'flex';
                } else {
                    mobileNav.style.display = 'none';
                }
            }
        });
    }
    
    
    const dots = document.querySelectorAll('.dot');
    const testimonials = document.querySelectorAll('.testimonial');
    
    if (dots.length > 0 && testimonials.length > 0) {
        
        showTestimonial(0);
        
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showTestimonial(index);
            });
        });
        
        
        let currentIndex = 0;
        setInterval(() => {
            currentIndex = (currentIndex + 1) % testimonials.length;
            showTestimonial(currentIndex);
        }, 5000);
    }
    
    function showTestimonial(index) {
        
        testimonials.forEach(testimonial => {
            testimonial.style.display = 'none';
        });
        
        
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        
        testimonials[index].style.display = 'block';
        dots[index].classList.add('active');
    }
    
   
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for header height
                    behavior: 'smooth'
                });
                
                // Close mobile nav if open
                const mobileNav = document.querySelector('.mobile-nav');
                if (mobileNav && mobileNav.style.display === 'flex') {
                    mobileNav.style.display = 'none';
                    hamburger.classList.remove('active');
                }
            }
        });
    });
    
    
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
    
   
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});