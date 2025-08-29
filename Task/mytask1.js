function image(){

let icon = document.getElementById("img");

console.log(icon.src);


if(icon.src == "http://127.0.0.1:5500/icons/lightmode.svg"){

icon.src = "http://127.0.0.1:5500/icons/darkmode.svg"

btn.addEventListener("click",()=>{
   document.getElementsByTagName("body").item(0).style.background = "blue"
})


}


else{
    icon.src = "http://127.0.0.1:5500/icons/lightmode.svg"

    btn.addEventListener("click",()=>{
      document.getElementsByTagName("body").item(0).style.background = "grey"
   })

   }
}


let btn = document.getElementById("img");

 btn.addEventListener("mouseenter",()=>{
    let division = document.getElementById("content");
    division.style.display = "block";
   
 })


 btn.addEventListener("click",()=>{
   document.getElementsByTagName("body").style.background = "pink"
})

 btn.addEventListener("mouseleave",()=>{
    let division = document.getElementById("content");
    division.style.display = "none";
    
 })

 btn.addEventListener("click",()=>{
   document.getElementsByTagName("body").style.background = "red"
})



