const startBtn = document.querySelector(".poyga > button");
const car1 = document.querySelector(".mashina_1");
const car2 = document.querySelector(".mashina_2");

startBtn.addEventListener("click", () => {
    car1.style.left = "0px";
    car2.style.left = "0px";

    const finish = 1350;

    const speed1 = Math.random() * 2 + 2;
    const speed2 = Math.random() * 2 + 2;

    car1.style.transition = `left ${speed1}s linear`;
    car2.style.transition = `left ${speed2}s linear`;

    setTimeout(() => {
        car1.style.left = finish + "px";
        car2.style.left = finish + "px";
       }, 100);
});
