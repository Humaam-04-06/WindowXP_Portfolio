// XP Portfolio JavaScript
document.addEventListener('DOMContentLoaded', function () {
    // Initialize
    updateDateTime();
    setInterval(updateDateTime, 1000);

    // Menu navigation
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function () {
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);
        });
    });

    // Window controls (decorative)
    document.querySelector('.btn-minimize')?.addEventListener('click', function () {
        alert('Minimize functionality is decorative in this portfolio!');
    });

    document.querySelector('.btn-maximize')?.addEventListener('click', function () {
        alert('Maximize functionality is decorative in this portfolio!');
    });

    document.querySelector('.btn-close')?.addEventListener('click', function () {
        if (confirm('Are you sure you want to close this portfolio?')) {
            window.close();
        }
    });
});

// Show section function
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active from all menu items
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });

    // Show selected section
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('active');
    }

    // Activate menu item
    const menuItem = document.querySelector(`[data-section="${sectionId}"]`);
    if (menuItem) {
        menuItem.classList.add('active');
    }

    // Scroll to top of content
    document.querySelector('.content-area').scrollTop = 0;
}

// Update date and time
function updateDateTime() {
    const now = new Date();

    // Format date
    const dateOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    };
    const dateStr = now.toLocaleDateString('en-US', dateOptions);

    // Format time
    const timeOptions = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    };
    const timeStr = now.toLocaleTimeString('en-US', timeOptions);

    // Update elements
    const dateElement = document.getElementById('current-date');
    const timeElement = document.getElementById('current-time');

    if (dateElement) dateElement.textContent = dateStr;
    if (timeElement) timeElement.textContent = timeStr;
}

// Make showSection globally available
window.showSection = showSection;
