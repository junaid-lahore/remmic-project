// Remic Real Estate Website JavaScript

// Global variables
let isLogin = true;
let currentSection = 'home';

// Properties data
const properties = [
    {
        id: 1,
        image: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800',
        price: '$2,850,000',
        location: 'Tribeca, Manhattan, NY',
        beds: 3,
        baths: 3,
        sqft: 2200,
        type: 'Luxury Loft',
        category: 'apartment',
        agent: 'Sarah Johnson',
        agentPhone: '+1 (555) 123-4567',
        agentEmail: 'sarah@remic.com'
    },
    {
        id: 2,
        image: 'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=800',
        price: '$4,200,000',
        location: 'Beverly Hills, CA',
        beds: 5,
        baths: 4,
        sqft: 4200,
        type: 'Luxury Villa',
        category: 'villa',
        agent: 'Michael Chen',
        agentPhone: '+1 (555) 234-5678',
        agentEmail: 'michael@remic.com'
    },
    {
        id: 3,
        image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
        price: '$1,850,000',
        location: 'SoHo, Manhattan, NY',
        beds: 3,
        baths: 2,
        sqft: 1800,
        type: 'Penthouse',
        category: 'apartment',
        agent: 'Emma Rodriguez',
        agentPhone: '+1 (555) 345-6789',
        agentEmail: 'emma@remic.com'
    },
    {
        id: 4,
        image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800',
        price: '$3,200,000',
        location: 'Malibu, CA',
        beds: 4,
        baths: 4,
        sqft: 3200,
        type: 'Oceanfront Villa',
        category: 'villa',
        agent: 'David Wilson',
        agentPhone: '+1 (555) 456-7890',
        agentEmail: 'david@remic.com'
    },
    {
        id: 5,
        image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800',
        price: '$2,500,000',
        location: 'Miami Beach, FL',
        beds: 4,
        baths: 3,
        sqft: 2800,
        type: 'Luxury Condo',
        category: 'condo',
        agent: 'Lisa Thompson',
        agentPhone: '+1 (555) 567-8901',
        agentEmail: 'lisa@remic.com'
    },
    {
        id: 6,
        image: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=800',
        price: '$1,950,000',
        location: 'Aspen, CO',
        beds: 3,
        baths: 3,
        sqft: 2100,
        type: 'Mountain House',
        category: 'house',
        agent: 'Robert Brown',
        agentPhone: '+1 (555) 678-9012',
        agentEmail: 'robert@remic.com'
    }
];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
    setupEventListeners();
    loadProperties();
});

// Initialize website
function initializeWebsite() {
    // All sections are now visible by default
    currentSection = 'home';
    updateNavigation('home');
    loadProperties(); // Load properties on page load
}

// Setup event listeners
function setupEventListeners() {
    // Auth modal
    setupAuthModal();

    // Forms
    setupForms();

    // Upload area
    setupUploadArea();
}

// Show section - now scrolls to section instead of hiding/showing
function showSection(sectionId) {
    // Find target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        // Smooth scroll to section
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

        currentSection = sectionId;

        // Update navigation
        updateNavigation(sectionId);

        // Close mobile menu if open
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (bsCollapse) {
                bsCollapse.hide();
            }
        }

        // Load properties if properties section
        if (sectionId === 'properties') {
            loadProperties();
        }
    }
}

// Update navigation
function updateNavigation(activeSection) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // Find and activate the correct nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const onclick = link.getAttribute('onclick');
        if (onclick && onclick.includes(`'${activeSection}'`)) {
            link.classList.add('active');
        }
    });
}

// Load properties
function loadProperties() {
    const container = document.getElementById('propertiesContainer');
    if (!container) return;

    container.innerHTML = '';

    properties.forEach(property => {
        const propertyCard = createPropertyCard(property);
        container.appendChild(propertyCard);
    });
}

