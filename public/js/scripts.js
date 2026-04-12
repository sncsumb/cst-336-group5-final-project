// For navigation
document.querySelectorAll('nav a').forEach(link => {
    if (link.href == window.location.href) {
        link.classList.add('active');
    }
});

// For registration validation
const regForm = document.getElementById('regForm');
if (regForm) {
    regForm.addEventListener('submit', function(e) {
        const pass = document.getElementById('password').value;
        const retype = document.getElementById('retypePassword').value;
        const jsErrorDiv = document.getElementById('js-register-error');

        if (pass !== retype) {
            e.preventDefault();
            
            jsErrorDiv.innerText = "Passwords do not match!";
            jsErrorDiv.style.display = "block";
            
            jsErrorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            jsErrorDiv.style.display = "none";
        }
    });
}