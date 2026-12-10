/* 四个页面共用的脚本:高亮当前导航项、更新页脚年份 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var here = window.location.pathname.split("/").pop();
    if (!here) {
      here = "index.html";
    }

    var links = document.querySelectorAll(".site-nav a");
    for (var i = 0; i < links.length; i++) {
      if (links[i].getAttribute("href") === here) {
        links[i].classList.add("active");
        links[i].setAttribute("aria-current", "page");
      }
    }

    var year = document.getElementById("year");
    if (year) {
      year.textContent = String(new Date().getFullYear());
    }
  });
})();
