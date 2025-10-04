let button=document.querySelector("#chang_color");
let main=document.querySelector("main");
let span=document.querySelector("main div span");

const hex=[0,1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F'];
function* generateColors(){
    while(true){
        yield parseInt(Math.random()*16);
    }
}
let generator=generateColors();

button.addEventListener("click",()=>{
    let color='#';
    
    
    for(let i=0;i<6;i++){
        let random=generator.next().value;
        color+=hex[random]
    }
    console.log(color)
main.style.background=color;

span.innerHTML=color;

})