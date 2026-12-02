
const music = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");

let musicPlaying = false;

// Switch between screens
function changeScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
}

// Open the birthday surprise
function openSurprise() {
    changeScreen("birthday");

    // Start music after the user clicks
    music.play().then(() => {
        musicPlaying = true;
        musicButton.textContent = "🎵 Music: ON";
    }).catch(() => {
        musicPlaying = false;
        musicButton.textContent = "🎵 Music: OFF";
    });
}

// Show birthday message
function showMessage() {
    changeScreen("message");
}

// Show final surprise
function showFinal() {
    changeScreen("final");
}

// Restart the surprise
function restart() {
    changeScreen("welcome");
}

// Play or pause music
function toggleMusic() {
    if (musicPlaying) {
        music.pause();
        musicPlaying = false;
        musicButton.textContent = "🎵 Music: OFF";
    } else {
        music.play().then(() => {
            musicPlaying = true;
            musicButton.textContent = "🎵 Music: ON";
        }).catch(() => {
            alert("Please check your music file!");
        });
    }
}

// Floating hearts
const heartContainer = document.getElementById("hearts");

function createHeart() {
    const heart = document.createElement("div");

    heart.classList.add("heart");

    const decorations = ["💗", "💕", "💖", "🌸", "✨"];

    heart.textContent =
        decorations[Math.floor(Math.random() * decorations.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 700);
