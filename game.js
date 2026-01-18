// Player & Map
let playerToken=document.getElementById('playerToken');
let diceResultEl=document.getElementById('diceResult');
let currentPos={x:200,y:300}; // Mike's house
let points=0,level=0;
let inUpsideDown=false;

const character=localStorage.getItem("playerChar")||'steve';
let hp={steve:50,mike:40,will:40,dustin:40,eleven:60}[character];
document.getElementById('hp').innerText=hp;

playerToken.style.left=currentPos.x+'px';
playerToken.style.top=currentPos.y+'px';

// Monster data
const monsters={
    demodog:{hp:30,damage:9},
    demoorg:{hp:40,damage:12},
    vecna:{hp:65,damage:20},
    mindflayer:{hp:75,damage:25}
};

// Dice roll
function rollDice(){
    let roll=Math.floor(Math.random()*6)+1;
    diceResultEl.innerText=roll;
    movePlayer(roll);
}

// Movement rules (your rules applied)
function movePlayer(roll){
    let moveX=0,moveY=0;
    if(roll==1){}
    else if(roll==2 || roll==3){moveX+=50;if(roll==3)points+=1;}
    else if(roll==4) moveX+=100;
    else if(roll==5){moveX+=100;points+=1;}
    else if(roll==6) moveX+=150;

    currentPos.x+=moveX; currentPos.y+=moveY;
    playerToken.style.left=currentPos.x+'px';
    playerToken.style.top=currentPos.y+'px';
    document.getElementById('points').innerText=points;

    // Upside Down entry
    if(!inUpsideDown && currentPos.x>500 && currentPos.y>300){
        enterUpsideDown();
    }
}

// Upside Down logic
function enterUpsideDown(){
    inUpsideDown=true;
    document.getElementById('gameMap').src='assets/map/upsidedown_map.png';
    alert("You entered Upside Down. Other players invisible.");
}

// DM functions
function addMonster(type){
    const map=document.getElementById('dmMap')||document.body;
    const img=document.createElement('img');
    img.src=`assets/tokens/${type}.png`;
    img.className='token';
    img.style.top="100px";
    img.style.left="100px";
    map.appendChild(img);
}

function addGate(){ alert("Upside Down Gate added"); }
