/* Marca Fashion theme interactions (vanilla, no dependencies). */
(function () {
	"use strict";
	var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	function $(s, c) { return (c || document).querySelector(s); }
	function $all(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

	/* ---------- scroll reveals ---------- */
	var io = null;
	if ("IntersectionObserver" in window) {
		io = new IntersectionObserver(function (entries) {
			entries.forEach(function (e) {
				if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
			});
		}, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
	}
	function observeReveals(root) {
		$all(".rv", root).forEach(function (el) {
			if (el.classList.contains("in")) return;
			if (io) io.observe(el); else el.classList.add("in");
		});
	}
	observeReveals(document);
	if ("MutationObserver" in window) {
		new MutationObserver(function (muts) {
			muts.forEach(function (m) {
				Array.prototype.forEach.call(m.addedNodes || [], function (n) {
					if (n.nodeType === 1) observeReveals(n);
				});
			});
		}).observe(document.body, { childList: true, subtree: true });
	}

	/* ---------- header: solid on scroll shadow already handled by CSS (always solid) ---------- */

	/* ---------- mobile drawer ---------- */
	var drawer = $("[data-mf-drawer]"), overlay = $(".drawer-overlay");
	function setDrawer(open) {
		if (!drawer) return;
		drawer.classList.toggle("open", open);
		if (overlay) overlay.classList.toggle("open", open);
		drawer.setAttribute("aria-hidden", open ? "false" : "true");
		document.body.style.overflow = open ? "hidden" : "";
	}
	$all("[data-mf-drawer-open]").forEach(function (b) { b.addEventListener("click", function () { setDrawer(true); }); });
	$all("[data-mf-drawer-close]").forEach(function (b) { b.addEventListener("click", function () { setDrawer(false); }); });

	/* ---------- gender switch (visual) ---------- */
	var gender = $("[data-mf-gender]");
	if (gender) {
		$all("button", gender).forEach(function (b) {
			b.addEventListener("click", function () {
				$all("button", gender).forEach(function (x) { x.classList.remove("on"); });
				b.classList.add("on");
			});
		});
	}

	/* ---------- accordions (.acc / .fcol / .dn-group) ---------- */
	$all("[data-mf-acc-head]").forEach(function (head) {
		head.addEventListener("click", function () {
			var group = head.closest("[data-mf-acc]");
			if (group) group.classList.toggle("open");
		});
	});

	/* ---------- search overlay ---------- */
	var search = $("[data-mf-search]");
	function setSearch(open) {
		if (!search) return;
		search.classList.toggle("open", open);
		if (open) { var i = $("input", search); if (i) i.focus(); }
	}
	$all("[data-mf-search-open]").forEach(function (b) { b.addEventListener("click", function () { setSearch(true); }); });
	$all("[data-mf-search-close]").forEach(function (b) { b.addEventListener("click", function () { setSearch(false); }); });
	document.addEventListener("keydown", function (e) { if (e.key === "Escape") { setSearch(false); setDrawer(false); } });

	/* ---------- hero carousel ---------- */
	var hero = $("[data-mf-hero]");
	if (hero) {
		var slides = $all(".hslide", hero), texts = $all(".hero-text", hero);
		var numEl = $("[data-mf-hero-num]", hero), fillEl = $("[data-mf-hero-fill]", hero);
		var total = slides.length, idx = 0, timer = null, DUR = 6500;
		hero.style.setProperty("--mf-hero-dur", (DUR / 1000) + "s");
		function show(n) {
			idx = (n + total) % total;
			slides.forEach(function (s, i) { s.classList.toggle("is-active", i === idx); });
			texts.forEach(function (t, i) { t.classList.toggle("is-active", i === idx); });
			if (numEl) numEl.textContent = "0" + (idx + 1);
			if (fillEl && !reduce) {
				fillEl.classList.remove("run"); void fillEl.offsetWidth; fillEl.classList.add("run");
			}
		}
		function next() { show(idx + 1); }
		function start() { if (reduce || total < 2) return; stop(); timer = setInterval(next, DUR); if (fillEl) { fillEl.classList.remove("run"); void fillEl.offsetWidth; fillEl.classList.add("run"); } }
		function stop() { if (timer) { clearInterval(timer); timer = null; } }
		var prev = $("[data-mf-hero-prev]", hero), nxt = $("[data-mf-hero-next]", hero);
		if (prev) prev.addEventListener("click", function () { show(idx - 1); start(); });
		if (nxt) nxt.addEventListener("click", function () { show(idx + 1); start(); });
		document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
		show(0); start();
	}

	/* ---------- generic carousels ---------- */
	$all("[data-mf-carousel]").forEach(function (car) {
		var track = $("[data-mf-car-track]", car);
		if (!track) return;
		function amount() { return Math.min(track.clientWidth * 0.8, 680); }
		var p = $("[data-mf-car-prev]", car), n = $("[data-mf-car-next]", car);
		if (p) p.addEventListener("click", function () { track.scrollBy({ left: -amount(), behavior: "smooth" }); });
		if (n) n.addEventListener("click", function () { track.scrollBy({ left: amount(), behavior: "smooth" }); });

		if (car.hasAttribute("data-mf-dots")) {
			var items = $all(":scope > *", track), dotsWrap = document.createElement("div");
			dotsWrap.className = "car-dots";
			items.forEach(function (_, i) {
				var d = document.createElement("button");
				d.className = "cdot" + (i === 0 ? " on" : "");
				d.setAttribute("aria-label", "Ga naar " + (i + 1));
				d.addEventListener("click", function () {
					var first = items[0];
					var step = first ? first.getBoundingClientRect().width + 16 : track.clientWidth;
					track.scrollTo({ left: i * step, behavior: "smooth" });
				});
				dotsWrap.appendChild(d);
			});
			car.appendChild(dotsWrap);
			track.addEventListener("scroll", function () {
				var first = items[0];
				var step = first ? first.getBoundingClientRect().width + 16 : track.clientWidth;
				var cur = Math.min(items.length - 1, Math.round(track.scrollLeft / step));
				$all(".cdot", dotsWrap).forEach(function (d, i) { d.classList.toggle("on", i === cur); });
			}, { passive: true });
		}
	});

	/* ---------- shop filter (homepage) ---------- */
	var shop = $("[data-mf-shop]");
	if (shop) {
		var tabsWrap = $("[data-mf-tabs]", shop), chipsWrap = $("[data-mf-chips]", shop);
		var grid = $("[data-mf-grid]", shop), countEl = $("[data-mf-count]", shop);
		var moreWrap = $("[data-mf-more]", shop), moreBtn = $("[data-mf-more-btn]", shop), sortSel = $("[data-mf-sort]", shop);
		var cells = $all(".mf-cell", grid);
		var state = { cat: "Alle", brand: null, sale: false, sort: "rec", visible: 8 };
		var PER = 8;

		function card(cell) { return cell.querySelector(".card"); }
		function matches(cell) {
			var c = card(cell); if (!c) return false;
			if (state.cat !== "Alle" && c.getAttribute("data-cat") !== state.cat) return false;
			if (state.sale && c.getAttribute("data-sale") !== "1") return false;
			if (state.brand && c.getAttribute("data-brand") !== state.brand) return false;
			return true;
		}
		function num(cell, attr) { return parseFloat(card(cell).getAttribute(attr)) || 0; }
		function render() {
			var list = cells.filter(matches);
			if (state.sort === "asc") list.sort(function (a, b) { return num(a, "data-price") - num(b, "data-price"); });
			else if (state.sort === "desc") list.sort(function (a, b) { return num(b, "data-price") - num(a, "data-price"); });
			else if (state.sort === "new") list.sort(function (a, b) { return num(b, "data-ts") - num(a, "data-ts"); });
			// reorder + show/hide
			cells.forEach(function (c) { c.style.display = "none"; });
			list.forEach(function (c, i) {
				grid.appendChild(c);
				c.style.display = i < state.visible ? "" : "none";
			});
			var active = state.cat !== "Alle" || state.brand || state.sale;
			if (countEl) {
				countEl.innerHTML = active
					? "<b>" + list.length + "</b> " + (list.length === 1 ? "product" : "producten") + " gevonden"
					: "Toont de volledige collectie";
			}
			if (moreWrap) {
				if (state.visible < list.length) { moreWrap.style.display = ""; if (moreBtn) moreBtn.textContent = "Toon meer (" + (list.length - state.visible) + ")"; }
				else moreWrap.style.display = "none";
			}
			observeReveals(grid);
			updateChips();
		}
		function updateChips() {
			if (!chipsWrap) return;
			$all(".chip", chipsWrap).forEach(function (chip) {
				var b = chip.getAttribute("data-brand");
				var n = cells.filter(function (cell) {
					var c = card(cell); if (!c) return false;
					if (state.cat !== "Alle" && c.getAttribute("data-cat") !== state.cat) return false;
					if (state.sale && c.getAttribute("data-sale") !== "1") return false;
					return c.getAttribute("data-brand") === b;
				}).length;
				chip.style.display = n ? "" : "none";
				var ct = chip.querySelector(".ct"); if (ct) ct.textContent = n;
				chip.classList.toggle("active", state.brand === b);
			});
		}
		if (tabsWrap) $all(".tab", tabsWrap).forEach(function (tab) {
			tab.addEventListener("click", function () {
				if (tab.hasAttribute("data-sale")) {
					state.sale = !state.sale;
					tab.classList.toggle("active", state.sale);
				} else {
					state.cat = tab.getAttribute("data-cat"); state.sale = false; state.brand = null;
					$all(".tab", tabsWrap).forEach(function (t) { t.classList.toggle("active", t === tab && !t.hasAttribute("data-sale")); });
				}
				state.visible = PER; render();
			});
		});
		if (chipsWrap) $all(".chip", chipsWrap).forEach(function (chip) {
			chip.addEventListener("click", function () {
				var b = chip.getAttribute("data-brand");
				state.brand = (state.brand === b) ? null : b;
				state.visible = PER; render();
			});
		});
		if (sortSel) sortSel.addEventListener("change", function () { state.sort = sortSel.value; render(); });
		if (moreBtn) moreBtn.addEventListener("click", function () { state.visible += PER; render(); });
		render();
	}

	/* ---------- newsletter popup ---------- */
	var pop = $("[data-mf-news]");
	function newsSeen() { try { return localStorage.getItem("mcf_news_seen"); } catch (e) { return true; } }
	function markSeen() { try { localStorage.setItem("mcf_news_seen", "1"); } catch (e) {} }
	if (pop && !newsSeen()) {
		setTimeout(function () { pop.style.display = "flex"; }, 10000);
		pop.addEventListener("click", function (e) { if (e.target === pop) { pop.style.display = "none"; markSeen(); } });
		$all("[data-mf-news-close]", pop).forEach(function (b) { b.addEventListener("click", function () { pop.style.display = "none"; markSeen(); }); });
		var nf = $("[data-mf-news-submit]", pop);
		if (nf) nf.addEventListener("submit", function (e) {
			e.preventDefault();
			var email = $("input", nf);
			if (email && email.value.indexOf("@") > -1) {
				var form = $("[data-mf-news-form]", pop), done = $("[data-mf-news-done]", pop);
				if (form) form.style.display = "none";
				if (done) done.style.display = "block";
				markSeen();
				setTimeout(function () { pop.style.display = "none"; }, 2400);
			}
		});
	}
	// inline newsletter
	var inlineForm = $("[data-mf-news-inline-form]");
	if (inlineForm) inlineForm.addEventListener("submit", function (e) {
		e.preventDefault();
		var email = $("input", inlineForm);
		if (email && email.value.indexOf("@") > -1) {
			inlineForm.style.display = "none";
			var done = $("[data-mf-news-inline-done]");
			if (done) done.style.display = "block";
		}
	});

	/* ---------- PDP: sizes, qty, sticky, gallery ---------- */
	var sizesWrap = $("[data-mf-sizes]"), sizeInput = $("[data-mf-size-input]");
	if (sizesWrap) $all(".pdp-size", sizesWrap).forEach(function (b) {
		b.addEventListener("click", function () {
			$all(".pdp-size", sizesWrap).forEach(function (x) { x.classList.remove("active"); });
			b.classList.add("active");
			if (sizeInput) sizeInput.value = b.getAttribute("data-size");
		});
	});
	var qtyInput = $("[data-mf-qty-input]");
	$all("[data-mf-qty]").forEach(function (b) {
		b.addEventListener("click", function () {
			if (!qtyInput) return;
			var v = Math.max(1, (parseInt(qtyInput.value, 10) || 1) + parseInt(b.getAttribute("data-mf-qty"), 10));
			qtyInput.value = v;
		});
	});
	var sticky = $("[data-mf-sticky]"), buyrow = $("[data-mf-buyrow]"), buyForm = $("[data-mf-buy]");
	if (sticky && buyrow && "IntersectionObserver" in window) {
		new IntersectionObserver(function (entries) {
			sticky.classList.toggle("show", !entries[0].isIntersecting);
		}, { rootMargin: "-40px 0px 0px 0px" }).observe(buyrow);
	}
	var stickyBuy = $("[data-mf-sticky-buy]");
	if (stickyBuy && buyForm) stickyBuy.addEventListener("click", function (e) {
		e.preventDefault();
		if (typeof buyForm.requestSubmit === "function") buyForm.requestSubmit();
		else buyForm.submit();
	});
	// gallery thumbnails swap main image
	var galMain = $("[data-mf-gallery-main]");
	if (galMain) {
		var mainImg = galMain.querySelector("img");
		$all(".gallery-thumbs .thumb").forEach(function (t) {
			t.addEventListener("click", function () {
				var img = t.querySelector("img"); if (!img || !mainImg) return;
				$all(".gallery-thumbs .thumb").forEach(function (x) { x.classList.remove("active"); });
				t.classList.add("active");
				mainImg.src = img.src;
			});
		});
	}
})();
