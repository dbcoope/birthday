function checkPassword(){

    let userPass = document.getElementById("password").value;
    let correctPass = "2172011";

    if(userPass === correctPass){

        window.location.href = "home.html";

    }else{

        document.getElementById("popup").style.display = "flex";

    }

}

function closePopup(){
    document.getElementById("popup").style.display = "none";
}