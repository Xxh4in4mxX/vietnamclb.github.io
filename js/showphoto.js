function myfunction(idText) {
    var x = document.getElementById(idText);
    if (x.style.display != "flex") {
        x.style.display = "flex";
    } else {
        x.style.display = "none";
    }
} 