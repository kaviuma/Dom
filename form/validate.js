function h(event){

    event.preventDefault();
       
    let b1 = document.getElementById("one").value
    
    let b2 = document.getElementById("two").value
    
    let b3 = document.getElementById("three").value
    
    let b4 = document.getElementById("four").value
    
    
    if(b1 == ""){
        document.getElementById("sml").innerHTML = "<i style='color:red'>F1 is Empty</i>"
    }
    else if(b2 == ""){
    
        document.getElementById("sml").innerHTML = "<b style='color:red'>F2 is Empty</b>"
    
    
    }
    else if(b3 == ""){
        document.getElementById("sml").innerHTML = "<i style='color:red'>F3 is Empty</i>"
    
    }
    
    else if(b4== ""){
    
        document.getElementById("sml").innerHTML = "<i style='color:red'>F4 is Empty</i>"
    
    }
    
    let Data = {
        username : b1,
        password : b2,
        fathername : b3,
        mothername : b4
    }
    
    console.log(Data);
    
    }