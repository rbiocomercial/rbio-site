/* Mascotes RBio: troca automática a cada intervalo (data-intervalo, em ms). */
(function(){
  var M=[
    {img:'img/mascotes/bacillus-nerd.webp',nome:'Bacillus',fala:'Sou resistente, mas a sua rotina não precisa ser difícil. Vamos cotar?'},
    {img:'img/mascotes/ecoli-cientista.webp',nome:'E. coli',fala:'Placa com trava não abre no transporte. Confia na cientista!'},
    {img:'img/mascotes/coco-bone.webp',nome:'Coco',fala:'Pedido programado = preço garantido por 60 dias. Joinha!'}
  ];
  var css='.rbio-mascote{display:flex;align-items:flex-end;gap:14px;margin-top:22px;min-height:190px}'+
  '.rbio-mascote img{height:180px;width:auto;max-width:170px;object-fit:contain;transition:opacity .45s,transform .45s;filter:drop-shadow(0 8px 14px rgba(10,58,53,.15))}'+
  '.rbio-mascote .bal{position:relative;background:#fff;border:1px solid #e8dcc4;border-radius:14px;padding:12px 14px;font-size:14px;color:#1c2f2a;max-width:260px;margin-bottom:70px;box-shadow:0 6px 18px rgba(10,58,53,.07);transition:opacity .45s}'+
  '.rbio-mascote .bal b{display:block;color:#1b6b57;font-size:12px;letter-spacing:.4px;text-transform:uppercase;margin-bottom:2px}'+
  '.rbio-mascote .bal:before{content:"";position:absolute;left:-7px;bottom:16px;width:12px;height:12px;background:#fff;border-left:1px solid #e8dcc4;border-bottom:1px solid #e8dcc4;transform:rotate(45deg)}'+
  '.rbio-mascote.out img{opacity:0;transform:translateY(8px)}.rbio-mascote.out .bal{opacity:0}'+
  '@media(max-width:560px){.rbio-mascote img{height:140px}.rbio-mascote .bal{margin-bottom:50px;font-size:13px}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  M.forEach(function(m){var p=new Image();p.src=m.img;});
  var reduz=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-rbio-mascote]').forEach(function(el){
    el.classList.add('rbio-mascote');
    el.innerHTML='<img alt="" width="170" height="180"><div class="bal" aria-live="polite"><b></b><span></span></div>';
    var img=el.querySelector('img'),nm=el.querySelector('.bal b'),tx=el.querySelector('.bal span');
    var i=Math.floor(Math.random()*M.length),t=parseInt(el.getAttribute('data-intervalo'),10)||8000;
    function show(){var m=M[i];img.src=m.img;img.alt='Mascote RBio: '+m.nome;nm.textContent=m.nome;tx.textContent=m.fala;}
    show();
    if(reduz||M.length<2)return;
    setInterval(function(){
      if(document.hidden)return;
      el.classList.add('out');
      setTimeout(function(){i=(i+1)%M.length;show();el.classList.remove('out');},450);
    },t);
  });
})();
