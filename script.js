function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "Lin Pyae Aung" && password === "171101") {
        document.getElementById("loginBox").classList.add("hidden");
        document.getElementById("questionBox").classList.remove("hidden");
    } else {
        document.getElementById("message").innerText = "Wrong username or password";
    }
}

function answerYes() {
    alert("Yay! ❤️");
}

function answerNo() {
    document.getElementById("questionBox").classList.add("hidden");
    document.getElementById("reasonBox").classList.remove("hidden");
}

function submitReason() {
    let reason = document.getElementById("reason").value;
    alert("Reason submitted: " + reason);
}