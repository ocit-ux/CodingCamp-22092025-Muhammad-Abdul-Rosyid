function updateCurrentTime() {
    const currentTimeEl = document.getElementById('currentTime');
    if (!currentTimeEl) return;

    const now = new Date();
    currentTimeEl.textContent = now.toString();
}

setInterval(updateCurrentTime, 1000);
updateCurrentTime();


const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = contactForm.name.value.trim();
    const birthdate = contactForm.birthdate.value;
    const gender = contactForm.gender.value;
    const message = contactForm.message.value.trim();

    
    document.getElementById('displayName').textContent = name || '-';
    document.getElementById('displayBirthdate').textContent = birthdate || '-';
    document.getElementById('displayGender').textContent = gender || '-';
    document.getElementById('displayMessage').textContent = message || '-';
    
    contactForm.reset();
});