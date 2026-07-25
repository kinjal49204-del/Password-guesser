let secretPin = "";
let attempts = 10;

function generatePin(){

    secretPin = "";

    while(secretPin.length < 4){
        secretPin += Math.floor(Math.random()*10);
    }

    console.log(secretPin); // Remove later

    attempts = 10;

    document.getElementById("attempts").innerText = attempts;
    document.getElementById("message").innerHTML = "";
    document.getElementById("history").innerHTML = "";
    document.getElementById("guess").value = "";
    document.getElementById("guess").disabled = false;
    document.querySelector("button").disabled = false;
    document.getElementById("restart").style.display = "none";
}

function checkGuess(){

    const guess = document.getElementById("guess").value;

    if(guess.length != 4 || isNaN(guess)){
        alert("Enter a valid 4-digit PIN");
        return;
    }

    attempts--;

    document.getElementById("attempts").innerText = attempts;

    if(guess === secretPin){

        document.getElementById("message").innerHTML =
        "🎉 Congratulations! You cracked the PIN!";

        endGame();
        return;
    }

    let correctPosition = 0;
    let correctDigit = 0;

    let pinUsed = [false,false,false,false];
    let guessUsed = [false,false,false,false];

    // Correct position
    for(let i=0;i<4;i++){

        if(guess[i]===secretPin[i]){
            correctPosition++;
            pinUsed[i]=true;
            guessUsed[i]=true;
        }

    }

    // Correct digit wrong position
    for(let i=0;i<4;i++){

        if(guessUsed[i]) continue;

        for(let j=0;j<4;j++){

            if(pinUsed[j]) continue;

            if(guess[i]===secretPin[j]){
                correctDigit++;
                pinUsed[j]=true;
                break;
            }

        }

    }

    const history=document.getElementById("history");

    history.innerHTML += `
    <div class="history-item">
    Guess <b>${guess}</b><br>
    🟢 Correct Position: <b>${correctPosition}</b><br>
    🟡 Correct Digit: <b>${correctDigit}</b>
    </div>
    `;

    if(attempts===0){

        document.getElementById("message").innerHTML=
        `❌ Game Over!<br>The PIN was <b>${secretPin}</b>`;

        endGame();
    }

    document.getElementById("guess").value="";
}

function endGame(){

    document.getElementById("guess").disabled=true;

    document.querySelector("button").disabled=true;

    document.getElementById("restart").style.display="block";

}

function restartGame(){

    document.querySelector("button").disabled=false;

    generatePin();

}

generatePin();