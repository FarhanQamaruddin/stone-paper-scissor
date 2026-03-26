let userScore=0;
let compScore=0;


const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#com-score");
const genCompChoice = () =>{
    const options = ["rock" , "paper" , "scissor"];
    const randInd = Math.floor(Math.random()*3);
    return options[randInd];
}

const drawGame =()=>{
    msg.innerText = "Game was Draw. Try again";
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Lose. ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}
const playGame = (userChoice)=>{ 
        const compChoice = genCompChoice();
        console.log("comp choice =",compChoice); 
        
        if(userChoice === compChoice){
            drawGame();
        }else{
            let userWin = true;
            if(userChoice === "rock"){
                //scissor or paper
                userWin = compChoice === "paper" ? false : true;
            }else if(userChoice === "paper"){
                // rock or scissor
                userWin = compChoice === "scissor" ? false : true;
            }else{
                //rock or paper
                userWin = compScore === "rock" ? false : true;
            }
            showWinner(userWin, userChoice, compChoice);
        }
}
choices.forEach((choice)=>{
    // console.log(choice);
    choice.addEventListener("click",()=>{
       const userChoice=choice.getAttribute("id");
       playGame(userChoice);
    });
});

