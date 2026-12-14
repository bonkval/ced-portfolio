//#region cat-game.js
var e = "<svg viewBox=\"0 0 32 32\" fill=\"currentColor\" aria-hidden=\"true\"><ellipse cx=\"16\" cy=\"22\" rx=\"8\" ry=\"6\"/><ellipse cx=\"7\" cy=\"13\" rx=\"3\" ry=\"4\" transform=\"rotate(-25 7 13)\"/><ellipse cx=\"14\" cy=\"8\" rx=\"3\" ry=\"4\"/><ellipse cx=\"22\" cy=\"9\" rx=\"3\" ry=\"4\"/><ellipse cx=\"27\" cy=\"15\" rx=\"3\" ry=\"4\" transform=\"rotate(25 27 15)\"/></svg>";
function t(t) {
	let n = document.querySelector(".hero .profile-wrap");
	if (!n) return;
	let r = document.createElement("button");
	r.type = "button", r.className = "cat-secret-trigger", r.setAttribute("aria-label", "Play hide and seek with the hidden cat"), n.append(r);
	let i = document.createElement("section");
	i.className = "cat-game", i.id = "cat-game", i.hidden = !0, i.setAttribute("aria-labelledby", "cat-game-title"), r.setAttribute("aria-controls", i.id), r.setAttribute("aria-expanded", "false"), i.innerHTML = `<header class="cat-game-header"><div><h2 id="cat-game-title">Hide N Seek</h2><p>Kitty's hiding. Think you can keep up?</p></div><div class="cat-game-score" role="img" aria-label="0 of 3 rounds complete">${[
		0,
		1,
		2
	].map((t) => `<span data-cat-score="${t}">${e}</span>`).join("")}</div><button type="button" class="cat-game-close" aria-label="Close cat game"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button></header><div class="cat-game-board" role="group" aria-label="Three hiding boxes">${[
		0,
		1,
		2
	].map((t) => `<button type="button" class="cat-box" data-cat-box="${t}"><span class="cat-box-head" aria-hidden="true"><img src="/public/assets/profile/profile2.webp" alt="" draggable="false"></span><svg class="cat-box-art" viewBox="0 0 200 160" fill="none" aria-hidden="true"><path class="cat-box-shadow" d="M25 143q75-14 150 0-75 20-150 0"/><g class="cat-box-body"><path d="m30 70 70-22 70 22v61l-70 23-70-23Z"/><path d="m30 70 70 23 70-23M100 93v61"/><path class="cat-box-tape" d="m82 55 35 11v24l-17 5-18-6V55Z"/><path d="m44 108 18 6m-18 5 12 4"/></g><g class="cat-box-lid"><path d="m30 70 70-23 70 23-70 24Z"/><path d="m30 70-15-21 69-21 16 19m0 0 17-19 68 21-15 21"/><path d="m84 28 33 0"/></g></svg><span class="cat-box-empty" aria-hidden="true">${e}</span></button>`).join("")}</div><footer class="cat-game-footer"><p class="cat-game-status" role="status"></p><button type="button" class="cat-game-action">Let's hide! <span aria-hidden="true">↝</span></button></footer>`, n.closest(".hero").append(i);
	let a = document.createElement("p");
	a.className = "cat-discovery", a.innerHTML = `${e}<span>Secret discovered</span>`, i.prepend(a);
	let o = document.createElement("span");
	o.className = "sr-only", o.setAttribute("role", "status"), n.after(o);
	let s = [...i.querySelectorAll(".cat-box")], c = i.querySelector(".cat-game-action"), l = i.querySelector(".cat-game-status"), u = "closed", d = 0, f = 0, p = [
		0,
		1,
		2
	], m = [], h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
	function v() {
		g.forEach((e) => e.cancel()), g.clear(), _.forEach((e) => e.remove()), _.clear();
	}
	function y(e, t, n, r = !1) {
		r && _.add(e);
		let i = e.animate(t, n);
		g.add(i);
		let a = () => {
			g.delete(i), r && (e.remove(), _.delete(e));
		};
		i.finished.then(a, a);
	}
	function b() {
		if (v(), o.textContent = "Secret discovered. You found the hidden cat game.", !t()) {
			let t = document.createElement("div");
			t.className = "cat-secret-note", t.setAttribute("aria-hidden", "true"), t.innerHTML = `${e}<span><strong>Secret unlocked.</strong><small>You found my hiding spot. Let's play.</small></span>`, document.body.append(t), y(t, [
				{ opacity: 0 },
				{
					opacity: 1,
					offset: .15
				},
				{
					opacity: 1,
					offset: .8
				},
				{ opacity: 0 }
			], { duration: 2400 }, !0);
			return;
		}
		let n = r.getBoundingClientRect(), a = document.createElement("div");
		a.className = "cat-secret-effects", a.setAttribute("aria-hidden", "true"), a.style.left = `${n.left + n.width / 2}px`, a.style.top = `${n.top + n.height / 2}px`;
		let s = document.createElement("span");
		s.className = "cat-secret-ring", a.append(s);
		for (let t = 0; t < 7; t++) {
			let n = document.createElement("span");
			n.className = "cat-secret-paw", n.innerHTML = e, a.append(n);
			let r = -Math.PI + t / 6 * Math.PI, i = 65 + t % 3 * 24;
			y(n, [
				{
					opacity: 0,
					transform: "translate(-50%,-50%) scale(.4)"
				},
				{
					opacity: .8,
					offset: .16
				},
				{
					opacity: 0,
					transform: `translate(calc(-50% + ${Math.cos(r) * i}px),calc(-50% + ${Math.sin(r) * i - 30}px)) rotate(${(t - 3) * 15}deg) scale(1)`
				}
			], {
				duration: 1050,
				delay: t * 45,
				easing: "cubic-bezier(.16,1,.3,1)"
			});
		}
		document.body.append(a), y(s, [
			{
				opacity: 0,
				transform: "translate(-50%,-50%) scale(.25)"
			},
			{
				opacity: .7,
				offset: .15
			},
			{
				opacity: 0,
				transform: "translate(-50%,-50%) scale(1.5)"
			}
		], {
			duration: 1400,
			easing: "ease-out"
		}), y(a, [{ opacity: 1 }, { opacity: 0 }], { duration: 1700 }, !0);
		let c = document.createElement("div");
		c.className = "cat-secret-note", c.setAttribute("aria-hidden", "true"), c.innerHTML = `${e}<span><strong>Psst… you found me.</strong><small>You found my hiding spot. Let's play.</small></span>`, document.body.append(c), y(c, [
			{
				opacity: 0,
				transform: "translate(-50%,-40%) scale(.8) rotate(-4deg)"
			},
			{
				opacity: 1,
				transform: "translate(-50%,-50%) scale(1)",
				offset: .14
			},
			{
				opacity: 1,
				transform: "translate(-50%,-50%) scale(1)",
				offset: .82
			},
			{
				opacity: 0,
				transform: "translate(-50%,-60%) scale(1.05)"
			}
		], {
			duration: 3e3,
			easing: "cubic-bezier(.16,1,.3,1)"
		}, !0), y(i, [{
			opacity: 0,
			transform: "translateY(16px) scale(.985)"
		}, {
			opacity: 1,
			transform: "translateY(0) scale(1)"
		}], {
			duration: 550,
			easing: "cubic-bezier(.16,1,.3,1)"
		});
	}
	function x() {
		h.forEach((e) => e.cancel()), h.clear();
	}
	let S = (e, t) => {
		let n = setTimeout(e, t);
		m.push(n);
	};
	function C() {
		m.forEach(clearTimeout), m = [];
	}
	function w() {
		s.forEach((e, t) => {
			e.style.setProperty("--cat-slot", p[t]), e.setAttribute("aria-label", `Open the ${[
				"left",
				"middle",
				"right"
			][p[t]]} box`);
		});
	}
	function T() {
		i.querySelectorAll("[data-cat-score]").forEach((e, t) => e.classList.toggle("is-earned", t < d)), i.querySelector(".cat-game-score").setAttribute("aria-label", `${d} of 3 rounds complete`);
	}
	function E() {
		C(), x(), u = "preview", f = Math.floor(Math.random() * 3), p = [
			0,
			1,
			2
		], i.classList.remove("is-complete"), s.forEach((e, t) => {
			e.disabled = !1, e.classList.remove("is-open", "is-correct", "is-empty"), e.classList.toggle("is-peeking", t === f);
		}), w(), T(), c.hidden = !1, c.innerHTML = "Let's hide! <span aria-hidden=\"true\">↝</span>", l.textContent = `Round ${d + 1} of 3. Ready or not…`;
	}
	function D() {
		if (!i.hidden) {
			i.querySelector(".cat-game-close").focus({ preventScroll: !0 });
			return;
		}
		i.hidden = !1, r.setAttribute("aria-expanded", "true"), d = 0, E(), b(), i.scrollIntoView({
			block: "nearest",
			behavior: t() ? "smooth" : "instant"
		}), c.focus({ preventScroll: !0 });
	}
	function O() {
		C(), u = "hiding", c.hidden = !0, s.forEach((e) => e.classList.remove("is-peeking")), l.textContent = "Shhh… hiding!";
		let e = t(), n = e ? 520 : 360, r = n + 100, i = e ? 560 : 180, a = 3 + d;
		for (let t = 0; t < a; t++) S(() => {
			u = "shuffle", l.textContent = "Keep your eyes on the boxes…";
			let t = s.map((e) => e.getBoundingClientRect());
			x();
			let r = Math.floor(Math.random() * 3), i = (r + 1 + Math.floor(Math.random() * 2)) % 3;
			[p[r], p[i]] = [p[i], p[r]], w();
			let a = s.map((e) => e.getBoundingClientRect());
			[r, i].forEach((i) => {
				let o = t[i].left - a[i].left, c = e ? i === r ? -18 : 18 : 0, l = e ? [
					{ transform: `translate(${o}px,0)` },
					{
						transform: `translate(${o / 2}px,${c}px)`,
						offset: .5
					},
					{ transform: "translate(0,0)" }
				] : [{ transform: `translate(${o}px,0)` }, { transform: "translate(0,0)" }], u = s[i].animate(l, {
					duration: n,
					easing: "cubic-bezier(.4,0,.2,1)"
				});
				h.add(u), u.finished.then(() => h.delete(u), () => h.delete(u));
			});
		}, i + t * r);
		S(() => {
			u = "pick", l.textContent = "Pick a box. No peeking!";
		}, i + a * r);
	}
	function k() {
		if (!t()) return;
		let n = i.querySelector(".cat-game-board");
		for (let t = 0; t < 9; t++) {
			let r = document.createElement("span");
			r.className = "cat-win-paw", r.innerHTML = e, n.append(r), r.animate([
				{
					opacity: 0,
					transform: "translate(0,0) scale(.5)"
				},
				{
					opacity: .6,
					offset: .2
				},
				{
					opacity: 0,
					transform: `translate(${(t - 4) * 35}px,${-60 - Math.sin(t) * 35}px) scale(1)`
				}
			], {
				duration: 950,
				delay: t * 35,
				easing: "ease-out"
			}).finished.finally(() => r.remove());
		}
	}
	function A(e) {
		if (u === "preview") {
			O();
			return;
		}
		if (u === "pick" || u === "shuffle") {
			if (C(), u = "pick", s[e].classList.add("is-open"), e !== f) {
				s[e].classList.add("is-empty"), s[e].disabled = !0, l.textContent = "Nope! Kitty's not in there.", s.find((e) => !e.disabled)?.focus({ preventScroll: !0 });
				return;
			}
			u = "found", s[e].classList.add("is-correct"), s.forEach((e) => e.disabled = !0), d++, T(), k(), c.hidden = !1, d === 3 ? (u = "complete", i.classList.add("is-complete"), l.textContent = "You found me three times!", c.textContent = "Play again") : (l.textContent = "Peekaboo! You found me.", c.innerHTML = "Next round <span aria-hidden=\"true\">→</span>"), c.focus({ preventScroll: !0 });
		}
	}
	c.addEventListener("click", () => {
		u === "preview" ? O() : u === "found" ? E() : u === "complete" && (d = 0, E());
	}), s.forEach((e, t) => {
		e.addEventListener("click", () => A(t)), e.addEventListener("keydown", (t) => {
			if (t.key !== "ArrowLeft" && t.key !== "ArrowRight") return;
			t.preventDefault();
			let n = s.filter((e) => !e.disabled).sort((e, t) => p[Number(e.dataset.catBox)] - p[Number(t.dataset.catBox)]);
			n[(n.indexOf(e) + (t.key === "ArrowRight" ? 1 : n.length - 1)) % n.length]?.focus();
		});
	});
	function j() {
		C(), x(), v(), u = "closed", i.hidden = !0, o.textContent = "", r.setAttribute("aria-expanded", "false"), r.focus({ preventScroll: !0 }), n.classList.remove("cat-peek"), n.querySelectorAll(".profile-mosaic i").forEach((e) => {
			e.style.setProperty("--tile-opacity", "0"), e.style.setProperty("--tile-scale", ".72"), e.dataset.visible = "false";
		});
	}
	i.querySelector(".cat-game-close").addEventListener("click", j), i.addEventListener("keydown", (e) => {
		e.key === "Escape" && (e.preventDefault(), j());
	}), r.addEventListener("focus", () => n.classList.add("cat-peek")), r.addEventListener("blur", () => n.classList.remove("cat-peek")), r.addEventListener("click", (e) => {
		e.stopPropagation(), D();
	}), n.addEventListener("click", (e) => {
		e.pointerType === "touch" && n.classList.add("cat-peek");
	}), document.addEventListener("pointerdown", (e) => {
		n.contains(e.target) || n.classList.remove("cat-peek");
	}, { passive: !0 }), document.addEventListener("portfolio:motion", () => {
		t() || v();
	});
	function M() {
		(u === "shuffle" || u === "hiding") && (C(), x(), u = "pick", l.textContent = "Pick a box. No peeking!");
	}
	document.addEventListener("visibilitychange", () => {
		document.hidden && M();
	}), new IntersectionObserver((e) => {
		e[0].isIntersecting || M();
	}, { threshold: .05 }).observe(i);
}
//#endregion
//#region lab-captures.js
var n = {
	dns: {
		name: "DNS resolver",
		destination: "10.10.0.53",
		protocol: "DNS",
		path: "M130 150 Q240 15 390 50",
		x: 390,
		y: 50
	},
	web: {
		name: "Web server",
		destination: "198.51.100.20",
		protocol: "HTTPS",
		path: "M135 150 L385 150",
		x: 385,
		y: 150
	},
	external: {
		name: "External host",
		destination: "203.0.113.42",
		protocol: "TLS :8443",
		path: "M130 150 Q240 285 390 250",
		x: 390,
		y: 250
	}
}, r = [
	[
		0,
		"dns",
		74,
		"Query: assets.example.test. A routine hostname lookup."
	],
	[
		3,
		"web",
		1240,
		"An HTTPS response fragment during a page load."
	],
	[
		5,
		"external",
		96,
		"Outbound TLS connection on port 8443. Encrypted payload is not available."
	],
	[
		10,
		"web",
		812,
		"Another response fragment. Variable sizes and irregular timing."
	],
	[
		25,
		"external",
		96,
		"Same destination, port and size. Twenty seconds after the previous connection."
	],
	[
		30,
		"dns",
		81,
		"Query: api.example.test. A second routine lookup."
	],
	[
		45,
		"external",
		96,
		"Third connection with the same size and another twenty-second interval."
	],
	[
		49,
		"web",
		1460,
		"A larger HTTPS response fragment, forty-nine seconds into the capture."
	],
	[
		65,
		"external",
		96,
		"Fourth 96-byte connection. The twenty-second interval repeats again."
	],
	[
		70,
		"dns",
		76,
		"Query: static.example.test. No unusual query length in this scenario."
	],
	[
		75,
		"web",
		602,
		"Final HTTPS response fragment."
	]
].map(([e, t, n, r], i) => ({
	id: i,
	time: e,
	flow: t,
	size: n,
	detail: r
})), i = [
	[
		0,
		"dns",
		74,
		"Query: assets.example.test. A short hostname lookup."
	],
	[
		4,
		"web",
		1240,
		"An HTTPS response fragment from the web server."
	],
	[
		9,
		"external",
		620,
		"A TLS response. Its timing and size differ from the later response."
	],
	[
		12,
		"dns",
		188,
		"Query: a81f02c9b7d04e6f338a9d42.c917fe0ad4b73c865e24a1bf.telemetry.example.test. Long, encoded-looking labels."
	],
	[
		22,
		"dns",
		192,
		"Another long query to telemetry.example.test, with a different encoded-looking subdomain."
	],
	[
		32,
		"dns",
		190,
		"A third long subdomain query to the same parent domain. Compare its size with the first lookup."
	],
	[
		43,
		"web",
		900,
		"An HTTPS response fragment during ordinary web traffic."
	],
	[
		49,
		"dns",
		196,
		"A fourth long query to telemetry.example.test. Repeated encoded-looking labels warrant a closer look."
	],
	[
		59,
		"external",
		432,
		"A second TLS response, fifty seconds after the previous one, with a different size."
	],
	[
		65,
		"dns",
		194,
		"A fifth long query to the same parent domain. Inspect resolver and process logs for context."
	],
	[
		75,
		"web",
		602,
		"Final HTTPS response fragment."
	]
].map(([e, t, n, r], i) => ({
	id: i,
	time: e,
	flow: t,
	size: n,
	detail: r
})), a = "<svg viewBox=\"0 0 40 40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" aria-hidden=\"true\"><path d=\"m20 3 17 17-17 17L3 20Z\"/><path d=\"M14 16h3m6 0h3m-12 9 6-3 6 3\"/></svg>", o = "<svg viewBox=\"0 0 40 40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><circle cx=\"20\" cy=\"20\" r=\"15\"/><path d=\"M13 23q7 8 14 0M13 15h3m8 0h3\"/></svg>", s = "<svg viewBox=\"0 0 64 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" aria-hidden=\"true\"><path d=\"M19 9h26v18c0 11-7 17-13 17s-13-6-13-17V9Zm0 6H9v8c0 8 5 13 13 13m23-21h10v8c0 8-5 13-13 13M32 44v10m-12 3h24M32 15l3 6 6 1-5 5 1 6-5-3-5 3 1-6-5-5 6-1Z\"/></svg>";
function c(e) {
	let t = document.querySelector("#skills");
	if (!t) return;
	let c = document.createElement("section");
	c.id = "security-lab", c.className = "security-lab signal-arcade page-width", c.setAttribute("aria-labelledby", "signal-arcade-title"), c.innerHTML = `<header class="arcade-heading"><div><h2 id="signal-arcade-title">Signal Chase</h2><p>Catch diamonds, dodge decoys, and survive an ever-faster signal storm.</p></div><div class="arcade-scoreboard"><span><small>Score</small><strong data-arcade-score>0</strong></span><span><small>Best</small><strong data-arcade-best>0</strong></span><span class="arcade-combo"><small>Combo</small><strong data-arcade-combo>×1</strong></span></div></header>
    <div class="arcade-shell"><div class="arcade-toolbar"><span class="arcade-round">Level <strong data-arcade-round>1</strong><span class="arcade-lives" data-arcade-lives>3 lives</span></span><div class="arcade-catch-meter" role="img" aria-label="0 of 6 signals caught">${Array.from({ length: 6 }, () => "<i></i>").join("")}</div><button type="button" class="arcade-motion" aria-pressed="${e()}" title="Switch mode and start a fresh run">${e() ? "Flow mode" : "Pop-up mode"}</button><button type="button" class="arcade-pause" disabled>Pause</button></div>
    <div class="arcade-field" tabindex="0" role="group" aria-label="Signal field. Catch diamonds and leave circles. Up and down choose a lane; Space catches a rogue signal in that lane."><div class="arcade-grid" aria-hidden="true"></div>${[
		0,
		1,
		2
	].map((e) => `<div class="arcade-lane" data-arcade-lane="${e}"><span class="arcade-lane-label">0${e + 1}</span><span class="arcade-lane-wire" aria-hidden="true"></span><span class="arcade-lane-end" aria-hidden="true">⊕</span></div>`).join("")}<div class="arcade-tokens"></div><div class="arcade-fx" aria-hidden="true"></div><div class="arcade-overlay"></div></div>
    <footer class="arcade-footer"><div class="arcade-legend"><span>${a}Catch</span><span>${o}Leave alone</span></div><span class="arcade-controls-help">Tap targets · ↑ ↓ + Space</span><span class="arcade-status sr-only" role="status"></span></footer></div>
    <details class="arcade-behind"><summary>Behind the signals <span>Packet examples</span><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m5 8 5 5 5-5"/></svg></summary><div class="arcade-behind-content"><p>Explore the network patterns that inspired the game.</p><div class="arcade-samples" role="group" aria-label="Packet examples"><button type="button" data-arcade-sample="timing" aria-pressed="true">Repeating connections</button><button type="button" data-arcade-sample="dns" aria-pressed="false">Long DNS queries</button></div><div class="arcade-sample-note"></div><div class="arcade-sample-scroll"><table><caption class="sr-only">Browser-only sample packet records</caption><thead><tr><th scope="col">Time</th><th scope="col">Destination</th><th scope="col">Protocol</th><th scope="col">Bytes</th></tr></thead><tbody></tbody></table></div></div></details>`;
	let l = document.createElement("div");
	l.className = "arcade-game", l.id = "signal-arcade-game", l.hidden = !0, l.append(...c.childNodes);
	let u = document.createElement("div");
	u.className = "arcade-invitation", u.innerHTML = `<span class="arcade-invitation-icon" aria-hidden="true">${a}</span><div><h2 id="arcade-invitation-title">Wanna play a game?</h2><p>How long can you survive? Each level gets faster.</p></div><div class="arcade-invitation-actions"><button type="button" class="arcade-primary" data-arcade-open aria-controls="signal-arcade-game" aria-expanded="false">I'm in</button><button type="button" class="arcade-maybe-later" data-arcade-decline>Maybe later</button></div>`;
	let d = document.createElement("div");
	d.className = "arcade-dismissed", d.hidden = !0, d.innerHTML = "<button type=\"button\" data-arcade-open aria-controls=\"signal-arcade-game\" aria-expanded=\"false\" id=\"arcade-quiet-title\">Play Signal Chase</button>";
	let f = document.createElement("button");
	f.type = "button", f.className = "arcade-close", f.setAttribute("aria-label", "Close Signal Chase"), f.innerHTML = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"m7 7 10 10M17 7 7 17\"/></svg>", l.querySelector(".arcade-heading").append(f), c.append(u, d, l), c.setAttribute("aria-labelledby", "arcade-invitation-title"), t.before(c);
	let p = c.querySelector(".arcade-field"), m = c.querySelector(".arcade-overlay"), h = c.querySelector(".arcade-tokens"), g = c.querySelector(".arcade-fx"), _ = c.querySelector(".arcade-pause"), v = c.querySelector(".arcade-motion"), y = c.querySelector(".arcade-status"), b = "ready", x = 0, S = 0, C = 0, w = 0, T = 0, E = 0, D = 3, O = 1, k = e(), A = !1, j, M = 0, N = 0, P = !1, F = 0, I = !1, L = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Set();
	try {
		N = Math.max(0, Math.min(1e6, Number(localStorage.getItem("portfolio-signal-best")) || 0));
	} catch {}
	function z() {
		if (C > N) {
			N = C;
			try {
				localStorage.setItem("portfolio-signal-best", String(N));
			} catch {}
		}
	}
	function B() {
		clearTimeout(j), j = void 0;
	}
	function V() {
		L.forEach((e) => {
			e.animation?.cancel(), e.node.remove();
		}), L.clear();
	}
	function H() {
		R.forEach((e) => e.cancel()), R.clear(), g.replaceChildren();
	}
	function U() {
		c.querySelector("[data-arcade-score]").textContent = String(C), c.querySelector("[data-arcade-best]").textContent = String(N), c.querySelector("[data-arcade-combo]").textContent = `×${Math.min(3, 1 + Math.floor(w / 3))}`, c.querySelector(".arcade-combo").classList.toggle("is-hot", w >= 3), c.querySelector("[data-arcade-round]").textContent = String(x + 1), c.querySelector("[data-arcade-lives]").textContent = `${D} ${D === 1 ? "life" : "lives"}`, c.querySelectorAll(".arcade-catch-meter i").forEach((e, t) => e.classList.toggle("is-caught", t < S)), c.querySelector(".arcade-catch-meter").setAttribute("aria-label", `${S} of 6 signals caught`), c.querySelectorAll("[data-arcade-lane]").forEach((e) => e.classList.toggle("is-keyboard-lane", P && Number(e.dataset.arcadeLane) === O && p === document.activeElement)), _.disabled = b !== "playing" && b !== "paused", _.textContent = b === "paused" ? "Resume" : "Pause", v.setAttribute("aria-pressed", String(k)), v.textContent = k ? "Flow mode" : "Pop-up mode", c.classList.toggle("is-playing", b === "playing");
	}
	function W() {
		m.hidden = b === "playing", b !== "playing" && (b === "ready" ? m.innerHTML = `<div class="arcade-intro-icons" aria-hidden="true">${a}<span>vs</span>${o}</div><h3>Catch me if you can.</h3><p>Catch 6 diamonds to level up. Every level gets faster.<br>Miss a diamond or hit a circle and lose a life. You have 3.</p><button type="button" class="arcade-primary" data-arcade-start>Let's play <span aria-hidden="true"><svg class="ui-arrow" viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 15 15 5M5 5h10v10"/></svg></span></button><small>No final level. See how far you get.</small>` : b === "paused" ? m.innerHTML = "<span class=\"arcade-pause-symbol\" aria-hidden=\"true\">Ⅱ</span><h3>Taking a breather?</h3><button type=\"button\" class=\"arcade-primary\" data-arcade-resume>Jump back in <span aria-hidden=\"true\">→</span></button>" : m.innerHTML = `<span class="arcade-trophy" aria-hidden="true">${s}</span><span class="arcade-round-clear">Level ${x + 1} reached</span><h3>The storm won. Rematch?</h3><div class="arcade-result-stats"><span><strong>${C}</strong>points</span><span><strong>${T}</strong>best streak</span></div><button type="button" class="arcade-primary" data-arcade-restart>One more run</button>${C > 0 && C === N ? "<small>New personal best!</small>" : "<small>Three lives. Endless levels. Faster every time.</small>"}`);
	}
	function G(t, n, r = !1) {
		if (document.hidden || !A) return;
		let i = e(), a = r ? 42 : 8;
		for (let e = 0; e < a; e++) {
			let a = document.createElement("i");
			a.className = r ? "arcade-confetti" : "arcade-spark", a.style.left = `${t}px`, a.style.top = `${n}px`, a.style.background = r ? [
				"#f2c75c",
				"#9d8df1",
				"#67cdb6",
				"var(--ink)"
			][e % 4] : "var(--ink)", g.append(a);
			let o = (Math.random() - .5) * (r ? Math.min(550, p.clientWidth) : 90), s = r ? 50 + Math.random() * 210 : (Math.random() - .5) * 90;
			i || (a.style.left = `${t + o}px`, a.style.top = `${Math.max(12, n + s)}px`);
			let c = i ? [
				{
					opacity: 0,
					transform: "translate(0,0) rotate(0deg)"
				},
				{
					opacity: 1,
					offset: .15
				},
				{
					opacity: 0,
					transform: `translate(${o}px,${s}px) rotate(${e * 37}deg)`
				}
			] : [
				{ opacity: 0 },
				{
					opacity: 1,
					offset: .25
				},
				{ opacity: 0 }
			], l = a.animate(c, {
				duration: r ? i ? 1350 : 650 : 420,
				easing: "ease-out"
			});
			R.add(l), l.finished.then(() => {
				a.remove(), R.delete(l);
			}, () => a.remove());
		}
	}
	function K(t, n, r) {
		let i = document.createElement("span");
		i.className = "arcade-pop-score", i.textContent = t, i.style.left = `${Math.max(25, Math.min(p.clientWidth - 75, n))}px`, i.style.top = `${Math.max(10, r - 30)}px`, g.append(i);
		let a = i.animate(e() ? [{
			opacity: 1,
			translate: "0 0"
		}, {
			opacity: 0,
			translate: "0 -28px"
		}] : [{ opacity: 1 }, { opacity: 0 }], {
			duration: 700,
			easing: "ease-out"
		});
		R.add(a), a.finished.then(() => {
			i.remove(), R.delete(a);
		}, () => i.remove());
	}
	function ee(e) {
		L.has(e.id) && (L.delete(e.id), e.animation?.cancel(), e.node.remove());
	}
	function q() {
		let e = .79 ** x;
		return {
			rogues: Math.min(3, 1 + Math.floor((x + 1) / 2)),
			flow: Math.max(120, 6500 * e),
			popup: Math.max(120, 7e3 * e),
			friendly: Math.max(180, 7500 * e),
			interval: Math.max(110, 1200 * .86 ** x)
		};
	}
	function te(e) {
		if (b === "playing") {
			if (D--, E++, w = 0, D <= 0) {
				b = "complete", B(), V(), z(), U(), W(), m.querySelector(".arcade-primary")?.focus({ preventScroll: !0 }), y.textContent = `Run over. Level ${x + 1}. ${C} points.`;
				return;
			}
			U(), y.textContent = `${e} ${D} lives left.`, K(`Life lost! ${D} left`, p.clientWidth / 2, 45);
		}
	}
	function J() {
		if (b !== "playing") return;
		let e = q().rogues;
		for (let t = [...L.values()].filter((e) => e.rogue).length; t < e; t++) Y(!0);
	}
	function Y(e) {
		if (b !== "playing" || L.size >= 8) return;
		let t = ++M, n = document.createElement("button"), r = [...L.values()], i = [
			0,
			1,
			2
		].map((e) => r.filter((t) => t.row === e).length), s = [
			0,
			1,
			2
		].filter((t) => e ? !r.some((e) => e.rogue && e.row === t) : i[t] === Math.min(...i));
		if (!s.length) return;
		let c = k ? s.filter((e) => !r.some((t) => t.row === e && t.node.getBoundingClientRect().left < p.getBoundingClientRect().left + 90)) : s;
		if (!c.length) return;
		let l = c[Math.floor(Math.random() * c.length)], u;
		if (!k) {
			let e = [[12, Math.max(12, p.clientWidth - 76)]];
			r.filter((e) => e.row === l).forEach((t) => {
				let n = parseFloat(t.node.style.left);
				e = e.flatMap(([e, t]) => [[e, Math.min(t, n - 76)], [Math.max(e, n + 76), t]].filter(([e, t]) => t > e));
			});
			let t = e.reduce((e, [t, n]) => e + n - t, 0);
			if (!t) return;
			let n = Math.random() * t;
			for (let [t, r] of e) {
				if (n <= r - t) {
					u = t + n;
					break;
				}
				n -= r - t;
			}
		}
		n.type = "button", n.className = `arcade-token ${e ? "is-rogue" : "is-friendly"}`, n.dataset.arcadeToken = String(t), n.innerHTML = e ? a : o, n.setAttribute("aria-label", `${e ? "Catch rogue" : "Leave friendly"} signal in lane ${l + 1}`);
		let d = p.clientHeight / 3, f = p.clientWidth, m = {
			id: t,
			node: n,
			rogue: e,
			row: l,
			animation: null
		};
		L.set(t, m), h.append(n), n.style.top = `${l * d + d / 2 - 32}px`, k ? (n.style.left = "-70px", m.animation = n.animate([{ transform: "translateX(0)" }, { transform: `translateX(${f + 140}px)` }], {
			duration: q().flow,
			easing: "linear",
			fill: "forwards"
		})) : (n.style.left = `${u}px`, m.animation = n.animate([
			{ opacity: 0 },
			{
				opacity: 1,
				offset: .08
			},
			{
				opacity: 1,
				offset: .87
			},
			{ opacity: 0 }
		], {
			duration: e ? q().popup : q().friendly,
			fill: "forwards"
		})), m.animation.finished.then(() => {
			L.has(t) && (L.delete(t), n.remove(), e && te("A diamond slipped by."), J());
		}, () => {});
	}
	function X() {
		B(), b === "playing" && (j = setTimeout(() => {
			L.size < 7 && Y(!1), J(), X();
		}, q().interval));
	}
	function ne() {
		J();
		for (let e = 0; e < 3; e++) Y(!1);
	}
	function Z() {
		B(), V(), H(), S = 0, b = "playing", W(), U(), ne(), X(), p.focus({ preventScroll: !0 }), y.textContent = `Level ${x + 1}. Catch diamonds and leave circles.`;
	}
	function re() {
		x++, z(), Z(), G(p.clientWidth / 2, 65, !0), K(`Level ${x + 1} - faster!`, p.clientWidth / 2, 80), y.textContent = `Level ${x + 1}. Faster signals. ${D} lives left.`;
	}
	function Q(e) {
		if (b !== "playing" || !e) return;
		let t = e.node.getBoundingClientRect(), n = p.getBoundingClientRect(), r = t.x + t.width / 2 - n.x, i = t.y + t.height / 2 - n.y, a = Number(e.animation?.currentTime) < 1500, o = document.activeElement === e.node;
		if (ee(e), e.rogue) {
			w++, T = Math.max(T, w);
			let e = 10 * Math.min(3, 1 + Math.floor(w / 3)) + (a ? 5 : 0);
			if (C += e, S++, G(r, i), K(`+${e}${a ? " quick" : ""}${w > 1 ? " · " + w + " streak" : ""}`, r, i), y.textContent = `Caught. ${S} of 6. ${C} points.`, S === 6) {
				re();
				return;
			}
			J();
		} else C = Math.max(0, C - 5), te("That was a friendly circle.");
		U(), o && b === "playing" && p.focus({ preventScroll: !0 });
	}
	function $() {
		b === "playing" && (b = "paused", B(), L.forEach((e) => {
			e.animation?.pause(), e.node.disabled = !0;
		}), H(), W(), U());
	}
	function ie() {
		if (b !== "paused" || document.hidden) return;
		b = "playing";
		let e = L.size === 0;
		L.forEach((e) => {
			e.node.disabled = !1, e.animation?.play();
		}), W(), U(), e ? ne() : J(), X(), p.focus({ preventScroll: !0 });
	}
	function ae() {
		if (!l.hidden) return;
		let e = ++F;
		u.hidden = !0, d.hidden = !0, l.hidden = !1, m.hidden = !0, c.classList.remove("is-dismissed"), c.classList.add("is-open"), c.setAttribute("aria-labelledby", "signal-arcade-title"), c.querySelectorAll("[data-arcade-open]").forEach((e) => e.setAttribute("aria-expanded", "true"));
		try {
			sessionStorage.removeItem("portfolio-arcade-dismissed");
		} catch {}
		l.scrollIntoView({
			block: "start",
			behavior: "instant"
		}), requestAnimationFrame(() => requestAnimationFrame(() => {
			e !== F || l.hidden || (b === "ready" || b === "complete" ? (x = 0, C = 0, w = 0, T = 0, E = 0, D = 3, Z()) : b === "paused" ? ie() : (W(), U(), m.querySelector(".arcade-primary")?.focus({ preventScroll: !0 })));
		}));
	}
	function oe(e = !1) {
		if (F++, z(), $(), B(), V(), H(), l.hidden = !0, c.classList.remove("is-open"), c.classList.toggle("is-dismissed", e), u.hidden = e, d.hidden = !e, c.querySelectorAll("[data-arcade-open]").forEach((e) => e.setAttribute("aria-expanded", "false")), c.setAttribute("aria-labelledby", e ? "arcade-quiet-title" : "arcade-invitation-title"), u.querySelector("[data-arcade-open]").textContent = b === "ready" ? "I'm in" : b === "complete" ? "Play again" : "Keep playing", e) {
			try {
				sessionStorage.setItem("portfolio-arcade-dismissed", "yes");
			} catch {}
			d.querySelector("button").focus({ preventScroll: !0 });
		} else u.querySelector("[data-arcade-open]").focus();
	}
	function se(e = "timing") {
		let t = e === "dns" ? i : r;
		c.querySelector(".arcade-sample-note").textContent = e === "dns" ? "Repeated long queries under the same parent domain." : "Four 96-byte connections, spaced 20 seconds apart.", c.querySelectorAll("[data-arcade-sample]").forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.arcadeSample === e))), c.querySelector("tbody").innerHTML = t.map((e) => `<tr><td>${e.time}s</td><td>${n[e.flow].destination}</td><td>${n[e.flow].protocol}</td><td>${e.size}</td></tr>`).join("");
	}
	c.addEventListener("click", (e) => {
		if (I && e.detail > 0) {
			e.preventDefault();
			return;
		}
		let t = e.target.closest("button");
		if (t) {
			if (t.hasAttribute("data-arcade-open")) ae();
			else if (t.hasAttribute("data-arcade-decline")) oe(!0);
			else if (t.matches(".arcade-close")) oe();
			else if (t.hasAttribute("data-arcade-start") || t.hasAttribute("data-arcade-restart")) x = 0, C = 0, w = 0, T = 0, E = 0, D = 3, Z();
			else if (t.dataset.arcadeToken && e.detail === 0) Q(L.get(Number(t.dataset.arcadeToken)));
			else if (t.hasAttribute("data-arcade-next")) x++, Z();
			else if (t.hasAttribute("data-arcade-resume")) ie();
			else if (t.matches(".arcade-pause")) b === "playing" ? $() : ie();
			else if (t.matches(".arcade-motion")) {
				z(), k = !k;
				let e = b === "paused";
				B(), V(), H(), x = 0, S = 0, C = 0, w = 0, T = 0, E = 0, D = 3, b === "ready" ? (W(), U()) : (Z(), e ? $() : K("New mode. Fresh run!", p.clientWidth / 2, 65));
			} else t.hasAttribute("data-arcade-confetti") ? G(p.clientWidth / 2, 65, !0) : t.dataset.arcadeSample && se(t.dataset.arcadeSample);
		}
	}), c.addEventListener("pointerdown", (e) => {
		if (I = !1, e.button !== 0 || !e.isPrimary) return;
		let t = e.target.closest("[data-arcade-token]");
		!t || b !== "playing" || (e.preventDefault(), I = !0, Q(L.get(Number(t.dataset.arcadeToken))), b === "playing" && p.focus({ preventScroll: !0 }));
	}), document.addEventListener("pointerup", () => {
		I && setTimeout(() => {
			I = !1;
		}, 0);
	}, { passive: !0 }), document.addEventListener("pointercancel", () => {
		I = !1;
	}, { passive: !0 }), p.addEventListener("keydown", (e) => {
		if (b === "playing" && e.key === "Escape") {
			e.preventDefault(), $(), m.querySelector("button")?.focus();
			return;
		}
		if (e.target === p && b === "playing") {
			if (P = !0, e.key === "ArrowUp" || e.key === "ArrowDown") e.preventDefault(), O = (O + (e.key === "ArrowDown" ? 1 : 2)) % 3, U();
			else if (e.key === " " || e.key === "Enter") {
				e.preventDefault();
				let t = p.getBoundingClientRect(), n = [...L.values()].find((e) => {
					if (!e.rogue || e.row !== O) return !1;
					let n = e.node.getBoundingClientRect();
					return n.right > t.left + 15 && n.left < t.right - 15 && Number(getComputedStyle(e.node).opacity) > .1;
				});
				n ? Q(n) : K("Try another lane", p.clientWidth / 2, p.clientHeight / 2);
			}
		}
	}), c.querySelector(".arcade-behind").addEventListener("toggle", (e) => {
		e.currentTarget.open && $();
	}), p.addEventListener("pointerdown", () => {
		P = !1, U();
	}), p.addEventListener("focus", U), p.addEventListener("blur", U), new ResizeObserver(() => {
		b === "playing" && $(), b === "paused" && V();
	}).observe(p), new IntersectionObserver((e) => {
		A = e[0].isIntersecting, A || ($(), H());
	}, { threshold: .1 }).observe(p), document.addEventListener("visibilitychange", () => {
		document.hidden && $();
	}), addEventListener("pagehide", () => {
		z(), $(), B(), V(), H();
	});
	try {
		sessionStorage.getItem("portfolio-arcade-dismissed") === "yes" && (u.hidden = !0, d.hidden = !1, c.classList.add("is-dismissed"), c.setAttribute("aria-labelledby", "arcade-quiet-title"));
	} catch {}
	se(), W(), U();
}
//#endregion
//#region project-metadata.js
var l = [
	{
		id: "codex-pulse",
		name: "Codex Pulse",
		summary: "Tracks five-hour and weekly usage alongside local session activity, token history, and optional reset alerts.",
		url: "/projects/codex-pulse/",
		repo: "https://github.com/bonkval/Codex-Pulse",
		skills: [
			"Electron",
			"JavaScript",
			"Windows",
			"VS Code",
			"Local sessions",
			"CSS",
			"HTML",
			"PowerShell",
			"NSIS"
		]
	},
	{
		id: "secure-me-pls",
		name: "Secure me, pls?",
		summary: "Checks eight documented weak-password patterns entirely in the browser, with lessons and a locally saved security checklist.",
		url: "/projects/secure-me-pls/",
		repo: "https://github.com/bonkval/secure-me-pls",
		skills: [
			"Next.js",
			"TypeScript",
			"React 19",
			"Tailwind CSS",
			"Local storage",
			"CSS",
			"JavaScript"
		]
	},
	{
		id: "canvas-copy-pasta",
		name: "CanvasCopyPasta",
		summary: "Uses Manifest V3 and Shadow DOM to copy question text, selected answers, and images without mixing with Canvas styles.",
		url: "/projects/canvas-copy-pasta/",
		repo: "https://github.com/bonkval/CanvasCopyPasta",
		skills: [
			"JavaScript",
			"Browser extension",
			"Shadow DOM",
			"Clipboard API",
			"AutoHotkey",
			"CSS",
			"PowerShell",
			"HTML"
		]
	},
	{
		id: "sentiflow-network-lab",
		name: "SentiFlow Network Lab",
		summary: "Runs eight labeled traffic scenarios through seven detection families, with local SQLite storage and a validation script.",
		url: "/projects/sentiflow-network-lab/",
		repo: "https://github.com/bonkval/SentiFlow-Network-Lab",
		skills: [
			"Python",
			"SQLite",
			"PCAP",
			"TShark",
			"HTML",
			"Batchfile"
		]
	},
	{
		id: "project-chameleon",
		name: "Project Chameleon",
		summary: "Records input only inside project-owned training windows. Includes visible consent, buffered local logs, and no global hooks.",
		url: "/projects/project-chameleon/",
		repo: "https://github.com/bonkval/Project-Chameleon",
		skills: [
			"Python 3.10+",
			"CustomTkinter",
			"Threading",
			"JSON",
			"SHA-256",
			"Python"
		]
	},
	{
		id: "phishhook",
		name: "PhishHook",
		summary: "Limits authorized campaigns to 25 recipients, requires final review, and separates scanner activity from anonymous interaction signals.",
		url: "/projects/phishhook/",
		repo: "https://github.com/bonkval/phishhook",
		skills: [
			"Python 3.12+",
			"CustomTkinter",
			"Cloudflare Workers",
			"D1",
			"SQLite",
			"SMTP",
			"Python",
			"TypeScript",
			"PowerShell"
		]
	},
	{
		id: "huli-na-honeypot",
		name: "Huli na!",
		summary: "Scores SSH and HTTP activity into five severity levels without storing submitted passwords or request bodies.",
		url: "/projects/huli-na-honeypot/",
		repo: "https://github.com/bonkval/huli-na-honeypot",
		skills: [
			"Python",
			"AsyncSSH",
			"SQLite",
			"Windows",
			"Analytics",
			"Batchfile",
			"Inno Setup"
		]
	},
	{
		id: "trustwho",
		name: "TrustWho",
		summary: "Analyzes 34 lexical URL features across three detection layers without opening or resolving the submitted address.",
		url: "/projects/trustwho/",
		repo: "https://github.com/bonkval/TrustWho",
		skills: [
			"Python",
			"FastAPI",
			"scikit-learn",
			"Pandas",
			"Uvicorn",
			"CSS",
			"JavaScript",
			"HTML",
			"Dockerfile"
		]
	},
	{
		id: "network-security-lab",
		name: "NetworkSecLab",
		summary: "Combines three guided labs, five credential-attack detection patterns, and inventory-bound SSH configuration previews.",
		url: "/projects/network-security-lab/",
		repo: "https://github.com/bonkval/NetworkSecLab",
		skills: [
			"Python",
			"Flask",
			"SQLite",
			"SNMP",
			"Docker",
			"HTML",
			"JavaScript",
			"Dockerfile"
		]
	},
	{
		id: "live-screen-view",
		name: "LiveScreenView",
		summary: "Shares on-demand desktop captures over a local network with mobile zoom, OCR extraction, and copy-all text.",
		url: "/projects/live-screen-view/",
		repo: "https://github.com/bonkval/LiveScreenView",
		skills: [
			"Python",
			"MSS",
			"Pillow",
			"Tesseract OCR",
			"LAN HTTP"
		]
	},
	{
		id: "starlium",
		name: "Starlium",
		summary: "Connects PHP account, cart, and checkout flows to inventory, user administration, and reporting.",
		url: "/projects/starlium/",
		repo: "https://github.com/bonkval/Starlium",
		skills: [
			"PHP",
			"MySQL",
			"JavaScript",
			"HTML",
			"CSS"
		]
	}
], u = [
	[17, 15],
	[50, 11],
	[83, 15],
	[17, 38],
	[50, 36],
	[83, 38],
	[17, 61],
	[50, 63],
	[83, 61],
	[32, 86],
	[70, 86]
], d = [
	"Python",
	"JavaScript",
	"TypeScript",
	"SQL",
	"Electron"
], f = (e, t) => t === "All" || e.skills.some((e) => e.toLowerCase() === t.toLowerCase() || t === "SQL" && /^(sqlite|sql)$/i.test(e));
function p(e) {
	let t = document.querySelector("#work [data-project-rail]");
	if (!t) return;
	let n = t.closest("section"), r = document.createElement("div");
	r.className = "project-explorer-tools", r.innerHTML = `<div class="project-view-switch" role="group" aria-label="Project view"><button type="button" data-view="cards" aria-pressed="true">Cards</button><button type="button" data-view="map" aria-pressed="false">Map <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><path d="m4 5 11-2-5 12L4 5l12 7"/><circle cx="4" cy="5" r="2"/><circle cx="15" cy="3" r="2"/><circle cx="10" cy="15" r="2"/></svg></button></div><div class="project-skill-filters" role="group" aria-label="Highlight projects by skill">${["All", ...d].map((e) => `<button type="button" data-skill="${e}" aria-pressed="${e === "All"}">${e}</button>`).join("")}</div><span class="project-filter-status" role="status"></span>`, t.before(r);
	let i = document.createElement("div");
	i.className = "project-map", i.hidden = !0, i.innerHTML = "<p class=\"project-map-help\">Select a project to trace its closest matches by shared tools. Use the arrow keys to explore.</p><div class=\"project-map-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Project constellation. On small screens, scroll horizontally to explore the map.\"><div class=\"project-map-stage\"><svg class=\"project-map-wires\" viewBox=\"0 0 1000 440\" preserveAspectRatio=\"none\" aria-hidden=\"true\"></svg></div></div><div class=\"project-map-preview\" role=\"region\" aria-label=\"Selected project and shared tools\"></div>", t.after(i);
	let a = i.querySelector(".project-map-stage"), o = i.querySelector("svg"), s = i.querySelector(".project-map-preview"), c = "All", p = "cards", m = l[0].id, h = /* @__PURE__ */ new Map(), g = [...t.querySelectorAll(".project-card")], _ = (e) => /^(sql|sqlite)$/i.test(e) ? "sql" : e.toLowerCase(), v = new Map(l.map((e) => {
		let t = l.filter((t) => t !== e).map((t) => {
			let n = new Set(t.skills.map(_));
			return {
				project: t,
				shared: e.skills.filter((e) => n.has(_(e)))
			};
		}).filter((e) => e.shared.length).sort((e, t) => t.shared.length - e.shared.length);
		return [e.id, t];
	})), y = new Map(g.map((e) => [e.pathname, e.querySelector(".project-image img").src])), b = l;
	function x(e) {
		m !== e.id && (m = e.id, S(e), C(!1, !0));
	}
	l.forEach((e) => {
		let t = document.createElement("button");
		t.type = "button", t.className = "project-map-node", t.dataset.mapProject = e.id, t.innerHTML = `<span class="map-node-pin" aria-hidden="true"></span><strong>${e.name}</strong><small>${e.skills.slice(0, 2).join(" / ")}</small>`, t.setAttribute("aria-pressed", String(m === e.id)), a.append(t), h.set(e.id, t), t.addEventListener("click", () => x(e)), t.addEventListener("focus", () => x(e)), t.addEventListener("keydown", (t) => {
			let n = b.indexOf(e), r = {
				ArrowRight: 1,
				ArrowLeft: -1,
				ArrowDown: 3,
				ArrowUp: -3,
				Home: -n,
				End: b.length - 1 - n
			};
			if (!(t.key in r)) return;
			t.preventDefault();
			let i = Math.max(0, Math.min(b.length - 1, n + r[t.key]));
			h.get(b[i].id).focus();
		});
	});
	function S(e) {
		let t = v.get(e.id).slice(0, 3);
		s.innerHTML = `<img class="map-print" src="${y.get(e.url)}" loading="lazy" alt="">
      <div class="map-description"><h3>${e.name}</h3><p>${e.summary}</p>
      <a class="text-link" href="${e.url}">Read case study &#8599;</a></div>
      <div class="map-relations"><h4>Shared tools</h4>${t.map(({ project: e, shared: t }) => `<button type="button" data-related="${e.id}"><strong>${e.name}</strong><small>${t.slice(0, 3).join(" / ")}</small></button>`).join("")}</div>`;
	}
	s.addEventListener("click", (e) => {
		let t = e.target.closest("[data-related]");
		t && h.get(t.dataset.related).focus();
	});
	function C(t = !1, n = !1) {
		let r = /* @__PURE__ */ new Map();
		t && e() && !i.hidden && h.forEach((e, t) => {
			let n = e.getBoundingClientRect();
			e.getAnimations().forEach((e) => e.cancel()), r.set(t, n);
		}), b = [...l].sort((e, t) => Number(f(t, c)) - Number(f(e, c)));
		let a = /* @__PURE__ */ new Map();
		b.forEach((e, t) => {
			let [n, r] = u[t], i = h.get(e.id);
			a.set(e.id, [n * 10, r * 4.4]), i.style.left = `calc(${n}% - 90px)`, i.style.top = `calc(${r}% - 31px)`, i.classList.toggle("is-skill-muted", !f(e, c)), i.setAttribute("aria-pressed", String(m === e.id)), i.tabIndex = m === e.id ? 0 : -1;
		});
		let s = [];
		r.forEach((e, t) => {
			let n = h.get(t), r = n.getBoundingClientRect();
			s.push([
				n,
				e.left - r.left,
				e.top - r.top
			]);
		}), s.forEach(([e, t, n]) => {
			(t || n) && e.animate([{ transform: `translate(${t}px,${n}px)` }, { transform: "translate(0,0)" }], {
				duration: 550,
				easing: "cubic-bezier(.16,1,.3,1)"
			});
		});
		let d = a.get(m);
		o.innerHTML = v.get(m).slice(0, 3).map(({ project: e }) => {
			let t = a.get(e.id), n = (d[0] + t[0]) / 2;
			return `<path d="${`M${d[0]},${d[1]} C${n},${d[1]} ${n},${t[1]} ${t[0]},${t[1]}`}" class="is-related"/>`;
		}).join(""), n && e() && o.querySelectorAll(".is-related").forEach((e) => e.animate([{
			strokeDasharray: "4 8",
			strokeDashoffset: 100,
			opacity: 1
		}, {
			strokeDasharray: "4 8",
			strokeDashoffset: 0,
			opacity: .7
		}], {
			duration: 800,
			easing: "ease-out"
		}));
	}
	function w(n, i = !0) {
		c = n, r.querySelectorAll("[data-skill]").forEach((e) => e.setAttribute("aria-pressed", String(e.dataset.skill === c))), g.forEach((e) => {
			let t = l.find((t) => e.getAttribute("href") === t.url);
			e.classList.toggle("is-skill-muted", t && !f(t, c));
		});
		let a = l.filter((e) => f(e, c));
		if (r.querySelector(".project-filter-status").textContent = c === "All" ? "" : `${a.length} projects use ${c}`, a.some((e) => e.id === m) || (m = a[0].id), S(l.find((e) => e.id === m)), C(!0), i && p === "cards" && c !== "All") {
			let n = g.find((e) => !e.classList.contains("is-skill-muted"));
			n && t.scrollTo({
				left: n.offsetLeft - t.offsetLeft,
				behavior: e() ? "smooth" : "instant"
			});
		}
	}
	r.querySelectorAll("[data-skill]").forEach((e) => e.addEventListener("click", () => w(e.dataset.skill)));
	function T(e) {
		p = e;
		let a = p === "cards";
		r.querySelectorAll("[data-view]").forEach((e) => e.setAttribute("aria-pressed", String(e.dataset.view === p))), t.hidden = !a, i.hidden = a;
		let o = n.querySelector(".gallery-scrubber");
		o && (o.hidden = !a), a || C();
	}
	r.querySelectorAll("[data-view]").forEach((e) => e.addEventListener("click", () => T(e.dataset.view)));
	let E = i.querySelector(".project-map-scroll"), D = history.state?.projectExplorer;
	D && ["All", ...d].includes(D.skill) && h.has(D.selected) && (w(D.skill, !1), m = D.selected, T(D.view === "map" ? "map" : "cards"), E.scrollLeft = D.mapOffset || 0), S(l.find((e) => e.id === m)), C(), addEventListener("pagehide", () => {
		history.replaceState({
			...history.state,
			projectExplorer: {
				view: p,
				skill: c,
				selected: m,
				mapOffset: E.scrollLeft
			}
		}, "");
	});
}
//#endregion
//#region home-features.js
function m(e) {
	t(e), c(e), p(e);
}
//#endregion
export { m as initHomeFeatures };
