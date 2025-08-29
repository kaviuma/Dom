 let btn = document.getElementById("button");

 btn.addEventListener("mouseenter",()=>{
    let division = document.getElementById("content");
    division.style.display = "block";
    division.className = "animate__animated  animate__fadeInLeftBig"
 })


 btn.addEventListener("mouseleave",()=>{
    let division = document.getElementById("content");
    division.style.display = "none";
    
 })

 btn.addEventListener("click",()=>{
    document.getElementsByTagName("body").item(0).style.background = "green"
 })
