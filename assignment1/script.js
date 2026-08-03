/* =========================
   LOADING SCREEN
========================= */


window.addEventListener("load",()=>{


    const loader=document.getElementById("loader");


    setTimeout(()=>{


        loader.style.opacity="0";

        loader.style.transition="0.8s";


        setTimeout(()=>{

            loader.style.display="none";

        },800);


    },3000);


});







/* =========================
   HERO ANIMATION
========================= */


window.addEventListener("load",()=>{


    const heroItems=document.querySelectorAll(
        ".hero-content > *, .polaroid"
    );


    heroItems.forEach((item,index)=>{


        item.style.opacity="0";

        item.style.transform="translateY(40px)";


        setTimeout(()=>{


            item.style.transition="0.8s ease";


            item.style.opacity="1";

            item.style.transform="translateY(0)";


        },500+(index*200));



    });



});









/* =========================
   SCROLL ANIMATION
========================= */


const observer=new IntersectionObserver(

(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


},

{

threshold:.2

}

);




const elements=document.querySelectorAll(

".timeline-item, .skill-card, .project-card, .contact"

);



elements.forEach(element=>{


element.style.opacity="0";

element.style.transform="translateY(50px)";


element.style.transition="0.8s ease";


observer.observe(element);



});






/* =========================
   ADD SHOW STYLE
========================= */


const style=document.createElement("style");


style.innerHTML=`

.show{

opacity:1 !important;

transform:translateY(0) !important;

}

`;



document.head.appendChild(style);









/* =========================
   FLOATING SPARKLES
========================= */


const sparkles=document.querySelectorAll(".sparkle");



sparkles.forEach((sparkle)=>{


sparkle.addEventListener(
"mouseenter",
()=>{


sparkle.style.transform="scale(1.5)";


});


sparkle.addEventListener(
"mouseleave",
()=>{


sparkle.style.transform="scale(1)";


});


});








/* =========================
   CUSTOM CURSOR
========================= */






const cursorStyle=document.createElement("style");


cursorStyle.innerHTML=`

.cursor{

position:fixed;

height:25px;

width:25px;

border-radius:50%;

background:#ff6fa5;

pointer-events:none;

z-index:99999;

opacity:.7;

box-shadow:

0 0 25px #ff6fa5;

transform:translate(-50%,-50%);

transition:.15s;

}


`;



document.head.appendChild(cursorStyle);















/* =========================
   BUTTON MAGIC
========================= */


document.querySelectorAll(
"button,.primary,.secondary"
)
.forEach(button=>{


button.addEventListener(
"mouseenter",
()=>{


button.style.transform=
"scale(1.08)";


});



button.addEventListener(
"mouseleave",
()=>{


button.style.transform=
"scale(1)";


});


});








/* =========================
   PROJECT CARD TILT
========================= */


const cards=document.querySelectorAll(
".project-card,.skill-card"
);



cards.forEach(card=>{


card.addEventListener(
"mousemove",
(e)=>{


let rect=card.getBoundingClientRect();


let x=e.clientX-rect.left;


let y=e.clientY-rect.top;



let rotateX=
((y-rect.height/2)/20);


let rotateY=
((x-rect.width/2)/20);



card.style.transform=

`
perspective(700px)

rotateX(${-rotateX}deg)

rotateY(${rotateY}deg)

scale(1.03)

`;



});





card.addEventListener(
"mouseleave",
()=>{


card.style.transform="";


});


});









/* =========================
   SECRET EASTER EGG
========================= */


let secret="parineeta";


let input="";



document.addEventListener(
"keydown",
(e)=>{


input+=e.key.toLowerCase();



if(input.includes(secret)){



alert(
"✨ Achievement Unlocked!\n\nWelcome Recruiter 💗"
);



input="";


}



});









/* =========================
   SMOOTH NAVIGATION
========================= */


document.querySelectorAll(
"nav a"
)
.forEach(link=>{


link.addEventListener(
"click",
(e)=>{


e.preventDefault();



document.querySelector(
link.getAttribute("href")
)
.scrollIntoView({

behavior:"smooth"

});



});


});
/* =================================
   GSAP PREMIUM ANIMATIONS
================================= */


gsap.registerPlugin(ScrollTrigger);



/* HERO */

gsap.from(".hero-content",{

    x:-100,

    opacity:0,

    duration:1.5,

    ease:"power4.out"

});



gsap.fromTo(".polaroid",

{

    x:150,
    rotation:20,
    opacity:0

},

{

    x:0,
    rotation:5,
    opacity:1,
    duration:1.8,
    ease:"back.out(1.7)"

}

);






/* SECTION TITLES */


gsap.utils.toArray(".section-title").forEach(title=>{


gsap.from(title,{


    y:80,

    opacity:0,

    duration:1,


    scrollTrigger:{


        trigger:title,

        start:"top 80%"


    }


});


});







/* ABOUT TIMELINE */


gsap.utils.toArray(".timeline-item").forEach((item,index)=>{


gsap.from(item,{

    x:index%2===0?-100:100,

    opacity:0,

    duration:1,


    scrollTrigger:{


        trigger:item,

        start:"top 85%"


    }


});


});







/* SKILLS */


gsap.from(".skill-card",{


y:100,

opacity:0,

stagger:.15,

duration:1,


scrollTrigger:{


trigger:".skills",

start:"top 80%"


}



});







/* PROJECTS */


gsap.from(".project-card",{


y:120,

opacity:0,

scale:.8,

stagger:.2,

duration:1,


scrollTrigger:{


trigger:".projects",

start:"top 75%"


}



});







/* CONTACT */


gsap.from(".contact",{


scale:.8,

opacity:0,

duration:1,


scrollTrigger:{


trigger:".contact",

start:"top 80%"


}



});