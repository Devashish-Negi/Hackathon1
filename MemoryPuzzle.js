"use strict"

//Card Array

let cards = ['👾', '👾', '🤖', '🤖', '😈', '😈', '🐸', '🐸', '👻', '👻', '👽', '👽', '🤡', '🤡', '😀', '😀'];

let scores = JSON.parse(localStorage.getItem("scores"));

//Variables

let gameBoard = document.getElementById("game-board");
let restart = document.getElementById("restart");
let win = false;
let lockBoard = false;
let card1 = null;
let card2 = null;
let moves = 0;
let time = null;
let cardClicked = false;
let cardCount = 0;
let shuffleBase = 0;
let shuffleAdd = 7;
let isRunning = false;
let timeseconds = document.getElementById("time-seconds");
let timeminutes = document.getElementById("time-minutes");
let gamesPlayed = document.getElementById("games-played");
let gamesWon = document.getElementById("games-won");
let bestTime = document.getElementById("best-time");
let lowestMoves = document.getElementById("lowest-moves");

//Game Logic

shuffleCards();
addCards();


document.addEventListener("click", (event) => {

    if (event.target == restart) {
        console.log("Restart Clicked");
        isRunning = false;
        shuffleCards();
        clearCards();
        pauseTime();
        addCards();
        return;
    }

    if (event.target.classList.contains("card")) {

        if (lockBoard)
            return;

        cardClicked = true;

        //TimerLogic
        if (cardClicked) {
            gamesPlayed.innerText++;
            playTime();
            cardClicked = false;
        }

        if (event.target.textContent !== "❓") {
            return;
        }

        console.log("Card Clicked");
        event.target.textContent = event.target.value;
        cardCount++;
        if (cardCount === 1) {
            card1 = event.target;
        }

        else if (cardCount === 2) {
            card2 = event.target;
            moves++;
            document.getElementById("moves").innerHTML = `${moves}`;

            if (card1.value === card2.value) {
                console.log("Match Found");
                card1.style.backgroundColor = "green";
                card2.style.backgroundColor = "green";

                win = true;

                gameBoard.querySelectorAll(".card").forEach((card) => {
                    if (card.style.backgroundColor != "green")
                        win = false;
                });

                if (win) {
                    gamesWon.innerText++;
                    let seconds = Number(timeminutes.innerHTML) * 60 + Number(timeseconds.innerHTML);
                    if(seconds < Number(bestTime.innerText)){
                        bestTime.innerText = seconds;
                    }
                    if(moves < Number(lowestMoves.innerText)){
                        lowestMoves.innerText = moves;
                    }
                    let score = 1400 - moves * seconds;
                    if (score < 0) {
                        score = 0;
                    }
                    pauseTime();
                    if (score>1200) {
                        Swal.fire({
                            title: `SCORE:${score} ⭐⭐⭐⭐⭐`,
                            text: `Moves: ${moves}, Time: ${timeminutes.innerText}:${timeseconds.innerText}`,
                            icon: 'success', // types: 'success', 'error', 'warning', 'info', 'question'
                            confirmButtonText: 'Okay'
                        });
                    }
                    else if (score>1000) {
                        Swal.fire({
                            title: `SCORE:${score} ⭐⭐⭐⭐`,
                            text: `Moves: ${moves}, Time: ${timeminutes.innerText}:${timeseconds.innerText}`,
                            icon: 'success', // types: 'success', 'error', 'warning', 'info', 'question'
                            confirmButtonText: 'Okay'
                        });
                    }
                    else if (score>800) {
                        Swal.fire({
                            title: `SCORE:${score} ⭐⭐⭐`,
                            text: `Moves: ${moves}, Time: ${timeminutes.innerText}:${timeseconds.innerText}`,
                            icon: 'success', // types: 'success', 'error', 'warning', 'info', 'question'
                            confirmButtonText: 'Okay'
                        });
                    }
                    else if (score>600) {
                        Swal.fire({
                            title: `SCORE:${score} ⭐⭐`,
                            text: `Moves: ${moves}, Time: ${timeminutes.innerText}:${timeseconds.innerText}`,
                            icon: 'success', // types: 'success', 'error', 'warning', 'info', 'question'
                            confirmButtonText: 'Okay'
                        });
                    }
                    else if(score>400){
                        Swal.fire({
                            title: `SCORE:${score} ⭐`,
                            text: `Moves: ${moves}, Time: ${timeminutes.innerText}:${timeseconds.innerText}`,
                            icon: 'success', // types: 'success', 'error', 'warning', 'info', 'question'
                            confirmButtonText: 'Okay'
                        });
                    }
                    else{
                        Swal.fire({
                            title: `SCORE:${score} 🐷`,
                            text: `Moves: ${moves}, Time: ${timeminutes.innerText}:${timeseconds.innerText}`,
                            icon: 'success', // types: 'success', 'error', 'warning', 'info', 'question'
                            confirmButtonText: 'Okay'
                        });
                    }
                }

            }
            else {
                lockBoard = true;
                setTimeout(() => {
                    console.log("No Match");
                    card1.textContent = "❓";
                    card2.textContent = "❓";
                    gameBoard.querySelectorAll(".card").forEach((card) => {
                        lockBoard = false;
                    });
                }, 700);
            }
            cardCount = 0;
        }
    }
});

let object = {
    GP: "Number(gamesPlayed.innerText)",
    GW: "Number(gamesWon.innerText)",
    BT: "Number(bestTime.innerText)",
    LM: "Number(lowest.innerText)"
};
localStorage.setItem("scores",JSON.stringify(object));


//Functions

function addCards() {
    console.log("Adding Cards");
    for (let i = 0; i < cards.length; i++) {
        let card = document.createElement("div");
        card.classList.add("card");
        card.textContent = "❓";
        card.value = cards[i];
        gameBoard.append(card);
    }
}

function clearCards() {
    gameBoard.innerHTML = "";
    moves = 0;
    cardCount = 0;
    document.getElementById("moves").innerHTML = '0';
    document.getElementById("time-seconds").innerHTML = `00`;
    document.getElementById("time-minutes").innerHTML = `00`;
}

function shuffleCards() {
    let newCards = [];
    for (let i = 0; i < cards.length; i++) {
        newCards[i] = cards[shuffleBase];
        shuffleBase += shuffleAdd;
        if (shuffleBase > cards.length - 1) {
            shuffleBase -= cards.length;
        }
    }
    cards = newCards;
    console.log(newCards, shuffleAdd);
    if (shuffleAdd === 7)
        shuffleAdd = 13;
    else
        shuffleAdd = 7;
}

let intervalId = null;
function playTime() {
    let minutes = parseInt(timeminutes.innerText);
    let seconds = parseInt(timeseconds.innerText);

    if (isRunning == false) {
        intervalId = setInterval(() => {
            seconds++;
            if (seconds >= 60) {
                seconds = 0;
                minutes++;
            }
            timeminutes.innerText = minutes.toString().padStart(2, '0');
            timeseconds.innerText = seconds.toString().padStart(2, '0');
        }, 1000);
        isRunning = true;
    }
}

function pauseTime() {
    console.log("Pausing Time");
    clearInterval(intervalId);
}