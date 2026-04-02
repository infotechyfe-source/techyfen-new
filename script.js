function removeHorizontalScroll() {

  const docWidth = document.documentElement.clientWidth;

  document.querySelectorAll('body *').forEach(function(el) {

    const rect = el.getBoundingClientRect();

    if (rect.right > docWidth) {
      el.style.maxWidth = docWidth + "px";
      el.style.boxSizing = "border-box";
    }

  });

}

window.addEventListener("load", removeHorizontalScroll);
window.addEventListener("resize", removeHorizontalScroll);
