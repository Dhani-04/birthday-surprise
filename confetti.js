function confettiExplosion(){

for(let i=0;i<120;i++){

let confetti=document.createElement("div");

confetti.classList.add("confetti");

confetti.style.left=Math.random()*100+"vw";
confetti.style.backgroundColor=
`hsl(${Math.random()*360},100%,60%)`;

document.body.appendChild(confetti);

let fall=Math.random()*3+2;

confetti.animate(
[
{transform:"translateY(0) rotate(0deg)"},
{transform:"translateY(100vh) rotate(720deg)"}
],
{
duration:fall*1000,
iterations:1
}
);

setTimeout(()=>{
confetti.remove();
},4000);

}
}