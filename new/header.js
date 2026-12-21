/* Lomuier · بحث الموقع + تشغيل الترويسة الموحّدة */
(function(){
  var PAGES=[
    ["المتجر","shop.html","المنتجات الثلاثة والأسعار"],
    ["الحكاية كاملة","collagen-story.html","الكولاجين ودورة ٢٨ لـ ٤٥ يوم"],
    ["كريم الكولاجين بيعمل إيه","collagen-cream-guide.html","دليل الكريم"],
    ["الفرق بين +40 و+50 و+60","40-50-60-difference.html","اختاري النسخة"],
    ["إمتى تبدأي","when-to-start-collagen.html","علامات البشرة"],
    ["كريم كولاجين","cream-collagen.html","كريم كولاجين"],
    ["كريم كولاجين للوجه","collagen-cream-face.html","للوجه"],
    ["كريم كولاجين مصري","egyptian-collagen-cream.html","كريم مصري"],
    ["للبشرة الجافة","cream-collagen-dry-skin.html","جفاف"],
    ["للبشرة الدهنية","cream-collagen-oily-skin.html","دهنية"],
    ["للبشرة الحساسة","cream-collagen-sensitive-skin.html","حساسية"],
    ["للبشرة المختلطة","cream-collagen-combination-skin.html","مختلطة"],
    ["قبل النوم","collagen-cream-before-bed.html","روتين الليل"],
    ["الفوائد","collagen-cream-benefits.html","فوائد"],
    ["للرقبة","collagen-cream-neck.html","الرقبة"],
    ["بيرفّل الوش؟","does-collagen-cream-plump-face.html","امتلاء"],
    ["للرجال","collagen-cream-men.html","رجال"]
  ];
  function ready(fn){ if(document.readyState!=='loading'){fn()} else {document.addEventListener('DOMContentLoaded',fn)} }

  ready(function(){
    var bar=document.querySelector('.sitebar');
    if(!bar) return;
    var openBtn=bar.querySelector('[data-lm-search]');
    if(!openBtn) return;

    var wrap=document.createElement('div');
    wrap.className='lm-search';
    wrap.setAttribute('role','dialog');
    wrap.setAttribute('aria-modal','true');
    wrap.setAttribute('aria-label','بحث');
    wrap.innerHTML='<div class="box"><input type="search" placeholder="ابحثي: كولاجين، +50، جفاف، الطريقة…" autocomplete="off" aria-label="بحث"><ul></ul><button class="close" type="button">إغلاق</button></div>';
    document.body.appendChild(wrap);

    var q=wrap.querySelector('input'), out=wrap.querySelector('ul');
    function render(){
      var v=(q.value||'').trim();
      var list=v?PAGES.filter(function(p){return (p[0]+' '+p[1]+' '+p[2]).indexOf(v)>-1}):PAGES;
      out.innerHTML=list.map(function(p){
        return '<li><a href="'+p[1]+'">'+p[0]+'<small>'+p[2]+'</small></a></li>';
      }).join('')||'<li style="opacity:.6;padding:.6rem;color:#F7F1FC">مفيش نتيجة</li>';
    }
    openBtn.addEventListener('click',function(){wrap.classList.add('open');render();q.focus()});
    wrap.querySelector('.close').addEventListener('click',function(){wrap.classList.remove('open')});
    q.addEventListener('input',render);
    document.addEventListener('keydown',function(e){if(e.key==='Escape')wrap.classList.remove('open')});
  });
})();
