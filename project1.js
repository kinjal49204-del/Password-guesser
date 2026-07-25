let secretPin;
let attempts;

function startGame() {
    secretPin = Math.floor(Math.random() * 9000) + 1000;
    attempts = 10;

    document.getElementById("attempts").textContent = attempts;
    document.getElementById("message").textContent = "";
    document.getElementById("guess").value = "";
    document.getElementById("guess").disabled = false;
    document.querySelector("button").disabled = false;
    document.getElementById("restart").style.display = "none";

    console.log("Secret PIN:", secretPin); // Remove this line for a real game
}

function checkGuess() {

    const guess = Number(document.getElementById("guess").value);

    if (guess < 1000 || guess > 9999 || isNaN(guess)) {
        alert("Please enter a valid 4-digit PIN.");
        return;
    }

    attempts--;
    document.getElementById("attempts").textContent = attempts;

    if (guess === secretPin) {
        document.getElementById("message").innerHTML =
            "🎉 Correct! You guessed the PIN!";
        endGame();
    }
    else if (guess < secretPin) {
        document.getElementById("message").innerHTML =
            "📉 Too Low!";
    }
    else {
        document.getElementById("message").innerHTML =
            "📈 Too High!";
    }

    if (attempts === 0 && guess !== secretPin) {
        document.getElementById("message").innerHTML =
            `❌ Game Over!<br>The PIN was <b>${secretPin}</b>`;
        endGame();
    }

    document.getElementById("guess").value = "";
}

function endGame() {
    document.getElementById("guess").disabled = true;
    document.querySelector("button").disabled = true;
    document.getElementById("restart").style.display = "block";
}

function restartGame() {
    document.querySelector("button").disabled = false;
    startGame();
}

startGame();