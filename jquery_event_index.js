// MAIN NAVIGATION
  const mainTabs = document.querySelectorAll('.tab_first_menu a');
  const sectionIds = ['s1','s2','s3','s4','s5'];
  mainTabs.forEach((tab, idx) => {
    tab.addEventListener('click', e => {
      e.preventDefault();
      mainTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      sectionIds.forEach((id, i) => {
         const sec = document.getElementById(id);
         sec.style.display = (i === idx ? 'block' : 'none');
     });

      if (idx === 0) {
 // s1 update
         swiperS1.update();
         swiperS1.slideToLoop(swiperS1.realIndex, 0, false);
         tabsS1.forEach((t,i) => t.classList.toggle('active', i === swiperS1.realIndex));
     } else if (idx === 1) {
 // s2 init or update
         if (!swiperS2.initialized) {
           swiperS2.init();
           const real = swiperS2.realIndex;
           tabsS2.forEach((t,i) => t.classList.toggle('active', i === real));
       } else {
           swiperS2.update();
           swiperS2.slideToLoop(swiperS2.realIndex, 0, false);
       }
   }

   else if (idx === 3) {
      if (!swiperS4.initialized) {
            swiperS4.init();     // 보이면서 올바르게 초기화
            const real = swiperS4.realIndex;
        /*추가*/  const tabIndex = real % 3;
            console.log('idx:', real);  /*여기까지*/
            tabsS4.forEach((t,i) => t.classList.toggle('active', i === tabIndex));
        } else {
            swiperS4.update();   // 크기∙클론 다시 계산
            swiperS4.slideToLoop(swiperS4.realIndex, 0, false);
        }
    }

});
});
      // 재귀 스텝 이동 헬퍼
  function stepMove(swiper, dir, count, speed) {
    if (count <= 0) return;
    swiper[dir](speed, false);
    swiper.once('transitionEnd', () => {
      stepMove(swiper, dir, count - 1, speed);
  });
}; 


$(function(){
    var $btn     = $('.top-button');
    var pkgBottom = $('.event_main_top_banner').offset().top + $('.event_main_top_banner').outerHeight();

    // 1) 스크롤 시 .event_main_top_banner 구역 넘어가면 보이기, 안 넘어가면 숨기기
    $(window).on('scroll', function(){
      if ($(this).scrollTop() > pkgBottom) {
        $btn.addClass('visible');   
    } else {
        $btn.removeClass('visible');
    }
});

    // 2) 클릭 시 #header 로 느리게 스크롤
    $btn.on('click', function(){
      $('html, body').animate({
        scrollTop: $('.event_main_top_banner').offset().top
      }, 1000); // 1초 동안
  });
});