import './style.css'

const targetDate = new Date('January 30, 2026 00:00:00').getTime();

const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        document.getElementById('countdown').innerHTML = "<h2>We're Live!</h2>";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update the DOM
    document.getElementById('days').innerText = String(days).padStart(2, '0');
    document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
};

// Update every second
setInterval(updateCountdown, 1000);

// Initial call
updateCountdown();

// Subscription form handling (UX feedback)
const form = document.getElementById('subscribe-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email-input').value;
    const button = form.querySelector('button');
    const originalText = button.innerText;
    
    button.innerText = 'Subscribed!';
    button.style.background = '#00e5ff';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerText = originalText;
        button.style.background = '';
        button.disabled = false;
        form.reset();
    }, 3000);
    
    console.log(`Subscribed with: ${email}`);
});
