
function getComputerChoice() {
  random = (Math.floor(Math.random() * 3) + 1);
   if (random === 1) {
    return 'rock'
  } else if (random === 2) {
    return 'paper';
  } else {
    return('scissors');
  }  
}


function getHumanChoice() {
//  input = prompt('Type rock, paper, or scissors!').toLowerCase();
//  if (input === 'rock') {
//   return 'rock';
//  } else if (input === 'paper') {
//   return 'paper';
//  } else if (input === 'scissors') {
//   return 'scissors'
//  }
}

 humanScore = 0;
 computerScore = 0;

// function playGame() {


  const humanSelection = getHumanChoice();
  const computerSelection = getComputerChoice();

  playRound(humanSelection, computerSelection);


  function playRound(humanChoice, computerChoice) {
    if (computerScore === 5 || humanScore === 5) {
    return; // stop doing anything if game is already over
  }

  if (computerChoice === 'rock') {
    if (humanChoice === 'rock') {
      console.log("It's a Tie try again!")
    } else if (humanChoice === 'paper') {
      console.log('You chose Paper, Computer chose Rock You lose rock beat paper!');
      computerScore += 1 ;
    } else if (humanChoice === 'scissors') {
      console.log('You chose Scissors, Computer chose Rock, You lose rock beat scissors!')
      computerScore += 1;
    }
  } else if (computerChoice === 'paper') {
    if (humanChoice === 'paper') {
      console.log("It's a Tie try again!")
    } else if (humanChoice === 'rock') {
      console.log('You chose Rock, Computer Chose Paper, You win, rock beat paper!')
      humanScore += 1;
    } else if (humanChoice === 'scissors') {
      console.log('You chose Scissors, Computer chose paper, You win scissors beat paper!')
      humanScore +=1 ;
    }
  } else if (computerChoice === 'scissors') {
    if (humanChoice === 'scissors') {
      console.log("It's a Tie try again!")
    } else if (humanChoice === 'rock') {
      console.log('You chose Rock, computer chose Scissors, You win rock beat scissors!')
      humanScore += 1;
    } else if (humanChoice === 'paper') {
      console.log('You chose paper, Computer chose Scissors, You lose scissors beat paper!')
      computerScore += 1;
    }
  }
}

 
// }


// playGame()
// playGame()
// playGame()
// playGame()
// playGame()

// adding an event listener to the buttons we created and we will be using the foreach to loop through

let buttons = document.querySelector('#buttons');
buttons.addEventListener('click', (event) => {
  let target = event.target;

    switch(target.id) {
      case 'rock-btn':
        playRound('rock',getComputerChoice());
        break;

      case 'paper-btn':
        playRound('paper',getComputerChoice());
        break;

      case 'scissors-btn':
        playRound('scissors',getComputerChoice());
        
    }

    console.log(`computer had ${computerScore} point`);
    console.log(`you had ${humanScore} point`);

    const para = document.querySelector('#display-results-for-computer');
    para.textContent = `Computer: ${computerScore}`;

    const para2 = document.querySelector('#display-results-for-human');
    para2.textContent = `Human: ${humanScore}`;

    const para3 = document.querySelector('#announce-winner');
    
    if (computerScore === 5) {
      para3.textContent = 'You lose, Game Over, try again next time';
      return;
    } else if (humanScore === 5) {
      para3.textContent = 'You won Game Over';
      return;
    };


    
      

  
});

// adding a DOM node to display result






if (computerScore > humanScore) {
  console.log("Sorry, Computer win!");

} else if (computerScore === humanScore) {
  alert("Click a button to make a move!");
} else {
  console.log("You lost computer won the game!");
}

 







 
 








