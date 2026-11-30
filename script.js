'use strict';

window.addEventListener('DOMContentLoaded', function () {
  const track = document.getElementById('track');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const pager = document.getElementById('pager');
  const slides = track.querySelectorAll('.slider__slide');
  const totalSlides = slides.length;

  let currentPage = 0;

  // Сколько слайдов видно на экране: 3 на десктопе, 1 на смартфоне
  function getVisibleCount() {
    return window.matchMedia('(max-width: 600px)').matches ? 1 : 3;
  }

  // Всего страниц = ceil(8 / visibleCount)
  function getPageCount() {
    return Math.ceil(totalSlides / getVisibleCount());
  }

  // Сдвиг трека: на сколько процентов сдвинуть
  function updateTrack() {
    const visible = getVisibleCount();
    const offset = currentPage * visible * (100 / visible);
    track.style.transform = 'translateX(-' + offset + '%)';
  }

  // Построить пейджер (точки)
  function buildPager() {
    pager.innerHTML = '';
    const pageCount = getPageCount();
    for (let i = 0; i < pageCount; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'pager__dot';
      dot.setAttribute('aria-label', 'Страница ' + (i + 1));
      dot.addEventListener('click', function () {
        currentPage = i;
        update();
      });
      pager.appendChild(dot);
    }
  }

  // Обновить всё: трек, кнопки, точки
  function update() {
    const pageCount = getPageCount();

    // Ограничиваем текущую страницу
    if (currentPage < 0) { currentPage = 0; }
    if (currentPage > pageCount - 1) { currentPage = pageCount - 1; }

    updateTrack();

    // Кнопки
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === pageCount - 1;

    // Точки
    const dots = pager.querySelectorAll('.pager__dot');
    dots.forEach(function (dot, i) {
      if (i === currentPage) {
        dot.classList.add('pager__dot--active');
      } else {
        dot.classList.remove('pager__dot--active');
      }
    });
  }

  // Обработчики стрелок
  prevBtn.addEventListener('click', function () {
    if (currentPage > 0) {
      currentPage--;
      update();
    }
  });

  nextBtn.addEventListener('click', function () {
    if (currentPage < getPageCount() - 1) {
      currentPage++;
      update();
    }
  });

  // При изменении размера окна — пересобрать пейджер и пересчитать
  window.addEventListener('resize', function () {
    buildPager();
    update();
  });

  // Инициализация
  buildPager();
  update();
});
