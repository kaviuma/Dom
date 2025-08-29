function h(event){

event.preventDefault();

let b1 = document.getElementById("one").value

let b2 = document.getElementById("two").value

let b3 = document.getElementById("three").value

let b4 = document.getElementById("four").value

let Data = {
    username : b1,
    password : b2,
    fathername : b3,
    mothername : b4
}

console.log(Data);

}