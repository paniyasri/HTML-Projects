const login=()=>{
    let name=document.getElementById("1st").value;
    let password=document.getElementById("2nd").value;
    if(name=="admin" && password=="12345"){
        document.getElementById("ans").style.display="login sucessfully"
        document.getElementById("ans").style.display="block"
    }
    else{
        document.getElementById("ans").innerHTML="not valid"
    }
}