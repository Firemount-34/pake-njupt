// NJUPT portal: keep subsystem menus in the same window instead of popups.
(function () {
  var nativeOpen = window.open;
  window.open = function (url) {
    if (url) {
      window.location.href = url;
      return window;
    }
    return nativeOpen.apply(window, arguments);
  };
  document.addEventListener(
    'click',
    function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[target="_blank"]') : null;
      if (a && a.href) {
        e.preventDefault();
        window.location.href = a.href;
      }
    },
    true
  );
})();
