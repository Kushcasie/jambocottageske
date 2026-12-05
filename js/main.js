(function(){
  var lb=document.getElementById("lb"),img=document.getElementById("lbimg");
  document.querySelectorAll(".gallery button").forEach(function(b){
    b.addEventListener("click",function(){
      var im=b.querySelector("img");
      img.src=im.src;img.alt=im.alt;lb.showModal();
    });
  });
  document.getElementById("close").addEventListener("click",function(){lb.close()});
  lb.addEventListener("click",function(e){if(e.target===lb)lb.close()});
})();
