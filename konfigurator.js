(function(){
  var K=window.KONF;if(!K)return;
  var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var NAZWA={};K.kolory.forEach(function(k){NAZWA[k.k]=k.n});
  var st={s:'3',dl:'200',pasma:K.start.slice(),akt:0,il:1};
  var warstwy=$('#kWarstwy'),zak=$('#kZak'),pasma=$('#kPasma');
  function plik(s,i,k){return 'img/konf/'+s+'-'+(i+1)+'-'+k+'.webp'}
  function zl(v){return v.toFixed(2).replace('.',',')+' zł'}
  function ile(){return st.s==='4'?4:3}
  // wczytanie warstwy bez migania: podmiana dopiero po zaladowaniu
  function ustawWarstwe(i){
    var src=plik(st.s,i,st.pasma[i]),img=warstwy.querySelector('[data-w="'+i+'"]');
    if(!img){img=new Image();img.dataset.w=i;img.width=1260;img.height=504;img.alt='';warstwy.appendChild(img)}
    if(img.getAttribute('src')===src)return;
    var n=new Image();n.onload=function(){img.src=src};n.src=src;
  }
  function rysuj(){
    var n=ile();
    $$('#kWarstwy img').forEach(function(im){if(+im.dataset.w>=n)im.remove()});
    for(var i=0;i<n;i++)ustawWarstwe(i);
    zak.innerHTML='';pasma.innerHTML='';
    for(var j=0;j<n;j++){
      var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.dataset.p=j;
      b.setAttribute('aria-selected',j===st.akt);b.className=j===st.akt?'akt':'';
      b.innerHTML='<img src="img/konf/ik-'+st.pasma[j]+'.webp" alt=""><span>Pasmo '+(j+1)+'<small>'+NAZWA[st.pasma[j]]+'</small></span>';
      zak.appendChild(b);
      var li=document.createElement('li');li.innerHTML='<i style="background-image:url(img/konf/ik-'+st.pasma[j]+'.webp)"></i>'+NAZWA[st.pasma[j]];pasma.appendChild(li);
    }
    $$('#kSw button').forEach(function(b){b.classList.toggle('akt',b.dataset.k===st.pasma[st.akt])});
    $$('#kSploty button').forEach(function(b){b.classList.toggle('akt',b.dataset.s===st.s)});
    $$('#kDlugosci button').forEach(function(b){b.classList.toggle('akt',b.dataset.dl===st.dl)});
    $('#kSplotN').textContent=st.s==='4'?'czteropasmowy':'trzypasmowy';
    $('#kDl').textContent=st.dl+' cm';
    $('#kCena').textContent=zl(K.ceny[st.s][st.dl]);
    $('#kEtykieta').innerHTML=n+' pasma · '+st.dl+' cm · <b>wybierasz pasmo '+(st.akt+1)+'</b>';
    $('#kPodglad').classList.toggle('cztery',n===4);
    wstepnie();
  }
  // po wyborze pasma dociagamy w tle wszystkie kolory tego pasma
  var wczytane={};
  function wstepnie(){
    var klucz=st.s+'-'+st.akt;if(wczytane[klucz])return;wczytane[klucz]=1;
    var f=function(){K.kolory.forEach(function(k){var i=new Image();i.src=plik(st.s,st.akt,k.k)})};
    (window.requestIdleCallback||setTimeout)(f,400);
  }
  zak.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;st.akt=+b.dataset.p;rysuj()});
  $$('#kSw button').forEach(function(b){b.addEventListener('click',function(){
    st.pasma[st.akt]=b.dataset.k;
    if(st.akt<ile()-1)st.akt++;  // od razu kolejne pasmo
    rysuj();
  })});
  $$('#kSploty button').forEach(function(b){b.addEventListener('click',function(){
    st.s=b.dataset.s;if(st.pasma.length<4)st.pasma.push(st.pasma[0]);
    if(st.akt>=ile())st.akt=ile()-1;rysuj();
  })});
  $$('#kDlugosci button').forEach(function(b){b.addEventListener('click',function(){st.dl=b.dataset.dl;rysuj()})});
  $$('#kZest button').forEach(function(b){b.addEventListener('click',function(){st.pasma=K.zestawy[+b.dataset.z].slice();st.akt=0;rysuj()})});
  $('#kLosuj').addEventListener('click',function(){
    var t=K.kolory.map(function(k){return k.k}).sort(function(){return Math.random()-.5});
    st.pasma=t.slice(0,4);st.akt=0;rysuj();
  });
  $$('[data-kil]').forEach(function(b){b.addEventListener('click',function(){st.il=Math.max(1,st.il+(+b.dataset.kil));$('#kIl').textContent=st.il})});
  $('#kKoszyk').addEventListener('click',function(){
    var licz=document.querySelector('[data-licz]'),t=document.getElementById('toast');
    licz.textContent=(+licz.textContent)+st.il;
    var opis=st.pasma.slice(0,ile()).map(function(k){return NAZWA[k]}).join(' / ');
    t.textContent='Dodano do koszyka: '+ile()+' pasma, '+st.dl+' cm, '+opis+' (podgląd)';
    t.classList.add('pok');clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('pok')},3200);
  });
  rysuj();
})();
