function u(event){

    event.preventDefault();
    let a = document.getElementById("A").value

    let b = document.getElementById("B").value

    let c = document.getElementById("C").value

    let d = document.getElementById("D").value

    let e = document.getElementById("E").value


    let Info = {
        name : a,
        dob : b,
        bd : c,
        add : d,
        plc : e

    }

    console.log(Info);
    
}