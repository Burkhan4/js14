const sk = document.querySelector(".sekundomer > p");
const skBtn = document.querySelector(".sk-btn");
const skStopBtn = document.querySelector(".sk-stop-btn");

console.log(skBtn);

skBtn.textContent = "Start";
let id = null;
let isRunning = false;

skBtn.addEventListener("click", () => {
    if (isRunning) return;

    isRunning = true;

    id = setInterval(() => {
        sk.textContent++;
    }, 100)
});

skStopBtn.addEventListener("click", () => {
    clearInterval(id)
    isRunning = false;
})
