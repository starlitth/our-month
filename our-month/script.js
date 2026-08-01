const start = document.getElementById("start");

const intro = document.getElementById("intro");

const game = document.getElementById("game");


const questions = [

"می دونستی شما قشنگ ترین دختر دنیایی؟ 😌",

" می دونستی شما از نور و خورشید درست شدی؟🤍",
"می دونستی شما جیشوی منی؟",

"میشه شمارو بخورم؟ 😈",

];



const noMessages=[

"فکر کنم این گزینه یه مشکل فنی داره 🤔",

"نه؟ مطمئنی؟ دوباره نگاه کن 😂",

"سیستم این جواب رو تایید نکرد ❌",

"این دکمه ظاهراً فرار کردن رو انتخاب کرده 😭",

"تچ",
"تچچچچچچچچچ",
"تچچچچچچچچچچچچچچ",
"بسه دیگههه",
];



let current = 0;



const question =
document.getElementById("question");


const yes =
document.getElementById("yes");


const no =
document.getElementById("no");


const message =
document.getElementById("message");





// شروع بازی

start.addEventListener("click",()=>{


intro.style.display="none";


game.style.display="block";


question.innerHTML = questions[current];


question.classList.add("question-in");


});







// فرار کردن دکمه نه


function escapeButton(){


const area =
document.getElementById("buttonArea");



const maxX =
area.clientWidth - no.offsetWidth;


const maxY =
area.clientHeight - no.offsetHeight;



const x =
Math.random()*maxX;


const y =
Math.random()*maxY;



no.style.left =
x + "px";


no.style.top =
y + "px";



message.innerHTML =
noMessages[
Math.floor(Math.random()*noMessages.length)
];


}



no.addEventListener(
"mouseenter",
escapeButton
);



no.addEventListener(
"touchstart",
escapeButton
);








// دکمه بله


yes.addEventListener(
"click",
()=>{


current++;



if(current < questions.length){



question.classList.remove("question-in");

question.classList.add("question-out");



document.querySelector(".card")
.classList.add("card-change");



setTimeout(()=>{


question.innerHTML =
questions[current];


question.classList.remove("question-out");


question.classList.add("question-in");



},350);




setTimeout(()=>{


document.querySelector(".card")
.classList.remove("card-change");


},400);



message.innerHTML =
"جواب درست ثبت شد 😌❤️";



}

else{

document.querySelector(".card").innerHTML = `


<div class="pixel-me">
    <img src="pixel-me.png" alt="me">
</div>



<div class="heart">

💗

</div>



<h1>

قبول شدی 😌

</h1>



<p>

سه ماهه که کنارمی...

<br><br>

و هنوز خوشحالم که تو رو پیدا کردم 🤍

<br><br>

ممنون که باعث شدی روزای من

قشنگ‌تر بشن.

<br><br>

امیدوارم کلی خنده و خاطره‌ی خوب

دیگه باهم بسازیم ❤️
<br><br> 
دوستت دارم،خورشید کوچولو.

</p>


`;

}

});