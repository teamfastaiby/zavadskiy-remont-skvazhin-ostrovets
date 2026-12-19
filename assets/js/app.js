(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* шапка */
  var hd=$('.hd');
  function onScroll(){
    if(!hd) return;
    hd.classList.toggle('on', window.scrollY>30);
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  /* мобильное меню */
  var bg=$('.bg'), nav=$('.nav');
  if(bg&&nav){
    bg.addEventListener('click',function(){
      var o=nav.classList.toggle('mopen');
      bg.setAttribute('aria-expanded',o?'true':'false');
    });
    $$('.nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('mopen')})});
  }

  /* появление блоков */
  var rv=$$('.rv');
  if(rv.length){
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(en){
        en.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
      },{rootMargin:'0px 0px -8% 0px',threshold:.08});
      rv.forEach(function(el,i){ el.style.transitionDelay=(i%4)*70+'ms'; io.observe(el); });
    } else { rv.forEach(function(el){el.classList.add('in')}); }
  }

  /* диагностика: что случилось */
  var D={
    none:{t:'Воды нет совсем',l:['Нет питания на насосе или сработал автомат в щите','Сработала защита автоматики или датчик уровня','Уровень воды в скважине упал ниже насоса','Насос или его кабель вышли из строя'],d:'Проверьте автомат в электрощите и реле давления. Если после включения вода не пошла — нужен выезд.'},
    weak:{t:'Давление слабое',l:['Забились фильтры или сетка насоса','Сбились настройки реле давления','Износ насоса или подсос воздуха в соединениях','Не хватает производительности под разбор воды'],d:'Начните с фильтров и настроек реле. Если не помогло — смотрим насос и скважину.'},
    hum:{t:'Насос гудит, но не качает',l:['Сухой ход: вода ушла ниже насоса','Заклинивание рабочего колеса','Обрыв фазы или неисправный пусковой конденсатор','Неисправный обратный клапан'],d:'Долго не держите насос включённым: на сухом ходу он быстро выходит из строя.'},
    tank:{t:'Течёт бак или вода в баке',l:['Пробита мембрана расширительного бачка','Ушло давление воздуха в бачке','Коррозия корпуса и резьбовых соединений','Неисправный обратный клапан даёт перегрузку'],d:'Обычно решается заменой расширительного бачка и настройкой давления.'},
    relay:{t:'Автоматика щёлкает, насос не включается',l:['Неисправное реле давления','Датчик уровня или поплавок блокирует запуск','Проблемы в проводке и клеммах','Настройки защиты не соответствуют системе'],d:'Диагностируем автоматику на месте: реле, датчики, подключение.'},
    sand:{t:'Вода с песком или мутная',l:['Скважина заилилась','Износ насоса или разрушение фильтра','Нужна прокачка после долгого простоя','Насос стоит слишком низко'],d:'Помогает прокачка скважины и корректировка глубины установки насоса.'}
  };
  var chips=$$('.chip'), dT=$('#diagT'), dL=$('#diagL'), dD=$('#diagD');
  function paint(k){
    var d=D[k]; if(!d||!dT) return;
    chips.forEach(function(c){c.classList.toggle('on',c.getAttribute('data-k')===k)});
    dT.textContent=d.t;
    dL.innerHTML=d.l.map(function(x){return '<li>'+x+'</li>'}).join('');
    dD.textContent=d.d;
  }
  chips.forEach(function(c){c.addEventListener('click',function(){paint(c.getAttribute('data-k'))})});
  if(chips.length) paint(chips[0].getAttribute('data-k'));
})();
