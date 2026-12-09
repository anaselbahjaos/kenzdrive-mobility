(function () {
  const path = window.location.pathname.split("/").pop() || "index.html";
  const isAct = (p) => (p === "index.html" && (path === "" || path === "index.html")) || path.includes(p.replace(".html", "")) ? "active" : "";

  const hMount = document.getElementById("kdHeader");
  const fMount = document.getElementById("kdFooter");

  if (hMount) {
    hMount.innerHTML = `
      <div id="kdProgress" class="kd-progress no-print"></div>
      <header class="kd-header no-print">
        <nav class="navbar navbar-expand-lg py-1">
          <div class="container">
            <a class="kd-brand me-3" href="index.html">
              <span class="kd-brand-badge">K</span>
              <span>KENZDRIVE<span class="text-accent">®</span></span>
            </a>

            <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#kdNav">
              <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="kdNav">
              <ul class="navbar-nav kd-nav-index mx-auto gap-lg-1">
                <li class="nav-item"><a class="nav-link ${isAct("index.html")}" href="index.html"><span class="nav-num">01/</span><span data-kd18n="nav_home"></span></a></li>
                <li class="nav-item"><a class="nav-link ${isAct("flotte.html")}" href="flotte.html"><span class="nav-num">02/</span><span data-kd18n="nav_fleet"></span></a></li>
                <li class="nav-item"><a class="nav-link ${isAct("agences.html")}" href="agences.html"><span class="nav-num">03/</span><span data-kd18n="nav_map"></span></a></li>
                <li class="nav-item"><a class="nav-link ${isAct("journal.html")}" href="journal.html"><span class="nav-num">04/</span><span data-kd18n="nav_journal"></span></a></li>
                <li class="nav-item"><a class="nav-link ${isAct("reservations.html")}" href="reservations.html"><span class="nav-num">05/</span><span data-kd18n="nav_res"></span></a></li>
              </ul>

              <div class="d-flex align-items-center gap-2 mt-2 mt-lg-0">
                <button type="button" id="kdLangBtn" class="btn btn-outline-kd btn-sm px-3 py-1 fw-bold xsmall">AR</button>
                <a href="flotte.html" class="btn btn-accent btn-sm px-3 py-2" data-kd18n="cta_book"></a>
              </div>
            </div>
          </div>
        </nav>
      </header>
    `;
  }

  if (fMount) {
    fMount.innerHTML = `
      <footer class="kd-footer pt-5 pb-4 mt-5 no-print">
        <div class="container">
          <div class="row g-4 pb-4 border-bottom border-secondary border-opacity-25">
            <div class="col-lg-5">
              <div class="kd-brand text-white mb-2"><span class="kd-brand-badge">K</span><span>KENZDRIVE<span class="text-accent">®</span></span></div>
              <p class="small mb-0" data-kd18n="footer_desc"></p>
            </div>
            <div class="col-6 col-lg-3">
              <h6 class="text-white fw-bold small text-uppercase mb-3">Mobilité</h6>
              <ul class="list-unstyled d-grid gap-2">
                <li><a href="flotte.html" data-kd18n="nav_fleet"></a></li>
                <li><a href="agences.html" data-kd18n="nav_map"></a></li>
                <li><a href="reservations.html" data-kd18n="nav_res"></a></li>
              </ul>
            </div>
            <div class="col-6 col-lg-4">
              <h6 class="text-white fw-bold small text-uppercase mb-3">Contact 24/7</h6>
              <ul class="list-unstyled small d-grid gap-2">
                <li><i class="bi bi-whatsapp text-accent me-2"></i><span dir="ltr">+212 6 36 40 98 70</span></li>
                <li><i class="bi bi-envelope text-accent me-2"></i>booking@kenzdrive.ma</li>
                <li><a href="journal.html" data-kd18n="nav_journal"></a></li>
              </ul>
            </div>
          </div>
          <div class="pt-3 text-center xsmall" data-kd18n="footer_copy"></div>
        </div>
      </footer>

      <div id="kdCompareDock" class="compare-dock no-print">
        <span><i class="bi bi-arrow-left-right text-accent me-1"></i> <strong id="cmpCount">0</strong>/2</span>
        <button type="button" id="openCompareModalBtn" class="btn btn-accent btn-sm py-1 px-3 xsmall">Comparer</button>
        <button type="button" id="clearCompareBtn" class="btn btn-sm text-white p-0"><i class="bi bi-x-lg"></i></button>
      </div>

      <div class="modal fade" id="compareModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content border-0 shadow-lg">
            <div class="modal-header border-bottom"><h5 class="modal-title fw-bold">Comparateur Technique</h5><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
            <div class="modal-body" id="compareTableBody"></div>
          </div>
        </div>
      </div>

      <div id="kdToast" class="kd-toast"><i class="bi bi-check-circle-fill text-accent"></i><span id="kdToastTxt"></span></div>
      <a href="https://wa.me/212636409870?text=Bonjour%20KenzDrive%2C%20je%20souhaite%20louer%20un%20v%C3%A9hicule." target="_blank" rel="noopener" class="wa-float no-print" title="WhatsApp"><i class="bi bi-whatsapp"></i></a>
    `;
  }

  window.kdImgFallback = function (imgEl, lbl) {
    const p = imgEl.parentElement;
    if (!p || p.querySelector(".kd-fallback")) return;
    imgEl.style.display = "none";
    const d = document.createElement("div");
    d.className = "kd-fallback";
    d.innerHTML = `<i class="bi bi-car-front-fill fs-3 text-accent mb-1"></i><span class="xsmall">${lbl}</span>`;
    p.appendChild(d);
  };
})();
