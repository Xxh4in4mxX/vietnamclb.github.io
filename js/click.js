 //Pause the video
 var pbutton = document.getElementById("clickPause");
 pbutton.addEventListener("click", ppause);
 function ppause() { 
     document.getElementById("video").pause();
 }
 
 var ppbutton = document.getElementById("clickPlay");
 ppbutton.addEventListener("click", pplay);
 function pplay() { 
     document.getElementById("video").play();
}