// Create property card
function createPropertyCard(property) {
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6';
    col.setAttribute('data-category', property.category);

    col.innerHTML = `
        <div class="card property-card h-100">
            <div class="position-relative">
                <img src="${property.image}" class="card-img-top" alt="${property.type} in ${property.location}" loading="lazy">
                <span class="property-badge">${property.type}</span>
            </div>
            <div class="card-body">
                <h3 class="card-title fw-bold text-primary">${property.price}</h3>
                <p class="card-text d-flex align-items-center text-muted">
                    <i class="bi bi-geo-alt me-2"></i>
                    ${property.location}
                </p>
                <div class="property-features">
                    <div>
                        <i class="bi bi-bed text-primary"></i>
                        <span>${property.beds}</span>
                    </div>
                    <div>
                        <i class="bi bi-droplet text-primary"></i>
                        <span>${property.baths}</span>
                    </div>
                    <div>
                        <i class="bi bi-rulers text-primary"></i>
                        <span>${property.sqft} sqft</span>
                    </div>
                </div>
                <button class="btn btn-primary w-100" onclick="showContactAgent(${property.id})">
                    <i class="bi bi-person-lines-fill me-2"></i>
                    Contact Agent
                </button>
            </div>
        </div>
    `;

    return col;
}

// Filter properties
function filterProperties(filter) {
    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Find and activate the clicked button
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        const onclick = btn.getAttribute('onclick');
        if (onclick && onclick.includes(`'${filter}'`)) {
            btn.classList.add('active');
        }
    });

    // Filter properties
    const container = document.getElementById('propertiesContainer');
    if (!container) return;

    let filteredProperties = properties;

    if (filter !== 'all') {
        filteredProperties = properties.filter(property =>
            property.category === filter
        );
    }

    // Clear container
    container.innerHTML = '';

    // Add filtered properties with animation
    filteredProperties.forEach((property, index) => {
        setTimeout(() => {
            const propertyCard = createPropertyCard(property);
            propertyCard.style.opacity = '0';
            propertyCard.style.transform = 'translateY(20px)';
            container.appendChild(propertyCard);

            // Animate in
            setTimeout(() => {
                propertyCard.style.transition = 'all 0.5s ease';
                propertyCard.style.opacity = '1';
                propertyCard.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
}

// Show contact agent modal
function showContactAgent(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;

    const modalContent = document.getElementById('contactAgentContent');
    modalContent.innerHTML = `
        <div class="mb-3">
            <h6 class="text-muted">Property</h6>
            <p class="mb-1 fw-semibold">${property.type}</p>
            <p class="mb-1 text-muted">${property.location}</p>
            <p class="mb-0 fw-bold text-primary fs-5">${property.price}</p>
        </div>
        <div class="mb-4">
            <h6 class="text-muted">Agent</h6>
            <div class="d-flex align-items-center mb-3">
                <div class="me-3">
                    <i class="bi bi-person-circle fs-2 text-primary"></i>
                </div>
                <div>
                    <p class="mb-0 fw-bold">${property.agent}</p>
                    <p class="mb-0 text-muted small">Licensed Real Estate Agent</p>
                </div>
            </div>
            <div class="d-flex align-items-center mb-2">
                <i class="bi bi-telephone text-primary me-2"></i>
                <a href="tel:${property.agentPhone}" class="text-decoration-none">${property.agentPhone}</a>
            </div>
            <div class="d-flex align-items-center">
                <i class="bi bi-envelope text-primary me-2"></i>
                <a href="mailto:${property.agentEmail}" class="text-decoration-none">${property.agentEmail}</a>
            </div>
        </div>
        <div class="d-grid gap-2 d-md-flex justify-content-md-end">
            <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Close</button>
            <button type="button" class="btn btn-primary" onclick="sendEmail('${property.agentEmail}', '${property.type}', '${property.location}')">
                <i class="bi bi-envelope me-2"></i>
                Send Email
            </button>
        </div>
    `;

    const modal = new bootstrap.Modal(document.getElementById('contactAgentModal'));
    modal.show();
}

// Send email
function sendEmail(email, propertyType, location) {
    const subject = encodeURIComponent(`Luxury Property Inquiry - ${propertyType} in ${location}`);
    const body = encodeURIComponent(`Dear Agent,\n\nI am interested in the ${propertyType} property located in ${location}. Could you please provide more information about:\n\n• Property details and features\n• Viewing availability\n• Pricing and financing options\n• Neighborhood information\n\nI look forward to hearing from you.\n\nBest regards`);
    window.open(`mailto:${email}?subject=${subject}&body=${body}`, '_blank');
}

// Setup auth modal
function setupAuthModal() {
    const authForm = document.getElementById('authForm');
    const authSwitchLink = document.getElementById('authSwitchLink');
    const togglePassword = document.getElementById('togglePassword');

    if (authSwitchLink) {
        authSwitchLink.addEventListener('click', function(e) {
            e.preventDefault();
            toggleAuthMode();
        });
    }

    if (togglePassword) {
        togglePassword.addEventListener('click', function() {
            const passwordInput = document.getElementById('authPassword');
            const icon = this.querySelector('i');

            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.className = 'bi bi-eye-slash';
            } else {
                passwordInput.type = 'password';
                icon.className = 'bi bi-eye';
            }
        });
    }

    if (authForm) {
        authForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAuthSubmit();
        });
    }
}

// Toggle auth mode
function toggleAuthMode() {
    isLogin = !isLogin;

    const modalTitle = document.getElementById('authModalTitle');
    const nameField = document.getElementById('nameField');
    const forgotPassword = document.getElementById('forgotPassword');
    const submitBtn = document.getElementById('authSubmitBtn');
    const switchText = document.getElementById('authSwitchText');
    const switchLink = document.getElementById('authSwitchLink');

    if (isLogin) {
        if (modalTitle) modalTitle.textContent = 'Sign In';
        if (nameField) nameField.style.display = 'none';
        if (forgotPassword) forgotPassword.style.display = 'block';
        if (submitBtn) submitBtn.textContent = 'Sign In';
        if (switchText) switchText.textContent = "Don't have an account?";
        if (switchLink) switchLink.textContent = 'Sign Up';
    } else {
        if (modalTitle) modalTitle.textContent = 'Create Account';
        if (nameField) nameField.style.display = 'block';
        if (forgotPassword) forgotPassword.style.display = 'none';
        if (submitBtn) submitBtn.textContent = 'Create Account';
        if (switchText) switchText.textContent = 'Already have an account?';
        if (switchLink) switchLink.textContent = 'Sign In';
    }
}

// Handle auth submit
function handleAuthSubmit() {
    const submitBtn = document.getElementById('authSubmitBtn');
    const form = document.getElementById('authForm');
    const formData = new FormData(form);

    // Add loading state
    if (submitBtn) {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
    }

    // Determine the URL to submit to based on isLogin
//    const url = isLogin ? '{% url "login" %}' : '{% url "signup" %}';
    const url = isLogin ? loginUrl : signupUrl;

    // Send the request to Django backend
    fetch(url, {
        method: 'POST',
        headers: {
            'X-CSRFToken': form.querySelector('[name=csrfmiddlewaretoken]').value
        },
        body: formData
    })
    .then(response => {
        if (response.ok) {
            return response.text(); // or response.json() if expecting JSON
        } else {
            throw new Error('Authentication failed');
        }
    })
    .then(data => {
        // Remove loading state
        if (submitBtn) {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }

        // Hide modal
        const authModal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
        if (authModal) {
            authModal.hide();
        }

        // Show success message
        showSuccessModal(
            isLogin ? 'Welcome Back!' : 'Account Created!',
            isLogin ? 'Welcome to your Remic client portal.' : 'Your premium account has been created successfully.'
        );

        // Optionally redirect
       window.location.href = dashboardUrl; // or window.location.href = "/protected/";
    })
    .catch(error => {
        console.error(error);
        alert('Login/Signup failed. Please try again.');

        if (submitBtn) {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
}


// Setup forms
function setupForms() {
    // Sell form
    const sellForm = document.getElementById('sellForm');
    if (sellForm) {
        sellForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleSellSubmit();
        });
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactSubmit();
        });
    }
}

// Handle sell form submit
function handleSellSubmit() {
    const form = document.getElementById('sellForm');
    const submitBtn = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);

    // Add loading state
    if (submitBtn) {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
    }

    // Simulate API call
    setTimeout(() => {
        console.log('Sell form submitted:', Object.fromEntries(formData));

        // Remove loading state
        if (submitBtn) {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }

        // Reset form
        form.reset();

        // Show success message
        showSuccessModal(
            'Property Submitted!',
            'Your luxury property listing has been submitted successfully. Our expert team will contact you within 24 hours to discuss marketing strategies.'
        );
    }, 2000);
}

