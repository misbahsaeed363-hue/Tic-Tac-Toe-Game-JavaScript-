let button = document.querySelectorAll(".btn");
let resetBtn = document.querySelector("#resetBtn");
let winner = document.querySelector(".show_winner");
let msg = document.querySelector("h1");
let turn0 = true;
const winPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]
function resetGame() {
    turn0 = true;
    for (let box of button) {
        box.innerText = "";
        box.disabled = false;
    }
}
function newGame() {
    turn0 = true;
    for (let box of button) {
        box.innerText = "";
        box.disabled = false;
    }
    winner.classList.add("hide");

}
button.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn0) {
            box.innerText = "O";
            turn0 = false;
            box.style.color = "#c8bfc7";

        } else {
            box.innerText = "X";
            turn0 = true;
        }
        box.disabled = true;
        checkWinner();
        drawCond();
    })
})
const checkWinner = () => {
    for (let pattern of winPattern) {
        let val1 = button[pattern[0]].innerText;
        let val2 = button[pattern[1]].innerText;
        let val3 = button[pattern[2]].innerText;
        if (val1 != "" && val2 != "" && val3 != "") {
            if (val1 === val2 && val2 === val3) {
                showWinner(val1);
                stopGame();
            }
        }
    }
}
const stopGame = () => {
    for (let box of button) {
        box.disabled = true;
    }
}
const showWinner = (Wingame) => {
    winner.classList.remove("hide");
    msg.innerText = `Winner is ${Wingame}`;
}

const drawCond = () => {
    let count = 0;
    for (let box of button) {
        if (box.innerText !== "") {
            count++;
        }
    }

    if (count === 9) {
        winner.classList.remove("hide");
        msg.innerText = "Match Draw!";
    }
}
