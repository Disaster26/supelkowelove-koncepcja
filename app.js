(function(){
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  // menu mobilne
  var mm=$('#mm');
  $$('[data-mm]').forEach(function(b){b.addEventListener('click',function(){var o=mm.classList.toggle('otw');mm.setAttribute('aria-hidden',!o);document.body.style.overflow=o?'hidden':''})});
  // cookies
  $$('[data-ck]').forEach(function(b){b.addEventListener('click',function(){try{localStorage.setItem('ck','1')}catch(e){}$('#cookies').hidden=true})});
  // przewijanie mysza (przeciaganie) dla rzedow i galerii
  function ciagnij(el){
    var x0,s0,ruch=false,wdol=false;
    el.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;wdol=true;ruch=false;x0=e.clientX;s0=el.scrollLeft});
    window.addEventListener('pointermove',function(e){if(!wdol)return;var dx=e.clientX-x0;if(Math.abs(dx)>5){ruch=true;el.classList.add('ciag')}if(ruch){el.scrollLeft=s0-dx;e.preventDefault()}});
    window.addEventListener('pointerup',function(){if(!wdol)return;wdol=false;el.classList.remove('ciag');
      if(ruch){var k=el.children[0];if(k){var w=k.getBoundingClientRect().width+parseFloat(getComputedStyle(el).columnGap||0);el.scrollTo({left:Math.round(el.scrollLeft/w)*w,behavior:'smooth'})}}});
    el.addEventListener('click',function(e){if(ruch){e.preventDefault();e.stopPropagation();ruch=false}},true);
    el.addEventListener('dragstart',function(e){e.preventDefault()});
  }
  $$('.rzad,.gal-glowne').forEach(ciagnij);
  $$('[data-przewin]').forEach(function(b){b.addEventListener('click',function(){var r=b.closest('.sek').querySelector('.rzad');r.scrollBy({left:(+b.dataset.przewin)*r.clientWidth*0.75,behavior:'smooth'})})});
  // koszyk (podglad)
  var licz=$('[data-licz]'),toast=$('#toast'),tt;
  function pokaz(t){toast.textContent=t;toast.classList.add('pok');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('pok')},2600)}
  // karta produktu
  var gal=$('#gal');
  if(gal){
    var minis=$$('#mini button'),n=gal.children.length;
    function idz(i){gal.scrollTo({left:i*gal.clientWidth,behavior:'smooth'})}
    gal.addEventListener('scroll',function(){var i=Math.round(gal.scrollLeft/gal.clientWidth);$('#galLicz').textContent=(i+1)+' / '+n;minis.forEach(function(m,k){m.classList.toggle('akt',k===i)})},{passive:true});
    minis.forEach(function(m){m.addEventListener('click',function(){idz(+m.dataset.idx)})});
    var st={kolor:'Ecru',splot:'3',dl:'200'},il=1;
    function zl(v){return v.toFixed(2).replace('.',',')+' zł'}
    function odswiez(){
      var c=CENY[st.splot],dl=$$('#dlugosci button');
      if(!c[st.dl]){st.dl='200'}
      dl.forEach(function(b){b.disabled=!c[b.dataset.dl];b.classList.toggle('akt',b.dataset.dl===st.dl)});
      var cena=c[st.dl];
      $('#pCena').textContent=zl(Math.round(cena*85)/100);$('#pStara').textContent=zl(cena);
      $('#pDl').textContent=st.dl+' cm';$('#tDl').textContent=st.dl+' cm (+/- 5%, ręczny splot)';
      $('#pSplot').textContent=st.splot==='3'?'trzypasmowy':'czteropasmowy';
      $('#pNazwa').textContent='Ochraniacz do łóżeczka '+(st.splot==='4'?'czteropasmowy ':'')+'Boucle '+st.dl+' cm';
      $('#pOmni').style.visibility=(st.splot==='3'&&st.dl==='200')?'visible':'hidden';
    }
    $$('#kolory button').forEach(function(b){b.addEventListener('click',function(){$$('#kolory button').forEach(function(x){x.classList.toggle('akt',x===b)});st.kolor=b.dataset.kolor;$('#pKolor').textContent=st.kolor;idz(+b.dataset.idx)})});
    $$('#sploty button').forEach(function(b){b.addEventListener('click',function(){$$('#sploty button').forEach(function(x){x.classList.toggle('akt',x===b)});st.splot=b.dataset.splot;odswiez()})});
    $$('#dlugosci button').forEach(function(b){b.addEventListener('click',function(){if(b.disabled)return;st.dl=b.dataset.dl;odswiez()})});
    $$('[data-il]').forEach(function(b){b.addEventListener('click',function(){il=Math.max(1,il+(+b.dataset.il));$('#il').textContent=il})});
    $('#doKoszyka').addEventListener('click',function(){licz.textContent=(+licz.textContent)+il;pokaz('Dodano do koszyka: '+st.kolor+', '+st.dl+' cm, '+(st.splot==='3'?'3 pasma':'4 pasma')+' (podgląd)')});
    odswiez();
  }
})();
