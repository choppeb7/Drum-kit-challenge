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


}


function compare(key_detected){
    switch (key_detected){
        case "w":
            audio_list[0].play();
            break;
        case "a":
            audio_list[1].play();
            break;
        case "s":
            audio_list[2].play();
            break;
        case "d":
            audio_list[3].play();
            break;
        case "j":
            audio_list[4].play();
            break;
        case "k":
            audio_list[5].play();
            break;
        case "l":
            audio_list[6].play();
            break;
    }

}

document.addEventListener("keypress", function(event){
    var key_detected=event.key;
    compare(key_detected);
    add_press_style(key_detected);
});

function add_press_style(key_detected){
    var key_button=document.querySelector("."+key_detected);
    key_button.classList.add("pressed");

    setTimeout(function() {
        key_button.classList.remove("pressed");;
    }, 100);
}