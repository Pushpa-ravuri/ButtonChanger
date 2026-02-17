const btn = document.getElementById("colorBtn");
btn.addEventListener("click", function () {
    const colors = ["red", "blue", "green", "orange", "purple", "pink","yellow"];
    const randomIndex = Math.floor(Math.random() * colors.length);
    btn.style.backgroundColor = colors[randomIndex];
});
