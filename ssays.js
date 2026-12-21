let start=false;
let level=0;
let gameSeq=[];
let userSeq=[];
let h=document.querySelector("h4");
const playerNameFromUrl = new URLSearchParams(window.location.search).get("name");

if (playerNameFromUrl) {
    h.innerHTML = `Welcome, ${playerNameFromUrl}! Press any key to start`;
}

let cachedPlayer = null;

try {
    const savedPlayer = localStorage.getItem("simonPlayer");
    cachedPlayer = savedPlayer ? JSON.parse(savedPlayer) : null;
} catch {
    cachedPlayer = null;
}

if (cachedPlayer) {
    h.innerText = `Welcome, ${cachedPlayer.profile.name.trim()}! Press any key to start`;
}
let colors=["yellow","green","blue","red"];

document.addEventListener("keypress",()=>{
    if(start==false){
        start=true;
        levelUp();
    }
    
});

function levelUp(){
    userSeq=[];
    level++;
    h.innerText=`Level ${level}`;
    let idx = Math.round(Math.random() * (colors.length - 1));
    let color=colors[idx];
    let btn=document.querySelector(`.${color}`);
    gameSeq.push(color);
    gameFlash(btn);
}
function gameFlash(btn){
    btn.classList.add("gameFlash");
    setTimeout(()=>{
        btn.classList.remove("gameFlash");
    },250);
}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(()=>{
        btn.classList.remove("userFlash");
    },250);
}

function winner(userSeq,gameSeq){
    if(userSeq[userSeq.length-1]===gameSeq[userSeq.length-1]){
        if (userSeq.length >= gameSeq.length - 1) {
            levelUp();
        }
    } else {
        h.innerHTML=`Nice try you reached level ${level}<br> Press any key to enter`;
        reset();
    }

}

let all=document.querySelectorAll(".btn");
for(let btn of all ){
    btn.addEventListener("click",(e)=>{
        userFlash(btn);
        let clicked =e.target.getAttribute("id");
        userSeq.push(clicked);
        winner(userSeq,gameSeq);
    });
}

function reset(){
    level=0;
    start=false;
    gameSeq=[];
    userSeq=[];
}
    
