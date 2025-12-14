// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            menuToggle.querySelector('i').classList.add('fa-bars');
            menuToggle.querySelector('i').classList.remove('fa-times');
            
            // Update active nav link
            document.querySelectorAll('.nav-links a').forEach(navLink => {
                navLink.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
    
    // Theme toggle
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        }
    });
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
    
    // Animate stats counter
    function animateCounter(element, targetValue, duration = 2000) {
        let startValue = 0;
        const increment = targetValue / (duration / 16);
        const timer = setInterval(() => {
            startValue += increment;
            if (startValue >= targetValue) {
                element.textContent = targetValue;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(startValue);
            }
        }, 16);
    }
    
    // Initialize stats when in viewport
    const statsSection = document.getElementById('about');
    let statsAnimated = false;
    
    function checkStatsInView() {
        if (!statsSection) return;
        
        const rect = statsSection.getBoundingClientRect();
        const isInView = rect.top <= window.innerHeight && rect.bottom >= 0;
        
        if (isInView && !statsAnimated) {
            const projectCount = document.getElementById('project-count');
            const experienceYears = document.getElementById('experience-years');
            const certificateCount = document.getElementById('certificate-count');
            const clientCount = document.getElementById('client-count');
            
            if (projectCount) animateCounter(projectCount, 12);
            if (experienceYears) animateCounter(experienceYears, 2);
            if (certificateCount) animateCounter(certificateCount, 6);
            if (clientCount) animateCounter(clientCount, 8);
            
            statsAnimated = true;
        }
    }
    
    // Animate skill bars
    function animateSkillBars() {
        const skillLevels = document.querySelectorAll('.skill-level');
        skillLevels.forEach(level => {
            const targetWidth = level.getAttribute('data-level') + '%';
            level.style.width = targetWidth;
        });
    }
    
    // Initialize skill bars when in viewport
    const skillsSection = document.getElementById('skills');
    let skillsAnimated = false;
    
    function checkSkillsInView() {
        if (!skillsSection) return;
        
        const rect = skillsSection.getBoundingClientRect();
        const isInView = rect.top <= window.innerHeight && rect.bottom >= 0;
        
        if (isInView && !skillsAnimated) {
            animateSkillBars();
            skillsAnimated = true;
        }
    }
    
    // Portfolio filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Filter items
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.classList.remove('hidden');
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });
    
    // Testimonial carousel
    let currentTestimonial = 0;
    const testimonials = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    
    function showTestimonial(index) {
        testimonials.forEach(testimonial => testimonial.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        testimonials[index].classList.add('active');
        dots[index].classList.add('active');
        currentTestimonial = index;
    }
    
    // Testimonial controls
    document.querySelector('.testimonial-prev')?.addEventListener('click', function() {
        currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        showTestimonial(currentTestimonial);
    });
    
    document.querySelector('.testimonial-next')?.addEventListener('click', function() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    });
    
    // Dot controls
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            showTestimonial(index);
        });
    });
    
    // Auto-rotate testimonials
    let testimonialInterval;
    
    function startTestimonialRotation() {
        testimonialInterval = setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }, 5000);
    }
    
    function stopTestimonialRotation() {
        clearInterval(testimonialInterval);
    }
    
    // Start rotation
    if (testimonials.length > 0) {
        startTestimonialRotation();
        
        // Pause on hover
        const testimonialSlider = document.querySelector('.testimonial-slider');
        if (testimonialSlider) {
            testimonialSlider.addEventListener('mouseenter', stopTestimonialRotation);
            testimonialSlider.addEventListener('mouseleave', startTestimonialRotation);
        }
    }
    
    // Form validation and submission
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');
        const submitBtn = document.getElementById('submit-btn');
        const spinner = submitBtn.querySelector('.spinner');
        const formSuccess = document.getElementById('form-success');
        
        // Validation functions
        function validateName() {
            const name = nameInput.value.trim();
            const errorElement = document.getElementById('name-error');
            
            if (name.length < 2) {
                errorElement.textContent = 'Name must be at least 2 characters';
                return false;
            }
            
            errorElement.textContent = '';
            return true;
        }
        
        function validateEmail() {
            const email = emailInput.value.trim();
            const errorElement = document.getElementById('email-error');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!emailRegex.test(email)) {
                errorElement.textContent = 'Please enter a valid email address';
                return false;
            }
            
            errorElement.textContent = '';
            return true;
        }
        
        function validateSubject() {
            const subject = subjectInput.value.trim();
            const errorElement = document.getElementById('subject-error');
            
            if (subject.length < 3) {
                errorElement.textContent = 'Subject must be at least 3 characters';
                return false;
            }
            
            errorElement.textContent = '';
            return true;
        }
        
        function validateMessage() {
            const message = messageInput.value.trim();
            const errorElement = document.getElementById('message-error');
            
            if (message.length < 10) {
                errorElement.textContent = 'Message must be at least 10 characters';
                return false;
            }
            
            errorElement.textContent = '';
            return true;
        }
        
        // Real-time validation
        nameInput.addEventListener('input', validateName);
        emailInput.addEventListener('input', validateEmail);
        subjectInput.addEventListener('input', validateSubject);
        messageInput.addEventListener('input', validateMessage);
        
        // Form submission
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Validate all fields
            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isSubjectValid = validateSubject();
            const isMessageValid = validateMessage();
            
            if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
                return;
            }
            
            // Disable button and show spinner
            submitBtn.disabled = true;
            spinner.classList.remove('hidden');
            
            // Simulate API call (replace with actual backend integration)
            setTimeout(() => {
                // In a real application, you would send this data to a server
                console.log('Form submitted:', {
                    name: nameInput.value,
                    email: emailInput.value,
                    subject: subjectInput.value,
                    message: messageInput.value
                });
                
                // Show success message
                formSuccess.classList.remove('hidden');
                
                // Reset form
                contactForm.reset();
                
                // Reset button state
                submitBtn.disabled = false;
                spinner.classList.add('hidden');
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    formSuccess.classList.add('hidden');
                }, 5000);
            }, 1500);
        });
    }
    
    // Back to top button
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
        
        // Update active nav link based on scroll position
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
        
        // Check sections in view
        checkStatsInView();
        checkSkillsInView();
        
        // Add scroll effect to navbar
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Collapsible sections functionality
    const collapsibleHeaders = document.querySelectorAll('.collapsible-header');
    
    collapsibleHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const section = this.parentElement;
            const content = this.nextElementSibling;
            const icon = this.querySelector('.collapse-icon i');
            
            // Toggle active class
            section.classList.toggle('active');
            
            // Toggle icon
            if (section.classList.contains('active')) {
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
                
                // Animate content expansion
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
                
                // Animate content collapse
                content.style.maxHeight = '0';
            }
        });
    });
    
    // Open first collapsible by default
    const firstCollapsible = document.querySelector('.collapsible-section');
    if (firstCollapsible) {
        firstCollapsible.classList.add('active');
        const firstIcon = firstCollapsible.querySelector('.collapse-icon i');
        const firstContent = firstCollapsible.querySelector('.collapsible-content');
        
        firstIcon.classList.remove('fa-chevron-down');
        firstIcon.classList.add('fa-chevron-up');
        firstContent.style.maxHeight = firstContent.scrollHeight + 'px';
    }
    
    // Initialize animations
    checkStatsInView();
    checkSkillsInView();
});