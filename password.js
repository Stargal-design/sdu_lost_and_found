// FORGOT PASSWORD
const resetLink = document.querySelector('.container4 a');

if (resetLink) {
    resetLink.addEventListener('click', function(e) {
        e.preventDefault(); // prevent navigation

        const inputs = document.querySelectorAll('.form1 input');
        const matNo = inputs[0].value.trim();
        const newPassword = inputs[1].value;
        const confirmPassword = inputs[2].value;

        // Validation
        if (!matNo || !newPassword || !confirmPassword) {
            alert('Please fill all fields.');
            return;
        }

        if (newPassword.length < 8) {
            alert('Password must be at least 8 characters.');
            return;
        }

        if (newPassword !== confirmPassword) {
            alert('Passwords do not match.');
            return;
        }

        // Get all users
        let users = JSON.parse(localStorage.getItem('sdu_users')) || [];
        const userIndex = users.findIndex(u => u.matNo === matNo);

        if (userIndex === -1) {
            alert('User not found. Please check your Mat_No.');
            return;
        }

        // Update password
        users[userIndex].password = newPassword;
        localStorage.setItem('sdu_users', JSON.stringify(users));

        alert('Password reset successful! You can now log in.');
        window.location.href = 'sign.html';
    });
}