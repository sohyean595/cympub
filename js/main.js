document.addEventListener('DOMContentLoaded', function () {
  // SimpleBar 초기화 (터치 지원 자동 포함)
  const wrap = document.getElementById('wrap');
  if (wrap) {
    new SimpleBar(wrap, { autoHide: false });

    const el = wrap.querySelector('.simplebar-content-wrapper');
    if (el) {
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

      if (!isTouchDevice) {
        let scrollTarget = el.scrollTop;
        let isScrolling = false;

        el.addEventListener('wheel', function (e) {
          e.preventDefault();
          scrollTarget += e.deltaY;
          scrollTarget = Math.max(0, scrollTarget);

          if (!isScrolling) {
            isScrolling = true;
            smoothScroll();
          }
        }, { passive: false });

        function smoothScroll() {
          const scrollStep = () => {
            const diff = scrollTarget - el.scrollTop;
            el.scrollTop += diff * 0.2;

            if (Math.abs(diff) > 0.5) {
              requestAnimationFrame(scrollStep);
            } else {
              el.scrollTop = scrollTarget;
              isScrolling = false;
            }
          };

          requestAnimationFrame(scrollStep);
        }
      }
    }
  }

  // GNB 메뉴 호버 이벤트 (2차 메뉴 슬라이드 및 클래스 추가)
  // jQuery를 사용해 1차 메뉴에 마우스를 올리면,
  // 2차 메뉴를 슬라이드하고 gnb에 'is-hovered' 클래스를 추가합니다.
const nav = document.querySelector('#header .inner nav');
const gnb = document.querySelector('#header .inner .gnb');
const subGnb = document.querySelector('.sub_gnb');

if (nav && gnb && subGnb) {
  nav.addEventListener('mouseenter', () => {
    gnb.classList.add('is-hovered');
    $(subGnb).stop().slideDown(300);
  });

  nav.addEventListener('mouseleave', () => {
    gnb.classList.remove('is-hovered');
    $(subGnb).stop().slideUp(300);
  });
}

  // INFO1 슬라이드 초기화
  const info1Swiper = new Swiper('.info1_li.swiper', {
    loop: true,
    slidesPerView: 4,
    spaceBetween: 120,
    centeredSlides: true,
  });

  // INFO2 슬라이드 초기화
  const info2Swiper = new Swiper(".info2_li", {
    pagination: {
      el: ".swiper-pagination",
      type: "bullets",
      clickable: true,
    },
    autoplay: {
      delay: 120000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

  // INFO2 슬라이드 버튼 애니메이션
  const leftBtn = document.querySelector(".swiper-button-prev");
  const rightBtn = document.querySelector(".swiper-button-next");

  if (leftBtn && rightBtn) {
    setInterval(() => {
      leftBtn.classList.add("bounce-left");
      rightBtn.classList.add("bounce-right");

      setTimeout(() => {
        leftBtn.classList.remove("bounce-left");
        rightBtn.classList.remove("bounce-right");
      }, 1200);
    }, 4000);
  }
});