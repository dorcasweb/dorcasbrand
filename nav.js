(function(){
  var dds=[].slice.call(document.querySelectorAll('.dd'));
  function close(except){dds.forEach(function(d){if(d!==except){d.classList.remove('open');var b=d.querySelector('.dd-t');if(b)b.setAttribute('aria-expanded','false');}});}
  dds.forEach(function(d){
    var b=d.querySelector('.dd-t');
    b.addEventListener('click',function(e){e.stopPropagation();var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');close(d);});
    d.querySelector('.dd-m').addEventListener('click',function(){close();});
  });
  document.addEventListener('click',function(){close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
})();
