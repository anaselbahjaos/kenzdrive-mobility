(function () {
  const KD = window.KENZDRIVE;
  let lang = localStorage.getItem("kd_lang") || "fr";
  let favs = JSON.parse(localStorage.getItem("kd_favs") || "[]");
  let compareIds = JSON.parse(localStorage.getItem("kd_compare") || "[]");

  const t = (k) => (KD.i18n[lang] && KD.i18n[lang][k]) || KD.i18n.fr[k] || k;
  const fmt = (n) => new Intl.NumberFormat("fr-FR").format(Math.round(n));

  function toast(msg) {
    const el = document.getElementById("kdToast");
    const txt = document.getElementById("kdToastTxt");
    if (!el || !txt) return;
    txt.textContent = msg;
    el.classList.add("show");
    clearTimeout(window._kdt);
    window._kdt = setTimeout(() => el.classList.remove("show"), 2600);
  }

  window.toggleKdFav = function (carId) {
    const idx = favs.indexOf(carId);
    if (idx > -1) favs.splice(idx, 1);
    else favs.push(carId);
    localStorage.setItem("kd_favs", JSON.stringify(favs));
    renderPage();
  };

  window.toggleCompareCar = function (carId) {
    const idx = compareIds.indexOf(carId);
    if (idx > -1) compareIds.splice(idx, 1);
    else { if (compareIds.length >= 2) compareIds.shift(); compareIds.push(carId); }
    localStorage.setItem("kd_compare", JSON.stringify(compareIds));
    updateCompareDock();
  };

  function updateCompareDock() {
    const dock = document.getElementById("kdCompareDock");
    const cnt = document.getElementById("cmpCount");
    if (!dock) return;
    if (cnt) cnt.textContent = compareIds.length;
    dock.classList.toggle("show", compareIds.length > 0);
  }

  document.getElementById("clearCompareBtn")?.addEventListener("click", () => {
    compareIds = []; localStorage.setItem("kd_compare", "[]"); updateCompareDock();
  });

  document.getElementById("openCompareModalBtn")?.addEventListener("click", () => {
    const cars = compareIds.map((id) => KD.cars.find((c) => c.id === id)).filter(Boolean);
    const body = document.getElementById("compareTableBody");
    if (cars.length < 2) {
      body.innerHTML = `<p class="small text-muted-kd">${lang === "ar" ? "اختر سيارتين للمقارنة بينهما." : "Sélectionnez 2 véhicules pour comparer."}</p>`;
    } else {
      const [a, b] = cars;
      body.innerHTML = `
        <table class="table table-bordered small align-middle mb-0">
          <thead><tr><th>${lang === "ar" ? "المعيار" : "Critère"}</th><th>${a.name}</th><th>${b.name}</th></tr></thead>
          <tbody>
            <tr><td><strong>${lang === "ar" ? "السعر / يوم" : "Tarif / jour"}</strong></td><td class="text-accent fw-bold" dir="ltr">${a.price} DH</td><td class="text-accent fw-bold" dir="ltr">${b.price} DH</td></tr>
            <tr><td><strong>${lang === "ar" ? "المدينة" : "Ville"}</strong></td><td>${a.city}</td><td>${b.city}</td></tr>
            <tr><td><strong>${t("lbl_fuel")}</strong></td><td>${lang === "ar" ? a.fuel_ar : a.fuel}</td><td>${lang === "ar" ? b.fuel_ar : b.fuel}</td></tr>
            <tr><td><strong>${t("lbl_gear")}</strong></td><td>${lang === "ar" ? a.gear_ar : a.gear}</td><td>${lang === "ar" ? b.gear_ar : b.gear}</td></tr>
            <tr><td><strong>${t("lbl_seats")}</strong></td><td>${a.seats}</td><td>${b.seats}</td></tr>
            <tr><td><strong>${t("lbl_dep")}</strong></td><td dir="ltr">${a.deposit}</td><td dir="ltr">${b.deposit}</td></tr>
          </tbody>
        </table>`;
    }
    new bootstrap.Modal(document.getElementById("compareModal")).show();
  });

  function carCardHTML(c, colClass = "col-md-6 col-lg-4") {
    const isFav = favs.includes(c.id);
    const catLbl = lang === "ar" ? c.cat_ar : c.cat_fr;
    const gearLbl = lang === "ar" ? c.gear_ar : c.gear;
    const fuelLbl = lang === "ar" ? c.fuel_ar : c.fuel;
    return `
      <div class="${colClass} kd-reveal">
        <div class="car-card">
          <div class="car-img-box">
            <span class="car-badge-cat">${catLbl}</span>
            <button type="button" class="car-fav-btn ${isFav ? "active" : ""}" onclick="event.preventDefault(); toggleKdFav(${c.id});">
              <i class="bi ${isFav ? "bi-heart-fill" : "bi-heart"}"></i>
            </button>
            <a href="voiture.html?id=${c.id}" class="d-block w-100 h-100">
              <img src="${c.img}" alt="${c.name}" onerror="kdImgFallback(this, '${c.img}')" />
            </a>
          </div>
          <div class="p-3 d-flex flex-column justify-content-between flex-grow-1">
            <div>
              <div class="d-flex justify-content-between xsmall text-muted-kd fw-semibold mb-1">
                <span><i class="bi bi-geo-alt text-accent me-1"></i>${c.city}</span>
                <span>${fuelLbl} • ${gearLbl}</span>
              </div>
              <a href="voiture.html?id=${c.id}" class="h6 fw-bold d-block text-decoration-none text-reset mb-2">${c.name}</a>
              <p class="xsmall text-muted-kd mb-3">${lang === "ar" ? c.desc_ar : c.desc_fr}</p>
            </div>
            <div class="pt-2 border-top d-flex justify-content-between align-items-center gap-2">
              <div><strong class="font-mono fs-5 text-accent" dir="ltr">${c.price} DH</strong> <span class="xsmall text-muted-kd">${t("per_day")}</span></div>
              <div class="d-flex gap-1">
                <button type="button" class="btn btn-outline-kd btn-sm px-2 py-1 xsmall" title="Comparer" onclick="toggleCompareCar(${c.id})"><i class="bi bi-arrow-left-right"></i></button>
                <a href="voiture.html?id=${c.id}" class="btn btn-ink btn-sm px-3 py-1 xsmall">${t("cta_book")}</a>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }

  /* =================================================
     NEW HERO 3-MODEL INTERACTIVE SHOWCASE (index.html)
     ================================================= */
  function initHeroShowcase() {
    const stageImg = document.getElementById("heroStageImg");
    const stageName = document.getElementById("heroStageName");
    const stageSpecs = document.getElementById("heroStageSpecs");
    const stagePrice = document.getElementById("heroStagePrice");
    const stageLink = document.getElementById("heroStageLink");
    const switchWrap = document.getElementById("heroModelSwitches");
    if (!stageImg || !switchWrap) return;

    const featuredIds = [6, 7, 9]; // Evoque, Mercedes C, Tesla Model 3
    let activeIdx = 0;

    const drawStage = () => {
      const car = KD.cars.find((c) => c.id === featuredIds[activeIdx]) || KD.cars[0];
      stageImg.style.opacity = "0";
      setTimeout(() => {
        stageImg.src = car.img;
        stageImg.style.display = "block";
        stageImg.parentElement.querySelector(".kd-fallback")?.remove();
        stageImg.style.opacity = "1";
      }, 150);
      stageName.textContent = car.name;
      stageSpecs.textContent = `${car.city} • ${lang === "ar" ? car.fuel_ar : car.fuel} • ${lang === "ar" ? car.gear_ar : car.gear}`;
      stagePrice.textContent = `${car.price} DH ${t("per_day")}`;
      stageLink.href = `voiture.html?id=${car.id}`;

      switchWrap.innerHTML = featuredIds
        .map((fid, i) => {
          const c = KD.cars.find((x) => x.id === fid);
          return `<button type="button" class="model-switch-pill ${i === activeIdx ? "active" : ""}" data-hi="${i}">
            <div class="text-truncate">${c.name.split(" ")[0]} ${c.name.split(" ")[1]}</div>
            <small class="text-muted-kd" dir="ltr">${c.price} DH</small>
          </button>`;
        })
        .join("");

      switchWrap.querySelectorAll(".model-switch-pill").forEach((b) => {
        b.onclick = () => { activeIdx = Number(b.dataset.hi); drawStage(); };
      });
    };
    drawStage();

    // Expanding Category Strip
    const catStrip = document.getElementById("homeCatAccordion");
    if (catStrip) {
      catStrip.innerHTML = KD.categories
        .map(
          (cat) => `
          <a href="flotte.html?cat=${cat.cat}" class="cat-tile">
            <img src="${cat.img}" alt="" onerror="this.style.display='none'" />
            <div class="cat-tile-inner d-flex justify-content-between align-items-center">
              <span class="badge bg-dark bg-opacity-75">${cat.count} ${lang === "ar" ? "سيارات" : "modèles"}</span>
              <i class="bi bi-arrow-up-right text-accent"></i>
            </div>
            <div class="cat-tile-inner">
              <div class="h5 fw-bold mb-1">${lang === "ar" ? cat.title_ar : cat.title_fr}</div>
              <div class="xsmall opacity-75" dir="ltr">${lang === "ar" ? "ابتداءً من" : "Dès"} ${cat.price}</div>
            </div>
          </a>`
        )
        .join("");
    }
  }

  const heroSearchForm = document.getElementById("heroQuickSearchForm");
  if (heroSearchForm) {
    const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
    const in4Days = new Date(); in4Days.setDate(in4Days.getDate() + 4);
    document.getElementById("hsStart").value = tomorrow.toISOString().slice(0, 10);
    document.getElementById("hsEnd").value = in4Days.toISOString().slice(0, 10);

    heroSearchForm.onsubmit = (e) => {
      e.preventDefault();
      localStorage.setItem("kd_search_state", JSON.stringify({
        city: document.getElementById("hsCity").value,
        cat: document.getElementById("hsCat").value,
        start: document.getElementById("hsStart").value,
        end: document.getElementById("hsEnd").value
      }));
      window.location.href = "flotte.html";
    };
  }

  /* =================================================
     FLEET FILTERING PORTAL (flotte.html)
     ================================================= */
  if (document.getElementById("fleetCatalogGrid")) {
    const citySel = document.getElementById("flCity");
    const gearSel = document.getElementById("flGear");
    const fuelSel = document.getElementById("flFuel");
    const priceRng = document.getElementById("flPrice");
    const priceLbl = document.getElementById("flPriceLbl");
    const searchEl = document.getElementById("flSearch");
    const catBtns = document.querySelectorAll("#flCatBtns button");
    let activeCat = new URLSearchParams(window.location.search).get("cat") || "all";

    const stRaw = localStorage.getItem("kd_search_state");
    if (stRaw) {
      try {
        const st = JSON.parse(stRaw);
        if (st.city && st.city !== "all") citySel.value = st.city;
        if (st.cat && st.cat !== "all") activeCat = st.cat;
      } catch (e) {}
    }

    window.applyFleetFilters = function () {
      const q = (searchEl?.value || "").toLowerCase();
      const ct = citySel?.value || "all";
      const gr = gearSel?.value || "all";
      const fl = fuelSel?.value || "all";
      const maxP = Number(priceRng?.value || 2000);
      if (priceLbl) priceLbl.textContent = `${maxP} DH`;

      const list = KD.cars.filter((c) => {
        return (activeCat === "all" || c.cat === activeCat) &&
               (ct === "all" || c.city === ct) &&
               (gr === "all" || c.gear === gr) &&
               (fl === "all" || c.fuel === fl) &&
               c.price <= maxP &&
               (!q || c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q));
      });

      document.getElementById("fleetCountLbl").textContent = lang === "ar" ? `${list.length} سيارات متوفرة` : `${list.length} véhicules disponibles`;
      document.getElementById("fleetCatalogGrid").innerHTML = list.length
        ? list.map((c) => carCardHTML(c)).join("")
        : `<div class="col-12 text-center py-5 text-muted-kd">${lang === "ar" ? "لا توجد سيارات مطابقة." : "Aucun véhicule trouvé."}</div>`;
    };

    catBtns.forEach((b) => {
      if (b.dataset.cat === activeCat) {
        catBtns.forEach((x) => x.classList.replace("btn-accent", "btn-outline-kd"));
        b.classList.replace("btn-outline-kd", "btn-accent");
      }
      b.onclick = () => {
        catBtns.forEach((x) => x.classList.replace("btn-accent", "btn-outline-kd"));
        b.classList.replace("btn-outline-kd", "btn-accent");
        activeCat = b.dataset.cat;
        window.applyFleetFilters();
      };
    });

    [citySel, gearSel, fuelSel, priceRng, searchEl].forEach((el) => {
      el?.addEventListener("input", window.applyFleetFilters);
      el?.addEventListener("change", window.applyFleetFilters);
    });
  }

  /* =================================================
     DEDICATED VEHICLE PAGE (voiture.html?id=X)
     ================================================= */
  function renderVehicleDetail() {
    const root = document.getElementById("vdpRoot");
    if (!root) return;
    const id = Number(new URLSearchParams(window.location.search).get("id")) || 1;
    const car = KD.cars.find((x) => x.id === id) || KD.cars[0];

    document.title = `${car.name} | KENZDRIVE®`;
    document.getElementById("vdpName").textContent = car.name;
    document.getElementById("vdpCat").textContent = lang === "ar" ? car.cat_ar : car.cat_fr;
    document.getElementById("vdpCity").textContent = car.city;
    document.getElementById("vdpRate").textContent = `${car.price} DH`;
    document.getElementById("vdpDesc").textContent = lang === "ar" ? car.desc_ar : car.desc_fr;
    document.getElementById("vdpSpecGear").textContent = lang === "ar" ? car.gear_ar : car.gear;
    document.getElementById("vdpSpecFuel").textContent = lang === "ar" ? car.fuel_ar : car.fuel;
    document.getElementById("vdpSpecSeats").textContent = car.seats;
    document.getElementById("vdpSpecDep").textContent = car.deposit;

    const mainStage = document.getElementById("vdpMainStage");
    const thumbs = document.getElementById("vdpThumbs");
    let curImg = 0;
    const drawPhoto = () => {
      const src = car.gallery[curImg];
      mainStage.innerHTML = `<span class="car-badge-cat" dir="ltr">${curImg + 1} / ${car.gallery.length}</span><img src="${src}" alt="${car.name}" onerror="kdImgFallback(this, '${src}')" />`;
      thumbs.querySelectorAll(".vdp-thumb").forEach((th, i) => th.classList.toggle("active", i === curImg));
    };
    thumbs.innerHTML = car.gallery.map((src, i) => `<div class="vdp-thumb ${i === 0 ? "active" : ""}" data-i="${i}"><img src="${src}" alt="" onerror="kdImgFallback(this, '${i + 1}')" /></div>`).join("");
    thumbs.querySelectorAll(".vdp-thumb").forEach((th) => th.onclick = () => { curImg = Number(th.dataset.i); drawPhoto(); });
    drawPhoto();

    const startEl = document.getElementById("vdpStart");
    const endEl = document.getElementById("vdpEnd");
    const pickCityEl = document.getElementById("vdpCitySelect");
    pickCityEl.value = car.city;

    const stSaved = JSON.parse(localStorage.getItem("kd_search_state") || "{}");
    const d1 = new Date(); d1.setDate(d1.getDate() + 1);
    const d2 = new Date(); d2.setDate(d2.getDate() + 5);
    startEl.value = stSaved.start || d1.toISOString().slice(0, 10);
    endEl.value = stSaved.end || d2.toISOString().slice(0, 10);

    const optIns = document.getElementById("optInsurance");
    const optGps = document.getElementById("optGps");
    const optBaby = document.getElementById("optBaby");
    const optAirport = document.getElementById("optAirport");

    let calcSummary = {};
    const recalc = () => {
      const sDate = new Date(startEl.value);
      const eDate = new Date(endEl.value);
      let days = Math.ceil((eDate - sDate) / (1000 * 60 * 60 * 24));
      if (isNaN(days) || days < 1) days = 1;

      const baseCost = days * car.price;
      let discRate = days >= 14 ? 0.18 : days >= 7 ? 0.1 : 0;
      const discAmt = Math.round(baseCost * discRate);

      let extrasDaily = 0;
      const extrasLabels = [];
      if (optIns.checked) { extrasDaily += 90; extrasLabels.push("Zéro Franchise"); }
      if (optGps.checked) { extrasDaily += 45; extrasLabels.push("GPS/Wi-Fi 4G"); }
      if (optBaby.checked) { extrasDaily += 30; extrasLabels.push("Siège Bébé"); }
      const airportFee = optAirport.checked && days < 5 ? 150 : 0;
      if (optAirport.checked) extrasLabels.push("Livraison Aéroport");

      const extrasTotal = extrasDaily * days + airportFee;
      const finalTotal = baseCost - discAmt + extrasTotal;

      document.getElementById("vdpDaysCount").textContent = `${days} ${lang === "ar" ? "أيام" : "jour(s)"}`;
      document.getElementById("vdpBaseCost").textContent = `${fmt(baseCost)} DH`;
      document.getElementById("vdpDiscRow").textContent = discAmt > 0 ? `-${fmt(discAmt)} DH (-${discRate * 100}%)` : "0 DH";
      document.getElementById("vdpExtrasCost").textContent = `${fmt(extrasTotal)} DH`;
      document.getElementById("vdpGrandTotal").textContent = `${fmt(finalTotal)} DH`;

      calcSummary = { carName: car.name, city: pickCityEl.value, start: startEl.value, end: endEl.value, days, extras: extrasLabels.join(", ") || "Aucune", total: `${fmt(finalTotal)} DH` };
    };

    [startEl, endEl, pickCityEl, optIns, optGps, optBaby, optAirport].forEach((el) => {
      el.addEventListener("input", recalc); el.addEventListener("change", recalc);
    });
    recalc();

    document.getElementById("vdpWaBookBtn").onclick = () => {
      const msg = lang === "ar"
        ? `مرحباً KenzDrive، أود حجز سيارة: ${calcSummary.carName}\nالمدينة: ${calcSummary.city}\nمن: ${calcSummary.start} إلى: ${calcSummary.end} (${calcSummary.days} أيام)\nالإضافات: ${calcSummary.extras}\nالمجموع التقديري: ${calcSummary.total}`
        : `Bonjour KenzDrive®, je souhaite réserver : ${calcSummary.carName}\nAgence : ${calcSummary.city}\nDu : ${calcSummary.start} au ${calcSummary.end} (${calcSummary.days} jours)\nOptions : ${calcSummary.extras}\nTotal estimé : ${calcSummary.total}`;
      window.open(`https://wa.me/${KD.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    };

    document.getElementById("vdpLocalBookForm").onsubmit = (e) => {
      e.preventDefault();
      const client = document.getElementById("vdpClientName").value.trim();
      const phone = document.getElementById("vdpClientPhone").value.trim();
      if (!client || !phone) return;
      const ref = "KD-" + Math.floor(10000 + Math.random() * 90000);
      const list = JSON.parse(localStorage.getItem("kd_reservations") || "[]");
      list.unshift({ ref, client, phone, ...calcSummary, createdAt: new Date().toISOString().slice(0, 10) });
      localStorage.setItem("kd_reservations", JSON.stringify(list));
      document.getElementById("vdpResSuccess").classList.remove("d-none");
      document.getElementById("vdpResRef").textContent = ref;
      e.target.reset();
      toast(lang === "ar" ? "تم تأكيد الحجز التجريبي!" : "Réservation enregistrée avec succès !");
    };

    document.getElementById("vdpOtherCars").innerHTML = KD.cars.filter((x) => x.id !== car.id).slice(0, 4).map((oc) => carCardHTML(oc, "col-md-6 col-lg-3")).join("");
  }

  /* =================================================
     INTERACTIVE MAP (CARTO VOYAGER + ESRI FALLBACK)
     ================================================= */
  function renderMapPage() {
    const mapBox = document.getElementById("kdLeafletMap");
    const listEl = document.getElementById("agenciesListGrid");
    if (!mapBox || !listEl) return;

    listEl.innerHTML = KD.agencies
      .map(
        (ag, i) => `
        <div class="col-md-4">
          <div class="kd-card p-3 h-100 agency-card" style="cursor:pointer;" data-idx="${i}">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <strong class="text-accent">${ag.city}</strong>
              <span class="xsmall badge bg-dark text-white" dir="ltr">${ag.hours}</span>
            </div>
            <div class="small fw-semibold mb-1">${lang === "ar" ? ag.hub_ar : ag.hub_fr}</div>
            <div class="xsmall text-muted-kd" dir="ltr">${ag.phone}</div>
          </div>
        </div>`
      )
      .join("");

    if (typeof L !== "undefined") {
      if (window._kdMap) { window._kdMap.remove(); }
      const map = L.map("kdLeafletMap").setView([32.6, -6.9], 6);
      window._kdMap = map;

      let layer = L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        maxZoom: 19,
        attribution: "&copy; CARTO &copy; OpenStreetMap"
      }).addTo(map);

      let errs = 0;
      layer.on("tileerror", () => {
        errs++;
        if (errs === 3) {
          map.removeLayer(layer);
          L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
            maxZoom: 19,
            attribution: "Esri"
          }).addTo(map);
        }
      });

      const markers = KD.agencies.map((ag) => {
        return L.marker([ag.lat, ag.lng])
          .addTo(map)
          .bindPopup(`<strong>KENZDRIVE® ${ag.city}</strong><br>${lang === "ar" ? ag.hub_ar : ag.hub_fr}<br><small dir="ltr">${ag.hours}</small>`);
      });

      listEl.querySelectorAll(".agency-card").forEach((card) => {
        card.onclick = () => {
          const idx = Number(card.dataset.idx);
          const ag = KD.agencies[idx];
          map.flyTo([ag.lat, ag.lng], 12, { duration: 1.0 });
          markers[idx].openPopup();
        };
      });
    }
  }

  function renderJournalAndArticles() {
    const drawArts = (targetId) => {
      const el = document.getElementById(targetId);
      if (!el) return;
      el.innerHTML = KD.articles
        .map(
          (a) => `
          <div class="col-md-6 col-lg-3 kd-reveal">
            <a href="article.html?id=${a.id}" class="kd-card overflow-hidden h-100 d-flex flex-column text-decoration-none text-reset">
              <div class="kd-art-img"><img src="${a.img}" alt="" onerror="kdImgFallback(this, '${a.img}')" /></div>
              <div class="p-3 d-flex flex-column justify-content-between flex-grow-1">
                <div>
                  <div class="xsmall text-accent fw-bold mb-1">${lang === "ar" ? a.cat_ar : a.cat_fr} • ${a.read}</div>
                  <h6 class="fw-bold mb-2">${lang === "ar" ? a.title_ar : a.title_fr}</h6>
                  <p class="xsmall text-muted-kd mb-0">${lang === "ar" ? a.excerpt_ar : a.excerpt_fr}</p>
                </div>
              </div>
            </a>
          </div>`
        )
        .join("");
    };
    drawArts("homeGuidesGrid");
    drawArts("allGuidesGrid");

    if (document.getElementById("kdArticleRoot")) {
      const id = Number(new URLSearchParams(window.location.search).get("id")) || 1;
      const art = KD.articles.find((a) => a.id === id) || KD.articles[0];
      document.getElementById("kdaCat").textContent = `${lang === "ar" ? art.cat_ar : art.cat_fr} • ${art.read} • ${art.date}`;
      document.getElementById("kdaTitle").textContent = lang === "ar" ? art.title_ar : art.title_fr;
      document.getElementById("kdaImg").innerHTML = `<img src="${art.img}" alt="" onerror="kdImgFallback(this, '${art.img}')" />`;
      const secs = lang === "ar" ? art.secs_ar : art.secs_fr;
      document.getElementById("kdaBody").innerHTML = secs.map((s) => `<h4 class="fw-bold mt-4 mb-2">${s.h}</h4><p class="text-muted-kd">${s.p}</p>`).join("");
    }
  }

  function renderReservationsPage() {
    const listBox = document.getElementById("resHistoryContainer");
    if (!listBox) return;
    const list = JSON.parse(localStorage.getItem("kd_reservations") || "[]");
    listBox.innerHTML = list.length
      ? list.map((r) => `
          <div class="kd-card p-3 mb-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div>
              <code class="fw-bold text-accent">${r.ref}</code> • <strong>${r.carName}</strong> (${r.city})
              <div class="xsmall text-muted-kd">${r.client} (<span dir="ltr">${r.phone}</span>) • ${r.start} → ${r.end} (${r.days} j.)</div>
            </div>
            <div class="text-end">
              <div class="fw-bold font-mono text-accent" dir="ltr">${r.total}</div>
              <button class="btn btn-outline-kd btn-sm py-0 px-2 xsmall no-print" onclick="window.print()">${lang === "ar" ? "طباعة" : "Imprimer"}</button>
            </div>
          </div>`).join("")
      : `<div class="kd-card p-4 text-center text-muted-kd small">${lang === "ar" ? "لا توجد حجوزات محفوظة بعد." : "Aucune réservation enregistrée."}</div>`;

    document.getElementById("clearResBtn")?.addEventListener("click", () => {
      localStorage.removeItem("kd_reservations"); renderReservationsPage();
    });
  }

  function renderPage() {
    initHeroShowcase();
    const homeCars = document.getElementById("homeFleetGrid");
    if (homeCars) homeCars.innerHTML = KD.cars.slice(0, 6).map((c) => carCardHTML(c)).join("");
    if (document.getElementById("fleetCatalogGrid")) window.applyFleetFilters();
    renderVehicleDetail();
    renderMapPage();
    renderJournalAndArticles();
    renderReservationsPage();
    updateCompareDock();
  }

  window.applyKdLang = function (target) {
    lang = target;
    localStorage.setItem("kd_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-kd18n]").forEach((el) => { el.innerHTML = t(el.dataset.kd18n); });
    const lBtn = document.getElementById("kdLangBtn");
    if (lBtn) lBtn.textContent = lang === "ar" ? "FR" : "AR";
    renderPage();
  };

  document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "kdLangBtn") window.applyKdLang(lang === "fr" ? "ar" : "fr");
  });

  window.applyKdLang(lang);
})();
