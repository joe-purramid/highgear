// Click-to-load YouTube facade. Each .yt link becomes a real button; pressing
// it swaps in the privacy-enhanced player and moves focus to it.
(function () {
  // Rotate the featured video on each page load. The featured slot swaps
  // places with a randomly chosen populated small video. Empty placeholder
  // slots are never touched, so they stay last. Without JS the page keeps
  // its built order (first video featured).
  var featured = document.querySelector(".video--featured");
  if (featured) {
    var slots = [featured].concat(
      Array.prototype.filter.call(document.querySelectorAll(".more-videos li.video"), function (li) {
        return li.querySelector("a.yt[data-yt]");
      })
    );
    var pick = slots[Math.floor(Math.random() * slots.length)];
    if (pick !== featured && featured.querySelector("a.yt[data-yt]")) {
      var parts = function (el) {
        return {
          frame: el.querySelector(".video__frame"),
          title: el.querySelector(".video__title"),
          event: el.querySelector(".video__event"),
        };
      };
      var a = parts(featured);
      var b = parts(pick);
      ["frame", "title", "event"].forEach(function (key) {
        var html = a[key].innerHTML;
        a[key].innerHTML = b[key].innerHTML;
        b[key].innerHTML = html;
      });
    }
  }

  document.querySelectorAll("a.yt[data-yt]").forEach(function (link) {
    var id = link.getAttribute("data-yt");
    var title = link.getAttribute("data-title") || "High Gear";

    var button = document.createElement("button");
    button.type = "button";
    button.className = link.className;
    button.setAttribute("style", link.getAttribute("style") || "");
    button.innerHTML = link.innerHTML;
    link.replaceWith(button);

    button.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      // autoplay=1 only starts the video the visitor just asked to play.
      iframe.src =
        "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
      iframe.title = "High Gear performs " + title + " — YouTube video";
      iframe.loading = "lazy";
      iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      button.replaceWith(iframe);
      iframe.focus();
    });
  });
})();
