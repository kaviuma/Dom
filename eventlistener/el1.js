let image = document.getElementById("button");

image.addEventListener("mouseenter",()=>{
    let division = document.getElementById("para");

    division.style.display = "block";

    division.className = "animate__animated  animate__fadeInRightBig"
})


image.addEventListener("mouseleave",()=>{

let division = document.getElementById("para");

division.style.display = "none";

})

image.addEventListener("click",()=>{
    document.getElementsByTagName("body").item(0).style.background = "red";
})