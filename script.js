document.addEventListener('DOMContentLoaded', function() {
    // Theme switching functionality
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    
    // Check for saved theme preference or use preferred color scheme
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        htmlElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
    
    // Mobile menu toggle
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuButton.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinks.classList.toggle('show');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                mobileMenuButton.classList.remove('active');
                navLinks.classList.remove('show');
            }
        });
    });
    
    // Tab functionality for docs section
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab button
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding tab pane
            tabPanes.forEach(pane => pane.classList.remove('active'));
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Model details buttons
    const detailsButtons = document.querySelectorAll('.details-button');
    
    detailsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modelName = this.closest('.table-row').querySelector('.model-name').textContent;
            alert(`Detailed metrics and analysis for ${modelName} would be displayed here.`);
        });
    });
    
    // View All button
    const viewAllButton = document.querySelector('.view-all-button');
    
    if (viewAllButton) {
        viewAllButton.addEventListener('click', function() {
            alert('This would link to a full leaderboard page with all models and advanced filtering options.');
        });
    }
    
    // Copy code button functionality
    const copyButtons = document.querySelectorAll('.copy-button');
    
    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const codeBlock = this.closest('.code-block').querySelector('code');
            const textToCopy = codeBlock.textContent;
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalIcon = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i>';
                
                setTimeout(() => {
                    this.innerHTML = originalIcon;
                }, 2000);
            });
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Responsive adjustment for nav links
    function handleResize() {
        if (window.innerWidth > 768) {
            mobileMenuButton.classList.remove('active');
            navLinks.classList.remove('show');
        }
    }
    
    window.addEventListener('resize', handleResize);
    
    // Animate hero grid items
    const gridItems = document.querySelectorAll('.grid-item');
    let activeIndex = 4; // Center item
    
    function animateGrid() {
        // Reset all items
        gridItems.forEach(item => {
            item.classList.remove('active');
            item.style.opacity = '0.5';
            item.style.transform = 'scale(1)';
        });
        
        // Set new active item
        activeIndex = (activeIndex + 1) % gridItems.length;
        gridItems[activeIndex].classList.add('active');
        
        // Animate surrounding items
        const rows = 3, cols = 3;
        const row = Math.floor(activeIndex / cols);
        const col = activeIndex % cols;
        
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const index = r * cols + c;
                const distance = Math.sqrt(Math.pow(r - row, 2) + Math.pow(c - col, 2));
                const opacity = 0.5 + (1 - distance / Math.sqrt(8)) * 0.5;
                const scale = 1 + (1 - distance / Math.sqrt(8)) * 0.1;
                
                gridItems[index].style.opacity = opacity;
                gridItems[index].style.transform = `scale(${scale})`;
            }
        }
    }
    
    // Start animation
    setInterval(animateGrid, 3000);
});