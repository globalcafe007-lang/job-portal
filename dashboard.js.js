// Dashboard Script
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    loadDashboard();
    setupDashboardNav();
});

// Check authentication
function checkAuth() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    // Update user info
    updateUserInfo(currentUser);
}

// Update user info in dashboard
function updateUserInfo(user) {
    document.getElementById('userGreeting').textContent = `Hi, ${user.firstName}`;
    document.getElementById('userName').textContent = `${user.firstName} ${user.lastName}`;
    document.getElementById('userEmail').textContent = user.email;
    document.getElementById('fullName').value = `${user.firstName} ${user.lastName}`;
    document.getElementById('profileEmail').value = user.email;
    document.getElementById('profilePhone').value = user.phone || '';
}

// Load dashboard data
function loadDashboard() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    // Load applications
    const applications = JSON.parse(localStorage.getItem('applications')) || [];
    const userApplications = applications.filter(app => app.userId === currentUser.id);
    
    // Update stats
    updateStats(userApplications);
    
    // Load recent applications
    loadApplications(userApplications.slice(0, 3));
    
    // Load saved jobs
    loadSavedJobs();
    
    // Setup profile form
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', saveProfile);
    }
}

// Update dashboard stats
function updateStats(applications) {
    document.getElementById('totalApplications').textContent = applications.length;
    
    const savedJobs = JSON.parse(localStorage.getItem('savedJobs')) || [];
    document.getElementById('savedJobsCount').textContent = savedJobs.length;
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser.membership) {
        const left = currentUser.membership.applicationsLeft - applications.length;
        document.getElementById('applicationsLeft').textContent = Math.max(0, left);
    }
}

// Load applications
function loadApplications(applications) {
    const container = document.getElementById('applicationsList');
    const allContainer = document.getElementById('allApplications');
    
    if (applications.length === 0) {
        if (container) container.innerHTML = '<p class="empty-state">No applications yet</p>';
        if (allContainer) allContainer.innerHTML = '<p class="empty-state">No applications yet</p>';
        return;
    }
    
    const html = applications.map(app => `
        <div class="application-item">
            <div>
                <h4>${app.jobTitle}</h4>
                <p>${app.company} • Applied on ${new Date(app.appliedDate).toLocaleDateString()}</p>
            </div>
            <span class="status ${app.status}">${app.status}</span>
        </div>
    `).join('');
    
    if (container) container.innerHTML = html;
    if (allContainer) allContainer.innerHTML = html;
}

// Load saved jobs
function loadSavedJobs() {
    const container = document.getElementById('savedJobsList');
    const savedJobs = JSON.parse(localStorage.getItem('savedJobs')) || [];
    
    if (savedJobs.length === 0) {
        container.innerHTML = '<p class="empty-state">No saved jobs</p>';
        return;
    }
    
    container.innerHTML = savedJobs.map(job => `
        <div class="job-card">
            <h3>${job.title}</h3>
            <p>${job.company} • ${job.location}</p>
            <p>${job.salary} • ${job.experience}</p>
            <div class="job-actions">
                <button class="btn btn-outline" onclick="applyForJob(${job.id})">Apply</button>
                <button class="btn btn-outline" onclick="removeSavedJob(${job.id})">Remove</button>
            </div>
        </div>
    `).join('');
}

// Setup dashboard navigation
function setupDashboardNav() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.dashboard-section');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get target section
            const targetId = this.getAttribute('href').substring(1);
            
            // Update active states
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Show target section
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId) {
                    section.classList.add('active');
                }
            });
        });
    });
}

// Save profile
function saveProfile(e) {
    e.preventDefault();
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const fullName = document.getElementById('fullName').value;
    const phone = document.getElementById('profilePhone').value;
    
    // Update user
    const [firstName, lastName] = fullName.split(' ');
    currentUser.firstName = firstName || currentUser.firstName;
    currentUser.lastName = lastName || currentUser.lastName;
    currentUser.phone = phone;
    
    // Save updated user
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Update users array
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex] = {
            ...users[userIndex],
            firstName: currentUser.firstName,
            lastName: currentUser.lastName,
            phone: currentUser.phone
        };
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    alert('Profile updated successfully');
    updateUserInfo(currentUser);
}

// Remove saved job
function removeSavedJob(jobId) {
    const savedJobs = JSON.parse(localStorage.getItem('savedJobs')) || [];
    const updatedJobs = savedJobs.filter(job => job.id !== jobId);
    localStorage.setItem('savedJobs', JSON.stringify(updatedJobs));
    loadSavedJobs();
}

// Logout
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}