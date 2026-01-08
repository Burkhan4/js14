const btn = document.querySelector(".tukishBtn");
const suv = document.querySelector(".suv");

btn.addEventListener("click", () => {
    suv.style.transform = "rotate(-20deg)";

    setTimeout(() => {
        suv.style.transform = "rotate(0deg)";
    }, 1500);
});
