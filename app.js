let boxes= document.querySelectorAll(".box");
let reset= document.querySelector("#reset");

let turnO=true;

const winningCombinations=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],    
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO){
            box.innerText = "O";
            turnO = false;

        }
        else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled=true;
        checkWinner();

    });
});

function checkWinner() {
    let winner = null;
    winningCombinations.forEach((combination) => {
        const [a, b, c] = combination;
        if (boxes[a].innerText && boxes[a].innerText === boxes[b].innerText && boxes[a].innerText === boxes[c].innerText) {
            winner = boxes[a].innerText;
        }
    });
    if (winner) {
        alert(`Player ${winner} is winner!`);
        boxes.forEach((box) => {
            box.disabled = true;
        });
    } else if ([...boxes].every(box => box.innerText)) {
        alert("It's a draw!");
    }
}

reset.addEventListener("click", () => {
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
    turnO = true;
});


