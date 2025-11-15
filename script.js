
function updateCountdown() {
    const target = new Date("2025-11-27T09:00:00Z").getTime();
    const now = Date.now();
    let diff = target - now;
    if (diff < 0) diff = 0;

    document.getElementById("days").textContent = Math.floor(diff / (1000*60*60*24));
    document.getElementById("hours").textContent = Math.floor((diff / (1000*60*60)) % 24);
    document.getElementById("minutes").textContent = Math.floor((diff / (1000*60)) % 60);
    document.getElementById("seconds").textContent = Math.floor((diff / 1000) % 60);
}

setInterval(updateCountdown, 1000);
updateCountdown();
