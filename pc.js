let tossbtn=document.querySelector('.toss-btn');
let htbtns=document.querySelectorAll('.ht-btn');
let tossresult=document.querySelector('.toss-result');
let msg1=document.querySelector('.play-first');
let bbbtns=document.querySelectorAll('.bb-btn');
let pfrst=document.querySelector('.play-first-result');
let playbtn=document.querySelector('.play-btn');
let batbowl=document.querySelector('.bat-bowl');
let scoreboards=document.querySelectorAll('.scoreboard');
let outmsg=document.querySelector('.out-msg');
let container=document.querySelector('.container');
let pboxes=document.querySelectorAll('.pbox');
let cboxes=document.querySelectorAll('.cbox');
let finalmsgcontainer=document.querySelector('.msg-container');
let finalmsg=document.querySelectorAll('.msg');
let restartbtn=document.querySelector('.restart');
let newbtn=document.querySelector('#new-btn');
let changeplayerbtn=document.querySelector('#player-btn');
let activeTimeouts = [];

let tmp = "";
let player = "";
let  pchoice = "", cchoice = "";
const declarePlayer = () => {
    player = prompt("Enter your name:");
    player = player.toUpperCase();
}

declarePlayer();

let tossResult = "";
const toss = () => {
    console.log("toss btn pressed");
    tossbtn.classList.add('hide');
    htbtns.forEach((btn) => {
        btn.classList.remove('hide');
        console.log("ht buttons shown");
    });
   
};

tossbtn.addEventListener('click', toss);

const play = () => {
    console.log("play btn pressed");
    playbtn.classList.add('hide');
    pfrst.classList.add('hide');
    msg1.classList.add('hide');
    tossresult.classList.add('hide');
    batbowl.classList.remove('hide');
    scoreboards.forEach((board) => {
        board.classList.remove('hide');
    });
    console.log("scoreboards shown");
    container.classList.remove('hide');
    console.log("game container shown");
    restartbtn.classList.remove('hide');
}

playbtn.addEventListener('click', play);

const win = () => {
    container.classList.add('hide');
    finalmsgcontainer.classList.remove('hide');
    scoreboards.forEach((board) => {
        board.classList.add('hide');
    });
    batbowl.classList.add('hide');
    outmsg.classList.add('hide');
    restartbtn.classList.add('hide');
}

let batting2_score = 0;
const batting2 = (event) => {
    const playerRun = parseInt(event.target.textContent);
    const computerRun = Math.floor(Math.random() * 6) + 1;
    const combox = cboxes[computerRun - 1];
    if (playerRun === computerRun) {
        event.target.classList.add('out-highlight');
        combox.classList.add('out-highlight');
        setTimeout(() => {
            event.target.classList.remove('out-highlight');
            combox.classList.remove('out-highlight');
        }, 500);
    } else {
        event.target.classList.add('highlight');
        combox.classList.add('computer-highlight');
        setTimeout(() => {
            event.target.classList.remove('highlight');
            combox.classList.remove('computer-highlight');
        }, 500);
    }
    if (playerRun === computerRun) {
        pboxes.forEach((box) => {
            box.disabled = true;
        });
        console.log("computer wins!");
        outmsg.classList.remove('hide');
        outmsg.textContent = `OUT! You scored ${batting2_score} runs!`;
        console.log("OUT!");
        const timeoutId = setTimeout(() => {
            win();
            finalmsg[0].textContent = `Player Score: ${batting2_score}`;
            finalmsg[1].textContent = `Computer Score: ${bowling1_score}`;
            finalmsg[2].textContent = "COMPUTER WINS THE GAME!!!";
        }, 1000);
        activeTimeouts.push(timeoutId);
    } else {
        batting2_score = batting2_score + playerRun;
        scoreboards[0].textContent = `Player Score: ${batting2_score}`;
        console.log(`You scored ${batting2_score} runs!`);
    }
    if (batting2_score > bowling1_score) {
        pboxes.forEach((box) => {
            box.disabled = true;
        });
        console.log("You win!");
        const timeoutId = setTimeout(() => {
            win();
            finalmsg[0].textContent = `Player Score: ${batting2_score}`;
            finalmsg[1].textContent = `Computer Score: ${bowling1_score}`;
            finalmsg[2].textContent = "YOU WIN THE GAME!!!";
        }, 1000);
        activeTimeouts.push(timeoutId);
    }
    else if (batting2_score === bowling1_score) {
        // check if all boxes are disabled (innings finished)
        const allDisabled = Array.from(pboxes).every(box => box.disabled);
        if (allDisabled) {
            console.log("It's a tie!");
            const timeoutId = setTimeout(() => {
                win();
                finalmsg[0].textContent = `Player Score: ${batting2_score}`;
                finalmsg[1].textContent = `Computer Score: ${bowling1_score}`;
                finalmsg[2].textContent = "COMPUTER WINS THE GAME!!!";
            }, 1000);
            activeTimeouts.push(timeoutId);
        }
    }
}

