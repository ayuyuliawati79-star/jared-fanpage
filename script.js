const text = "Jared Alexander Reyes Peña";
let index = 0;

function typingEffect() {
    const typingElement = document.getElementById("typing");

    if (!typingElement) return;

    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typingEffect, 120);
    }
}

function toggleMusic() {
    const music = document.getElementById("music");

    if (!music) return;

    music.muted = false;
    music.volume = 1;

    if (music.paused) {
        const playPromise = music.play();

        if (playPromise !== undefined) {
            playPromise.catch(() => {
                alert("Klik sekali lagi untuk mengaktifkan audio");
            });
        }
    } else {
        music.pause();
    }
}

window.addEventListener("load", () => {
    typingEffect();
});

const messageForm = document.getElementById("messageForm");
const messageList = document.getElementById("messageList");

let messages = JSON.parse(
    localStorage.getItem("jaredMessages") || "[]"
);

function showMessages() {
    messageList.innerHTML = "";

    messages.forEach(message => {
        const card = document.createElement("div");
        card.className = "message-card";

        const name = document.createElement("strong");
        name.textContent = message.name;

        const content = document.createElement("p");
        content.textContent = message.text;

        card.appendChild(name);
        card.appendChild(content);

        messageList.appendChild(card);
    });
}

messageForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("senderName").value.trim();
    const text = document.getElementById("senderMessage").value.trim();

    if (!name || !text) return;

    messages.unshift({ name, text });

    localStorage.setItem(
        "jaredMessages",
        JSON.stringify(messages)
    );

    showMessages();
    messageForm.reset();
});

showMessages();
