(function () {
  "use strict";

  var track = document.getElementById("track");
  var viewport = document.getElementById("viewport");
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");
  var pager = document.getElementById("pager");

  var totalImages = track.children.length;
  var perView = 3;      // сколько изображений помещается в кадр
  var page = 0;         // текущая страница (0-based)

  // Определяем количество видимых изображений по ширине экрана
  function calcPerView() {
    var w = window.innerWidth;
    perView = w < 768 ? 1 : 3;
  }

  // Общее количество страниц
  function totalPages() {
    return Math.ceil(totalImages / perView);
  }

  // Прокрутка трека к нужной странице
  function goToPage(p) {
    var pages = totalPages();
    if (p < 0) { p = 0; }
    if (p > pages - 1) { p = pages - 1; }
    page = p;

    // Смещение в процентах от ширины viewport:
    // одна «единица» = 100 / perView процентов
    var step = 100 / perView;
    var offset = page * perView * step;
    track.style.transform = "translateX(-" + offset + "%)";

    updateArrows();
    updatePager();
  }

  // Блокировка стрелок на краях
  function updateArrows() {
    var pages = totalPages();
    prevBtn.disabled = page === 0;
    nextBtn.disabled = page === pages - 1;
  }

  // Отрисовка пейджера: кружки + текст «страница X из Y»
  function updatePager() {
    var pages = totalPages();
    var dotsHtml = "";
    var i;
    for (i = 0; i < pages; i += 1) {
      dotsHtml += "<button type=\"button\" class=\"pager__dot" +
        (i === page ? " pager__dot--active" : "") +
        "\" data-page=\"" + i + "\" aria-label=\"Страница " + (i + 1) + "\"></button>";
    }
    pager.innerHTML =
      "<div class=\"pager__dots\">" + dotsHtml + "</div>" +
      "<span class=\"pager__text\">Страница " + (page + 1) + " из " + pages + "</span>";
  }

  // Делегирование клика по кружкам пейджера
  pager.addEventListener("click", function (e) {
    var target = e.target;
    if (target.classList.contains("pager__dot")) {
      goToPage(parseInt(target.getAttribute("data-page"), 10));
    }
  });

  prevBtn.addEventListener("click", function () {
    goToPage(page - 1);
  });

  nextBtn.addEventListener("click", function () {
    goToPage(page + 1);
  });

  // Пересчёт при изменении размера окна
  window.addEventListener("resize", function () {
    var oldPerView = perView;
    calcPerView();
    if (oldPerView !== perView) {
      // при смене раскладки возвращаемся на первую страницу,
      // чтобы не выйти за пределы нового количества страниц
      goToPage(0);
    }
  });

  // Инициализация
  calcPerView();
  goToPage(0);
}());
