// Membership Script
function selectPlan(plan) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        alert('Please login to purchase a plan');
        window.location.href = 'login.html';
        return;
    }
    
    if (confirm(`Upgrade to ${plan} plan? This is a demo - in real app, payment would be processed.`)) {
        // Update user's membership
        currentUser.membership = {
            plan: plan,
            status: 'active',
            startDate: new Date().toISOString(),
            applicationsLeft: plan === 'free' ? 5 : 999,
            maxApplications: plan === 'free' ? 5 : 999
        };
        
        // Save updated user
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Update users array
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            users[userIndex].membership = currentUser.membership;
            localStorage.setItem('users', JSON.stringify(users));
        }
        
        alert(`Successfully upgraded to ${plan} plan!`);
        window.location.href = 'dashboard.html';
    }
}