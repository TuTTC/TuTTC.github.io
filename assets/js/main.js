document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('main > section');

    // Function to switch active tab and section
    const switchTab = (targetId) => {
        // Remove active class from all links
        navLinks.forEach(link => link.classList.remove('active'));
        
        // Hide all sections
        sections.forEach(section => {
            section.classList.remove('active');
            section.style.display = 'none'; // Ensure it's hidden from flow
        });

        // Add active class to corresponding link
        const targetLink = document.querySelector(`.nav-links a[href="#${targetId}"]`);
        if (targetLink) {
            targetLink.classList.add('active');
        }

        // Show corresponding section
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            // Check if it's the about section which uses flexbox
            if(targetId === 'about') {
                targetSection.style.display = 'flex';
            } else {
                targetSection.style.display = 'block';
            }
            // Slight delay to allow display to apply before adding class for animation
            setTimeout(() => {
                targetSection.classList.add('active');
            }, 10);
        }
    };

    // Event listener for nav clicks
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            
            // Update URL hash without jumping
            history.pushState(null, null, `#${targetId}`);
            
            switchTab(targetId);
        });
    });

    // Handle initial load based on URL hash or default to 'about'
    const initialHash = window.location.hash.substring(1);
    if (initialHash && document.getElementById(initialHash)) {
        switchTab(initialHash);
    } else {
        switchTab('about');
    }

    // Handle browser back/forward buttons
    window.addEventListener('popstate', () => {
        const hash = window.location.hash.substring(1);
        if (hash && document.getElementById(hash)) {
            switchTab(hash);
        } else {
            switchTab('about');
        }
    });
});
