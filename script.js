function openSurprise(){

confettiExplosion();

setTimeout(()=>{
window.location.href="letters.html";
},1200);

}

function openLetter(page){
window.location.href=page;
}

function goBack(){
window.location.href="letters.html";
}
function openSurprise(){
window.location.href="letters.html"
}

function openLetter(page){
window.location.href=page
}

function goBack(){
window.location.href="letters.html"
}

window.onload = function(){

const envelopes = document.querySelector(".envelopes")

if(envelopes){
setTimeout(()=>{
envelopes.classList.remove("hidden")
},2000)
}

}
function createHeart(){

const heart = document.createElement("div");
heart.classList.add("floating-heart");

const hearts = ["💗","💗","💗","💗","💗"];
heart.innerHTML = hearts[Math.floor(Math.random()*hearts.length)];

/* random size */

let size = Math.random()*20 + 20;
heart.style.fontSize = size + "px";

/* random horizontal position across screen */

heart.style.left = Math.random()*100 + "vw";

/* random animation speed */

let duration = Math.random()*4 + 4;
heart.style.animationDuration = duration + "s";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},8000);

}

/* continuous hearts */

setInterval(createHeart, 300);