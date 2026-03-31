// DARK MODE
const btn = document.getElementById('dark-mode-toggle');

btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');

    if (document.body.classList.contains('dark-theme')) {
        btn.innerText = "☀️ Light";
    } else {
        btn.innerText = "🌙 Dark";
    }
});

// COUNTER
const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
    const update = () => {
        const target = +counter.getAttribute('data-target');
        const current = +counter.innerText;
        const increment = target / 100;

        if (current < target) {
            counter.innerText = Math.ceil(current + increment);
            setTimeout(update, 20);
        } else {
            counter.innerText = target + "+";
        }
    };
    update();
});