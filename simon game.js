let game=[];
let user=[];

let btn=["yellow","red","purple","green"];

let started=false;
let level=0;

document.addEventListener("keypress",function(){
    if(started==false){
    console.log("game is started");
    started=true;
    levelup();
    playSound();
    }
});
let h2=document.querySelector("h2");

function game_flash(btn){
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash")
    },180);
}

function user_flash(btn){
    btn.classList.add("userflash");
    setTimeout(() => {
        btn.classList.remove("userflash")
    },180);
    
}

function levelup()
{
    level++;
    user=[];
    h2.innerText=`Level ${level}`;
    let randomNumber = Math.floor(Math.random() * btn.length);  
    let randomColor=btn[randomNumber];
    let rndbtn=document.querySelector(`.${randomColor}`);
    game.push(randomColor);
    console.log(game);
  
    // flash the button
    game_flash(rndbtn);
}
function checkAns(index)
{
    if(game[index]===user[index])
    {
        if(user.length==game.length){
            setTimeout(levelup(),1500);
        }
    }
    else{
        // h2.innerText=`Wrong! your score: ${level}Press any key to restart`;

         h2.innerHTML=`Wrong! <b>your score: ${level}<b> <br>Press any key to restart`;
        reset();
    }
}
function btnpress(){
    playSound();
    user_flash(this);
    usercolor=this.getAttribute("id");
    console.log(usercolor);
    user.push(usercolor);
    checkAns(user.length-1);
}
let othrbtns=document.querySelectorAll(".btn")
for(button of othrbtns)
{
    button.addEventListener("click",btnpress);
}
function reset(){
    started=false;
    game=[];
    user=[];
    level=0;
}

function playSound() {
  const audio = new Audio("button-305770.mp3");
  audio.currentTime = 0;   // restart if already playing
  audio.play().catch(e => console.log("Audio play failed:", e));
}