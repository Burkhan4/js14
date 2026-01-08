function updateClock() {
    const now = new Date();

    const uzTime = new Date(
        now.toLocaleString("en-US", { timeZone: "Asia/Tashkent" })
    );

    let hours = uzTime.getHours().toString().padStart(2, "0");
    let minutes = uzTime.getMinutes().toString().padStart(2, "0");
    let seconds = uzTime.getSeconds().toString().padStart(2, "0");

    document.getElementById("clock").textContent =
        `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000);
updateClock();
