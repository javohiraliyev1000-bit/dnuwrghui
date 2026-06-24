const hh = document.getElementById("hh");
const mm = document.getElementById("mm");
const ss = document.getElementById("ss");

const hoursText = document.getElementById("hours");
const minutesText = document.getElementById("minutes");
const secondsText = document.getElementById("seconds");

const circumference = 503;

function updateClock() {
    const now = new Date();

    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    hoursText.innerHTML = String(h).padStart(2, "0");
    minutesText.innerHTML = String(m).padStart(2, "0");
    secondsText.innerHTML = String(s).padStart(2, "0");

    hh.style.strokeDashoffset =
        circumference - (circumference * h) / 24;

    mm.style.strokeDashoffset =
        circumference - (circumference * m) / 60;

    ss.style.strokeDashoffset =
        circumference - (circumference * s) / 60;
}

updateClock();
setInterval(updateClock, 1000);