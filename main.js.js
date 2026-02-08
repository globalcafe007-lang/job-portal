// Sample Job Data
const sampleJobs = [
    {
        id: 1,
        title: "Software Engineer",
        company: "TCS",
        location: "Mumbai",
        type: "private",
        salary: "₹8-12 LPA",
        experience: "2-4 years",
        deadline: "2024-12-15",
        posted: "2 days ago"
    },
    {
        id: 2,
        title: "Bank PO",
        company: "State Bank of India",
        location: "Delhi",
        type: "government",
        salary: "₹6-8 LPA",
        experience: "0-2 years",
        deadline: "2024-11-30",
        posted: "1 day ago"
    },
    {
        id: 3,
        title: "Marketing Manager",
        company: "Local Retail Chain",
        location: "Bangalore",
        type: "local",
        salary: "₹5-7 LPA",
        experience: "3-5 years",
        deadline: "2024-12-10",
        posted: "3 days ago"
    },
    {
        id: 4,
        title: "Data Analyst",
        company: "Infosys",
        location: "Remote",
        type: "private",
        salary: "₹7-10 LPA",
        experience: "1-3 years",
        deadline: "2024-12-20",
        posted: "5 days ago"
    },
    {
        id: 5,
        title: "SSC CGL",
        company: "Government of India",
        location: "All India",
        type: "government",
        salary: "₹5-6 LPA",
        experience: "0-1 years",
        deadline: "2024-11-25",
        posted: "Today"
    },
    {
        id: 6,
        title: "Store Manager",
        company: "Local Supermarket",
        location: "Chennai",
        type: "local",
        salary: "₹4-5 LPA",
        experience: "2-3 years",
        deadline: "2024-12-05",
        posted: "1 week ago"
    }
];

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadJobs();
    setupEventListeners();
    checkAuth();
});

// Load jobs into the grid
function loadJobs() {
    const container = document.getElementById('jobsContainer');
    if (!container) return;
    
    container.innerHTML = sampleJobs.map(job => createJobCard(job)).join('');
}

// Create job card HTML
function createJobCard(job) {
    const typeClass = `type-${job.type}`;
    const typeText = job.type.charAt(0).toUpperCase() + job.type.slice(1);
    
    return `
        <div class="job-card">
            <div class="job-header">
                <span class="job-type ${typeClass}">${typeText}</span>
                <span class="posted">${job.posted}</span>
            </div>
            <h3 class="job-title">${job.title}</h3>
            <div class="job-company">
                <i class="fas fa-building"></i>
                ${job.company}
            </div>
            <div class="job-details">
                <div class="detail-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${job.location}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-money-bill-wave"></i>
                    <span>${job.salary}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-briefcase"></i>
                    <span>${job.experience}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-calendar-alt"></i>
                    <span>Apply by: ${job.deadline}</span>
                </div>
            </div>
            <div class="job-actions">
                <button class="btn btn-outline" onclick="viewJobDetails(${job.id})">
                    View Details
                </button>
                <button class="btn btn-primary" onclick="applyForJob(${job.id})">
                    Apply Now
                </button>
            </div>
        </div>
    `;
}

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '100%';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.background = 'white';
            navMenu.style.padding = '1rem';
            navMenu.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        });
    }
    
    // Search form
    const searchForm = document.getElementById('jobSearchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const keyword = this.querySelector('input[type="text"]').value;
            alert(`Searching for: ${keyword}`);
            // In real app, filter jobs based on search
        });
    }
}

// Check authentication status
function checkAuth() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const navActions = document.querySelector('.nav-actions');
    
    if (currentUser && navActions) {
        navActions.innerHTML = `
            <a href="dashboard.html" class="btn btn-outline">
                <i class="fas fa-user-circle"></i> Dashboard
            </a>
            <button class="btn btn-primary" onclick="logout()">Logout</button>
        `;
    }
}

// View job details
function viewJobDetails(jobId) {
    const job = sampleJobs.find(j => j.id === jobId);
    if (!job) return;
    
    alert(`Job Details:\n\nTitle: ${job.title}\nCompany: ${job.company}\nLocation: ${job.location}\nSalary: ${job.salary}\nExperience: ${job.experience}\nDeadline: ${job.deadline}`);
}

// Apply for job
function applyForJob(jobId) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        alert('Please login to apply for jobs');
        window.location.href = 'login.html';
        return;
    }
    
    const job = sampleJobs.find(j => j.id === jobId);
    if (!job) return;
    
    // Check if already applied
    const applications = JSON.parse(localStorage.getItem('applications')) || [];
    const alreadyApplied = applications.some(app => app.jobId === jobId && app.userId === currentUser.id);
    
    if (alreadyApplied) {
        alert('You have already applied for this job');
        return;
    }
    
    // Add application
    applications.push({
        jobId: jobId,
        userId: currentUser.id,
        jobTitle: job.title,
        company: job.company,
        appliedDate: new Date().toISOString(),
        status: 'pending'
    });
    
    localStorage.setItem('applications', JSON.stringify(applications));
    alert(`Successfully applied for ${job.title} at ${job.company}`);
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('authToken');
    window.location.href = 'index.html';
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 6px;
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}