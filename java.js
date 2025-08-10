
const ramzanStartDate = new Date('2026-02-17T00:00:00').getTime();


const countdownInterval = setInterval(() => {
    const now = new Date().getTime();
    const timeRemaining = ramzanStartDate - now;

    if (timeRemaining <= 0) {
        clearInterval(countdownInterval);
        document.querySelector(".countdown").innerHTML = `<h2>Ramzan has started!</h2>`;
        return;
    }

    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

    // Update HTML
    document.getElementById('days').innerText = days;
    document.getElementById('hours').innerText = hours;
    document.getElementById('minutes').innerText = minutes;
    document.getElementById('seconds').innerText = seconds;
}, 1000);