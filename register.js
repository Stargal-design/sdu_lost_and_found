// ======= Local Storage Key =======
const USERS_KEY = 'sdu_users';

// ======= Helpers =======
function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// ======= Registration =======
const registerBtn = document.querySelector('.container3 a'); // the 'Create Account' link

registerBtn.addEventListener('click', function(e) {
    e.preventDefault(); // prevent link navigation

    // Grab input values
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const matNo = document.getElementById('matNo').value.trim();
    const phone = document.getElementById('phoneNumber').value.trim();
    const password = document.getElementById('password').value;
    const agree = document.getElementById('agree').checked;

    // Validation
    if (!firstName || !lastName || !matNo || !phone || !password) {
        alert('Please fill all fields.');
        return;
    }

    if (password.length < 8) {
        alert('Password must be at least 8 characters.');
        return;
    }

    if (!agree) {
        alert('You must agree to Terms & Privacy Policy.');
        return;
    }

    // Check if matNo or phone already exists
    const users = getUsers();
    if (users.find(user => user.matNo === matNo)) {
        alert('This Mat_No or Staff ID is already registered.');
        return;
    }

    // Save user
    users.push({ firstName, lastName, matNo, phone, password });
    saveUsers(users);

    alert('Registration successful! You can now log in.');
    // Reset form
    document.querySelector('.form').reset();

    // Redirect to login
    window.location.href = 'sign.html';
});