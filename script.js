function changeText() {
    document.getElementById("message").innerHTML =
        "🔥 Button click chesav mowa! JavaScript working!";
}

function changeBg() {
    document.body.style.backgroundColor = "#d1f2eb";
}

function hoverMsg() {
    alert("Hover detect chesam mowa 😎");
}
// Form validation
document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault(); // page reload avvakunda
    var name = document.getElementById("nameInput").value;
    if (name === "") {
        alert("⚠️ Please enter your name, mowa!");
    } else {
        alert("Hello " + name + "! Welcome 😎");
    }
});
// Dark Mode toggle
function toggleDarkMode() {
    var body = document.body;
    body.classList.toggle("dark-mode");
}
// Counter App
var counter = 0;
function increaseCounter() {
    counter++;
    document.getElementById("counterValue").innerText = counter;
}