let bowling2_score = 0;
const bowling2 = (event) => {
    const playerRun = parseInt(event.target.textContent);
    const computerRun = Math.floor(Math.random() * 6) + 1;
    const combox = cboxes[computerRun - 1];
    if (playerRun === computerRun) {
        event.target.classList.add('out-highlight');
        combox.classList.add('out-highlight');
        setTimeout(() => {
            event.target.classList.remove('out-highlight');
            combox.classList.remove('out-highlight');
        }, 500);
    } else {
        event.target.classList.add('computer-highlight');
        combox.classList.add('highlight');
        setTimeout(() => {
            event.target.classList.remove('computer-highlight');
            combox.classList.remove('highlight');
        }, 500);
    }
    if (playerRun === computerRun) {
        console.log("OUT!");
        pboxes.forEach((box) => {
            box.disabled = true;
        });
         outmsg.classList.remove('hide');
         console.log("player wins");
        outmsg.textContent = `OUT! Computer scored ${bowling2_score} runs!`;
        const timeoutId = setTimeout(() => {
            win();
            finalmsg[0].textContent = `Player Score: ${batting1_score}`;
            finalmsg[1].textContent = `Computer Score: ${bowling2_score}`;
            finalmsg[2].textContent = "YOU WIN THE GAME!!!";
        }, 1000);
        activeTimeouts.push(timeoutId);
    } else {
        bowling2_score = bowling2_score + computerRun;
        scoreboards[1].textContent = `Computer Score: ${bowling2_score}`;
        console.log(`Computer pressed ${computerRun} runs!`);
        console.log(`Computer scored ${bowling2_score} runs!`);
    }
    if (bowling2_score > batting1_score) {
        pboxes.forEach((box) => {
            box.disabled = true;
        });
        console.log("Computer wins!");
        const timeoutId = setTimeout(() => {
            win();
            finalmsg[0].textContent = `Player Score: ${batting1_score}`;
            finalmsg[1].textContent = `Computer Score: ${bowling2_score}`;
            finalmsg[2].textContent = "COMPUTER WINS THE GAME!!!";
        }, 1000);
        activeTimeouts.push(timeoutId);
    }
    else if (batting1_score === bowling2_score) {
        // check if all boxes are disabled (innings finished)
        const allDisabled = Array.from(pboxes).every(box => box.disabled);
        if (allDisabled) {
            console.log("It's a tie!");
            const timeoutId = setTimeout(() => {
                win();
                finalmsg[0].textContent = `Player Score: ${batting1_score}`;
                finalmsg[1].textContent = `Computer Score: ${bowling2_score}`;
                finalmsg[2].textContent = "IT'S A TIE!";
            }, 1000);
            activeTimeouts.push(timeoutId);
        }
    }
}

