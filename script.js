// Typing Effect
const text = ["Full Stack Developer", "Python Developer", "AI Enthusiast"];
let i = 0;
let j = 0;
let currentText = "";
let isDeleting = false;

function type() {
    document.querySelector(".typing").textContent = currentText;

    if (!isDeleting && j <= text[i].length) {
        currentText = text[i].substring(0, j++);
    } else if (isDeleting && j >= 0) {
        currentText = text[i].substring(0, j--);
    }

    if (j == text[i].length) isDeleting = true;
    if (j == 0) {
        isDeleting = false;
        i = (i + 1) % text.length;
    }

    setTimeout(type, isDeleting ? 60 : 120);
}

type();


// Contact Form Alert
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Message sent successfully!");
});