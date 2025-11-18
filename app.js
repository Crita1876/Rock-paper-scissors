const choices=['rock','paper','scissors'];
let player =document.getElementById("playerDisplay");
let computer= document.getElementById("computerDisplay");
let resultDisplay=document.getElementById("result");
let playerScoreDisplay=document.getElementById("playerScoreDisplay");
let computerScoreDisplay=document.getElementById("computerScoreDisplay");
let playerscore=0;
let computerscore=0;

function playGame(playerChoice)
{
    let result="";
    const computerChoice = choices[Math.floor(Math.random()*3)];
    if(playerChoice===computerChoice)
    {
        result="IT'S A TIE";
    }else{
    if (playerChoice === "rock")
        result= computerChoice==='scissors'? 'YOU WIN!' : 'YOU LOSE!';
    if (playerChoice === "paper")
        result= computerChoice==='rock'? 'YOU WIN!' : 'YOU LOSE!';
    if (playerChoice === "scissors")
        result= computerChoice==='paper'? 'YOU WIN!' : 'YOU LOSE!';
    }
    player.textContent=`PLAYER: ${playerChoice}`;
    computer.textContent=`COMPUTER: ${computerChoice}`;
    resultDisplay.textContent=result;
    resultDisplay.classList.remove('green');
    resultDisplay.classList.remove('red');
    switch(result)
    {
        case 'YOU WIN!':
            resultDisplay.classList.add('green');
            playerscore+=1;
            playerScoreDisplay.textContent=playerscore;
            break;
        case 'YOU LOSE!':
            resultDisplay.classList.add('red');
            computerscore+=1;
            computerScoreDisplay.textContent=computerscore;
            break;
    }
}
