function suscrito() {

    let email = document.getElementById("gmail").value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (emailRegex.test(email)) { window.location.href = "./html/index2.html" } 

    else { 
        document.getElementById("invalid").innerHTML = ("Valid email required"); 
        document.getElementById("gmail").style.backgroundColor = "#ff6f5c";
        document.getElementById("gmail").style.color = "red";
        document.getElementById("gmail").style.border = "brown";
    }
}
