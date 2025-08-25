alert("hello moto")

var lista_botones=document.querySelectorAll("button");
var qty=lista_botones.length;


var audio= new Audio("/sounds/crash.mp3")
var audio_list=[];
audio_list.push(new Audio("sounds/crash.mp3"));
audio_list.push(new Audio("sounds/kick-bass.mp3"));
audio_list.push(new Audio("sounds/snare.mp3"));
audio_list.push(new Audio("sounds/tom-1.mp3"));
audio_list.push(new Audio("sounds/tom-2.mp3"));
audio_list.push(new Audio("sounds/tom-3.mp3"));
audio_list.push(new Audio("sounds/tom-4.mp3"));
for (let i=0; i<qty; i++){
    lista_botones[i].addEventListener("click", function(){
        audio_list[i].play();
        console.log(this);
        this.classList.add("invisible");
    });
}ñ