// Dark Mode

const modeBtn=document.getElementById("modeBtn");

modeBtn.onclick=()=>{

document.body.classList.toggle("light");

}

// Counter Animation

const counters=document.querySelectorAll(".counter");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter=entry.target;

const target=+counter.dataset.target;

let count=0;

const speed=target/150;

const update=()=>{

count+=speed;

if(count<target){

counter.innerText=Math.floor(count);

requestAnimationFrame(update);

}else{

counter.innerText=target+"+";

}

};

update();

}

});

});

counters.forEach(c=>observer.observe(c));

// Scroll Button

const topBtn=document.getElementById("topBtn");

window.onscroll=()=>{

if(scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

};

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// Gallery Click Effect

document.querySelectorAll(".gallery img").forEach(img=>{

img.onclick=()=>{

img.classList.toggle("active");

};

});