let batting1_score = 0;
const batting = (event) => {
    const playerRun = parseInt(event.target.textContent);
    const computerRun = Math.floor(Math.random() * 6) + 1;
    const combox = cboxes[computerRun - 1];
     if (playerRun === computerRun) {
        event.target.classList.add('out-highlight');
        combox.classList.add('out-highlight');
        setTimeout(() => {
            event.target.classList.remove('out-highlight');
            combox.classList.remove('out-highlight');
        }, 500);
    } else {
        event.target.classList.add('highlight');
        combox.classList.add('computer-highlight');
        setTimeout(() => {
            event.target.classList.remove('highlight');
            combox.classList.remove('computer-highlight');
        }, 500);
    }
    if (playerRun === computerRun) {
        pboxes.forEach((box) => {
            box.disabled = true;
        });
        outmsg.classList.remove('hide');
        outmsg.textContent = `OUT! You scored ${batting1_score} runs! Computer will bat now.`;
        console.log("OUT!");
        const timeoutId = setTimeout(() => {
            outmsg.textContent = "Computer will bat now. Get ready to bowl!";
            pboxes.forEach((box) => {
            box.disabled = false;
            box.removeEventListener('click', batting);
            box.addEventListener('click', bowling2);
            batbowl.textContent = `BATTING: COMPUTER   ||   BOWLING: ${player}`;
            console.log("Bowling listeners attached for second innings"); 
            });
        }, 2000);
        activeTimeouts.push(timeoutId);
    } else {
        batting1_score = batting1_score + playerRun;
        scoreboards[0].textContent = `Player Score: ${batting1_score}`;
        console.log(`You scored ${batting1_score} runs!`);
    }
}

let bowling1_score = 0;
const bowling = (event) => {
    const playerRun = parseInt(event.target.textContent);
    const computerRun = Math.floor(Math.random() * 6) + 1;
    const combox = cboxes[computerRun - 1];
     if (playerRun === computerRun) {
        event.target.classList.add('out-highlight');
        combox.classList.add('out-highlight');
        setTimeout(() => {
            event.target.classList.remove('out-highlight');
            combox.classList.remove('out-highlight');
        }, 500);
    } else {
        event.target.classList.add('computer-highlight');
        combox.classList.add('highlight');
        setTimeout(() => {
            event.target.classList.remove('computer-highlight');
            combox.classList.remove('highlight');
        }, 500);
    }
    if (playerRun === computerRun) {
        console.log("OUT!");
        pboxes.forEach((box) => {
            box.disabled = true;
        });
        outmsg.classList.remove('hide');
        outmsg.textContent = `OUT! Computer scored ${bowling1_score} runs! You will bat now.`;
        const timeoutId = setTimeout(() => {
            outmsg.textContent = "Computer will bowl now. Get ready to bat!";
            pboxes.forEach((box) => {
                box.disabled = false;
                box.removeEventListener('click', bowling);
                box.addEventListener('click', batting2);
                batbowl.textContent = `BATTING: ${player}   ||   BOWLING: COMPUTER`;
                console.log("Batting listeners attached for second innings"); 
            });
        }, 2000);
        activeTimeouts.push(timeoutId);
    } else {
        bowling1_score = bowling1_score + computerRun;
        scoreboards[1].textContent = `Computer Score: ${bowling1_score}`;
        console.log(`Computer pressed ${computerRun} runs!`);
        console.log(`Computer scored ${bowling1_score} runs!`);
    }
}

