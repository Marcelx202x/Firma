document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    let formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {
        formMessage.textContent = "Wypełnij wszystkie pola!";
        formMessage.style.color = "red";
    } else {
        formMessage.textContent = "Wiadomość wysłana!";
        formMessage.style.color = "green";
    }
});
