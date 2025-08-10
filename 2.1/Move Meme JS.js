let moveInterval;
function startmoving(){
    document.getElementById("startbtn").disabled = true;
    document.getElementById("stopbtn").disabled = false;
    // this will start moving the meme every 300 milliseconds
    moveInterval = setInterval(moveMeme, 300);
}
function stopmoving(){
    document.getElementById("stopbtn").disabled = true;
    document.getElementById("startbtn").disabled = false;
    // this clears the interval
    clearInterval(moveInterval);
}
function moveMeme(){
    const meme = document.getElementById("meme");
// calculate
const maxX = window.innerWidth - meme.offsetWidth;
const maxY = window.innerHeight - meme.offsetHeight;
const x = Math.floor(Math.random() * maxX);
// this will set the paramiters of the meme movement
const y = Math.floor(Math.random() * (maxY -100)) + 100;
// this moves the meme
meme.style.left = `${x}px`;
meme.style.top = `${y}px`;
}