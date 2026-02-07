function next(step){
    document.querySelector(".step.active").classList.remove("active");
    document.getElementById("step" + step).classList.add("active");
}

function showFinal(){
    document.getElementById("final").style.display = "flex";
    document.getElementById("music").play();
    startHearts();
    document.documentElement.requestFullscreen?.();
}
document.addEventListener("click",()=>{
    const music=
    document.getElementById("music");
    music.volume=0.6;
    music.play().catcher(err =>
        console.log("Audio blocked:",err));
    },{once:true});

function startHearts(){
    setInterval(()=>{
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = "💖";
        heart.style.left = Math.random()*100 + "vw";
        heart.style.animationDuration = (3 + Math.random()*3) + "s";
        document.body.appendChild(heart);
        setTimeout(()=>heart.remove(),6000);
    },300);
}