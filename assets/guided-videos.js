/* Guided jamovi videos: links such as chapter-04.html#video-4-2 open the video's tab,
   and a video stops when its tab is hidden or another video starts. */
(function () {
  "use strict";
  const pauseOthers = keep => document.querySelectorAll("video.guided-video").forEach(v => { if (v !== keep) v.pause(); });

  function openFromLink() {
    const box = /^#video-[\w-]+$/.test(location.hash) && document.getElementById(location.hash.slice(1));
    if (!box) return;
    const pane = box.closest(".tab-pane");
    const tab = pane && document.querySelector(`[data-bs-toggle="tab"][href="#${pane.id}"], [data-bs-toggle="tab"][data-bs-target="#${pane.id}"]`);
    if (tab && window.bootstrap) window.bootstrap.Tab.getOrCreateInstance(tab).show();
    setTimeout(() => box.scrollIntoView({ block: "center" }), 250);   // after the tab has faded in
  }

  document.addEventListener("play", e => { if (e.target.matches("video.guided-video")) pauseOthers(e.target); }, true);
  document.addEventListener("hidden.bs.tab", () => document.querySelectorAll("video.guided-video").forEach(v => { if (!v.offsetParent) v.pause(); }));
  window.addEventListener("hashchange", openFromLink);
  window.addEventListener("load", () => setTimeout(openFromLink, 100));   // after Quarto restores the remembered tab
})();
