let button=document.querySelector("#chang_color");
let main=document.querySelector("main");
let span=document.querySelector("main div span");
let i=0;
let colorArr=["green","red","rgba(133,122,200)","#f15025","yellow"];
button.addEventListener("click",()=>{
main.style.background=colorArr[i%colorArr.length];
span.innerHTML=colorArr[i%colorArr.length];
i++;
})