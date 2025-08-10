function updatetext(){
    document.getElementById("ruleText").innerHTML = "Rules: Click the Button to roll the dice, the highest total wins!";
}
function playgame(){
    // this is going to be the math to calculate the rolls for the computer and the player
    let playerRoll1 = Math.floor(Math.random() * 6) + 1;
    let playerRoll2 = Math.floor(Math.random() * 6) + 1;
    let computerRoll1 = Math.floor(Math.random() * 6) + 1;
    let computerRoll2 = Math.floor(Math.random() * 6) + 1;
//    this is the totals adding the rolls to see who wins
    let playerTotal = playerRoll1 + playerRoll2;
    let computerTotal = computerRoll1 +computerRoll2;
// Here is the message that comes after the rolls to show the outcomes on screen
    let message = "<strong>You Rolled: </strong>" + playerRoll1 
    + "and" + playerRoll2 +" (Total: " + playerTotal + ")<br>";
    message+="<strong> Computer Rolled:</strong> "+ computerRoll1 
    + "and " + computerRoll2 +" (Total: "+ computerTotal +")<br>";
    // here is where the winner will be determined
    if(playerTotal > computerTotal){
        message += "<h2> You win! </h2>";
    }
    else if(playerTotal < computerTotal){
        message += "<h2> You Loose :( </h2>"
    } else {
        message+= "<h2> Tie!? </h2>";
    }
    // this is where the output goes to java
    document.getElementById("output").innerHTML = message;
}
