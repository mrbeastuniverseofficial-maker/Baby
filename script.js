const messages=[

"Lucky is the only word that comes to my mind when I think about having you in my life. Out of all the people in the world, somehow I found someone as beautiful and genuine as you.",

"One thing I want you to always remember is this: even on the days when your mind is full of doubts, you are still the same amazing girl I admire every single day.",

"Very few people have a heart as pure as yours. The way you care, love, and think deeply about things is one of the reasons you are so special to me.",

"In every moment we spend together, I realize more and more how important you are to my life.",

"No matter how much you overthink or worry sometimes, please remember that you are more than enough just the way you are.",

"Grateful is what I feel for having you. Happy Women’s Day to the girl who makes my world brighter just by being in it ❤️"

];

const photos=[

"photo1.jpg",
"photo2.jpg",
"photo3.jpg",
"photo4.jpg",
"photo5.jpg",
"photo6.jpg"

];

let current=0;

document.getElementById("startBtn").onclick=function(){

document.getElementById("startScreen").style.display="none";

document.getElementById("balloonArea").style.display="block";

document.getElementById("music").play();

createBalloons();

};

function createBalloons(){

const area=document.getElementById("balloonArea");

const colors=["red","pink","purple","gold","coral","orange"];

for(let i=0;i<6;i++){

let b=document.createElement("div");

b.className="balloon";

b.style.background=colors[i];

b.style.left=Math.random()*90+"%";

let speed=10+Math.random()*6;

b.style.animationDuration=speed+"s";

b.onclick=function(){popBalloon(b)};

area.appendChild(b);

}

}

function popBalloon(balloon){

if(current>=6) return;

balloon.remove();

createHearts();

document.getElementById("photo").src=photos[current];

document.getElementById("msg").innerText=messages[current];

document.getElementById("card").style.display="block";

current++;

}

function createHearts(){

for(let i=0;i<12;i++){

let heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"%";

heart.style.top=Math.random()*100+"%";

document.body.appendChild(heart);

setTimeout(()=>heart.remove(),1000);

}

}

document.getElementById("nextBtn").onclick=function(){

document.getElementById("card").style.display="none";

if(current===6){

document.getElementById("balloonArea").style.display="none";

document.getElementById("final").style.display="block";

}

};