const headTail = (event) => {
    const playerChoice = event.target.textContent;
    htbtns.forEach((btn) => {
        btn.classList.add('hide');
        console.log("ht buttons hidden");
    });
    tossResult = Math.random() < 0.5 ? 'HEADS' : 'TAILS'; 
    if (playerChoice === tossResult) {
        tossresult.classList.remove('hide');
        tossresult.textContent = `Congratulations ${player}! You won the toss!`;
        msg1.classList.remove('hide');
        msg1.textContent = "YOU CAN CHOOSE TO::";
        bbbtns.forEach((btn) => {
            btn.classList.remove('hide');
        });

        console.log("Player won the toss");
    } else {
        tossresult.classList.remove('hide');
        tossresult.textContent = `Sorry ${player}, you lost the toss. Computer won!`;
        msg1.classList.remove('hide');
        msg1.textContent = "Computer will choose first.";
        pfrst.classList.remove('hide');
        tmp = Math.random() < 0.5 ? 'BOWL' : 'BAT';
        pfrst.textContent = `COMPUTER WILL ${tmp} FIRST. YOU WILL ${tmp === 'BOWL' ? 'BAT' : 'BOWL'} FIRST.`;
        if (tmp === 'BOWL') {
             batbowl.textContent = `BATTING: ${player}   ||    BOWLING: COMPUTER`;
            pboxes.forEach((box) => {
            box.addEventListener('click', batting);
            console.log("Batting listeners attached");});
        } else {
            batbowl.textContent = `BATTING: COMPUTER   ||   BOWLING: ${player}`;
            pboxes.forEach((box) => {
            box.addEventListener('click', bowling);
            console.log("Bowling listeners attached");
            });
        }
        playbtn.classList.remove('hide');
        console.log("Player lost the toss");
    }
}

htbtns.forEach((btn) => {
    btn.addEventListener('click', headTail);
});

const bb = (event) => {
    const playerChoice = event.target.textContent;
    pchoice = playerChoice;
    bbbtns.forEach((btn) => {
        btn.classList.add('hide');
    });
    msg1.classList.add('hide');
    cchoice = pchoice === 'BAT' ? 'BOWL' : 'BAT';
    pfrst.classList.remove('hide');
    pfrst.textContent = `YOU WILL ${pchoice} FIRST. COMPUTER WILL ${cchoice} FIRST.`;
    if (pchoice === 'BAT') {
        batbowl.textContent = `BATTING: ${player}   ||    BOWLING: COMPUTER`;

        // attach batting listeners here
        pboxes.forEach((box) => {
            box.addEventListener('click', batting);
        });

    } else {
        batbowl.textContent = `BATTING: COMPUTER   ||   BOWLING: ${player}`;

        // attach bowling listeners here
        pboxes.forEach((box) => {
            box.addEventListener('click', bowling);
            console.log("Bowling listeners attached");
        });
    }
    playbtn.classList.remove('hide');
    console.log(`Player chose to ${pchoice}`);
    console.log(`Computer will ${cchoice}`);
};
bbbtns.forEach((btn) => {
    btn.addEventListener('click', bb);
});

const reset = () => {
    activeTimeouts.forEach(id => clearTimeout(id));
    activeTimeouts = [];
    restartbtn.classList.add('hide');
    scoreboards.forEach((board, index) => {
        board.classList.add('hide');
        // reset text content to 0
        if (index === 0) {
            board.textContent = "Player Score: 0";
        } else if (index === 1) {
            board.textContent = "Computer Score: 0";
        }
    });

    batbowl.classList.add('hide');
    outmsg.classList.add('hide');
    outmsg.textContent = "";
    tossbtn.classList.remove('hide');
    container.classList.add('hide');
    finalmsgcontainer.classList.add('hide');
    finalmsg.forEach(msg => msg.textContent = "");

    // reset scores
    batting1_score = 0;
    batting2_score = 0;
    bowling1_score = 0;
    bowling2_score = 0;

    // re-enable boxes and remove old listeners
    pboxes.forEach((box) => {
        box.disabled = false;
        box.classList.remove('highlight', 'out-highlight', 'computer-highlight');
        box.removeEventListener('click', batting);
        box.removeEventListener('click', bowling);
        box.removeEventListener('click', batting2);
        box.removeEventListener('click', bowling2);
    });
};
restartbtn.addEventListener('click', reset);

const newGame = () => {
    reset();
}
newbtn.addEventListener('click', newGame);

const changePlayer = () => {
    reset();
    declarePlayer();
}
changeplayerbtn.addEventListener('click', changePlayer);