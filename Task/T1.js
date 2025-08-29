let Btn = document.getElementById("open");
let D = document.getElementById("D");

Btn.addEventListener("click",()=>{

if (Btn.innerText == "Open") {

    Btn.innerText = "Close";
    D.style.display = "block";
    D.style.background = "red";

}
else{
    Btn.innerText = "Open"
    D.style.display = "none"
    D.style.background = "pink"
}

})



function CT() {
     let icon = document.getElementById("icon");

     console.log(icon.src);
     
 
     if(icon.src == "http://127.0.0.1:5500/Task/opn.svg"){

        icon.src = "http://127.0.0.1:5500/Task/cls.svg"

     }
     else{
        icon.src = "http://127.0.0.1:5500/Task/opn.svg"
     }
     



    
    
}