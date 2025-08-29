let Task = document.getElementById("button");

let para = document.getElementById("paragraph");

Task.addEventListener("click",()=>{

if(Task.innerText == "Open"){

Task.innerText = "Close";

para.style.display = "block";

para.style.background = "pink";


}

else{
    
    Task.innerText = "Open";

para.style.display = "none";

para.style.background = "red";
}


})


function image1(){

let icon = document.getElementById("image");

console.log(icon.src);


if(icon.src == "http://127.0.0.1:5500/Task/check.svg"){

icon.src = "http://127.0.0.1:5500/Task/checkcircle.svg"

}

else{

icon.src = "http://127.0.0.1:5500/Task/check.svg"

}

}