// Handle contact form submit
function handleContactSubmit() {
    const form = document.getElementById('contactForm');
    const submitBtn = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);

    // Add loading state
    if (submitBtn) {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
    }

    // Simulate API call
    setTimeout(() => {
        console.log('Contact form submitted:', Object.fromEntries(formData));

        // Remove loading state
        if (submitBtn) {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }

        // Reset form
        form.reset();

        // Show success message
        showSuccessModal(
            'Message Sent!',
            'Thank you for your inquiry. Our luxury real estate experts will respond within 24 hours.'
        );
    }, 1500);
}

// Setup upload area
function setupUploadArea() {
    const uploadArea = document.querySelector('.upload-area');
    const fileInput = document.getElementById('propertyImages');

    if (uploadArea && fileInput) {
        fileInput.addEventListener('change', function() {
            const files = this.files;
            if (files.length > 0) {
                const fileCount = files.length;
                const fileText = fileCount === 1 ? '1 file selected' : `${fileCount} files selected`;
                const textElement = uploadArea.querySelector('p:last-child');
                if (textElement) {
                    textElement.textContent = fileText;
                }
                const titleElement = uploadArea.querySelector('h5');
                if (titleElement) {
                    titleElement.textContent = 'Files Ready to Upload';
                }
            }
        });

        // Drag and drop functionality
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = 'var(--primary-color)';
        });

        uploadArea.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.style.borderColor = 'var(--gray-300)';
        });

        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = 'var(--gray-300)';

            const files = e.dataTransfer.files;
            if (files.length > 0) {
                fileInput.files = files;
                const fileCount = files.length;
                const fileText = fileCount === 1 ? '1 file selected' : `${fileCount} files selected`;
                const textElement = this.querySelector('p:last-child');
                if (textElement) {
                    textElement.textContent = fileText;
                }
                const titleElement = this.querySelector('h5');
                if (titleElement) {
                    titleElement.textContent = 'Files Ready to Upload';
                }
            }
        });
    }
}

// Show success modal
function showSuccessModal(title, message) {
    const successTitle = document.getElementById('successTitle');
    const successMessage = document.getElementById('successMessage');

    if (successTitle) successTitle.textContent = title;
    if (successMessage) successMessage.textContent = message;

    const modal = new bootstrap.Modal(document.getElementById('successModal'));
    modal.show();
}

// Add loading animation to buttons on click
document.addEventListener('click', function(e) {
    if (e.target.matches('.btn-primary:not([data-bs-toggle]):not([data-bs-dismiss]):not([type="button"])')) {
        const btn = e.target;
        if (!btn.classList.contains('loading')) {
            btn.classList.add('loading');
            setTimeout(() => {
                btn.classList.remove('loading');
            }, 1500);
        }
    }
});

// Initialize tooltips and popovers
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Bootstrap tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Initialize Bootstrap popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function(popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
});

// Smooth scroll for better UX
document.documentElement.style.scrollBehavior = 'smooth';

// Enhanced error handling
window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
});

// Performance optimization - lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                }
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}
