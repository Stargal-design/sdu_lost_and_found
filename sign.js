// SIGN-IN PAGE
const signInLink = document.querySelector('.sign'); // your "Sign In" link
if (signInLink) {
    signInLink.addEventListener('click', function(e) {
        e.preventDefault();

        const matNo = document.querySelector('input[placeholder*="F"]').value.trim();
        const password = document.querySelector('input[placeholder="********"]').value;

        let users = JSON.parse(localStorage.getItem('sdu_users')) || [];
        const user = users.find(u => u.matNo === matNo);

        if (!user) {
            alert('User not found. Please register first.');
            return;
        }

        if (user.password !== password) {
            alert('Incorrect password.');
            return;
        }

        localStorage.setItem('loggedInUser', JSON.stringify(user));
        alert(`Welcome ${user.firstName} ${user.lastName}!`);
        window.location.href = 'dashboard.html';
    });
}

// DASHBOARD PAGE
const welcomeDiv = document.querySelector('.welcome');
if (welcomeDiv) {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    if (user) {
        welcomeDiv.innerHTML = `
            <h2>Hello, ${user.firstName} ${user.lastName}</h2>
            <p>🪪ID: ${user.matNo}</p>
        `;
    } else {
        window.location.href = 'sign.html'; // redirect if not logged in
    }
}

// LOGOUT LINK
const logoutLink = document.querySelector('.wisdom a');
if (logoutLink) {
    logoutLink.addEventListener('click', function() {
        localStorage.removeItem('loggedInUser');
        window.location.href = 'sign.html';
    });
}