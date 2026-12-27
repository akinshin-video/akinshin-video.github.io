const TG = "iakinshin", MAIL = "akinshin189@mail.ru", MAX = "";

const q = (s, r = document) => [...r.querySelectorAll(s)], $ = (s, r = document) => r.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, port = matchMedia("(max-width:820px) and (orientation:portrait)"), fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const run = v => v.play().catch(() => {});
$("#links").innerHTML = (TG ? `<a class="btn" href="https://t.me/${TG}" target="_blank" rel="noopener">Написать в Телеграм</a>` : "") + (MAX ? `<a class="btn ln" href="${MAX}" target="_blank" rel="noopener">Написать в MAX</a>` : "") + (MAIL ? `<a class="btn ln" href="mailto:${MAIL}">${MAIL}</a>` : "") ||
  `<span class="btn off">Написать в Телеграм</span><p class="note">Контакты появятся перед публикацией</p>`;
const T = {
  hero: { d: { p: [[-9, .455, .478, "r"], [.557, 9, .478, "l"]], same: 1, tx: .449, shut: [6.335, 8.84] }, v: { w: 960, t: 1465, p: [[.03, .97, .372, "l"], [.03, .97, .93, "l", 1]], same: 1, shut: [3.4, 5.905] } },
  apex: { d: { p: [[.35, .632, .2, "c"]], nv: 20, tr: [.272, .2575, .242, .2262, .2092, .196, .183] }, v: { p: [[.05, .95, .245, "c"]] } },
  cielo: { d: { p: [[.16, .672, .275, "c"]] }, v: { p: [[.02, .98, .25, "c"]] } },
  sauce: { d: { p: [[.05, .95, .315, "c"]] }, v: { p: [[.03, .97, .25, "c"]] } },
  strela: { d: { p: [[.03, .97, .31, "c"]] }, v: { p: [[.03, .97, .25, "c"]] } },
  port: { d: { p: [[.24, .97, .275, "l"]] }, v: { p: [[.04, .96, .175, "l", 1], [.04, .96, .295, "l", 1]], same: 1, two: ["Аэропорт", "Оренбурга"] } }
};
const GL = (() => {
  const c = document.createElement("canvas"), g = c.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false }); if (!g) return null;
  const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); return o; }, p = g.createProgram();
  g.attachShader(p, sh(g.VERTEX_SHADER, "attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0,1);}"));
  g.attachShader(p, sh(g.FRAGMENT_SHADER, `precision highp float;varying vec2 u;uniform sampler2D t;uniform vec4 r;uniform vec2 f;uniform float k;
    float m(vec2 p){return texture2D(t,vec2(clamp(p.x,.001,.999)*.5,f.x+clamp(p.y,.003,.997)*f.y)).r;}
    void main(){vec2 p=r.xy+u*r.zw;vec3 c=texture2D(t,vec2(p.x,min(p.y,.9985)*f.x)).rgb;float a=max(1.-k,smoothstep(.07,.93,m(p)));
    gl_FragColor=vec4(c*a,a);}`));
  g.linkProgram(p); g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, "a"); g.vertexAttribPointer(g.getAttribLocation(p, "a"), 2, g.FLOAT, false, 0, 0);
  g.bindTexture(g.TEXTURE_2D, g.createTexture()); for (const [k, v] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, v);
  const R = g.getUniformLocation(p, "r"), F = g.getUniformLocation(p, "f"), K = g.getUniformLocation(p, "k");
  return { c,
    load(src, ow, oh) { if (c.width < ow || c.height < oh) { c.width = Math.max(c.width, ow); c.height = Math.max(c.height, oh); } g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src); },
    pass(k, [x, y, w, h], ft, ow, oh) { g.viewport(0, c.height - oh, ow, oh); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.uniform4f(R, x, y, w, h); g.uniform2f(F, ft, ft / 2); g.uniform1f(K, k); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); } };
})();

class Depth {
  constructor(el) {
    this.el = el; this.k = el.dataset.d; this.img = $(".st", el); this.t = $(".ttl", el); this.top = this.k === "hero"; this.live = false; this.hot = false;
    this.bg = document.createElement("canvas"); this.fg = document.createElement("canvas"); this.bg.className = "bg"; this.fg.className = "fg"; this.B = this.bg.getContext("2d", { alpha: false }); this.F = this.fg.getContext("2d");
    this.img.closest("picture,.st").after(this.bg); this.t.after(this.fg);
    if (!this.top) { const e = $("span", this.t); this.html = e.innerHTML; this.name = e.innerHTML.replace(/<[^>]+>/g, " "); }
    this.mode();
  }
  mode() {
    const v = port.matches, c = T[this.k][v ? "v" : "d"], D = this.el.dataset; this.v = v; this.c = c; this.src = `d-${this.k}${v ? "_v" : ""}`;
    this.W = +D.w; this.T = +D.t; if (v) { this.W = c.w || Math.floor(this.T * .8 / 4) * 4; this.T = c.t || this.T; }
    if (!this.top) { this.t.innerHTML = (c.two || [this.html]).map(x => `<span><u>${x}</u></span>`).join(""); this.t.setAttribute("aria-label", this.name); }
    else q("span", this.t).forEach(s => { if (!$("u", s)) s.innerHTML = `<u>${s.textContent}</u>`; });
    this.sp = q("span", this.t); this.t.style.transform = ""; this.m = null; this.pack = null; if (this.vid) { this.vid.remove(); this.vid = null; } if (this.hot) this.warm();
  }
  measure() { this.m = this.sp.map(s => { s.style.fontSize = "100px"; const i = document.createElement("i"); i.style.cssText = "display:inline-block;width:0;height:0"; s.append(i); const a = s.getBoundingClientRect(), b = i.getBoundingClientRect(), r = [s.offsetWidth, i.offsetTop + i.offsetHeight]; i.remove(); return r; }); }
  size() {
    const w = this.el.clientWidth, h = this.el.clientHeight; if (!w) return; if (!this.m) this.measure();
    const c = this.c, W = this.W, H = this.T, tx = c.tx || .5, fx = this.v ? .5 : +this.el.dataset.fx;
    let s = this.top ? (this.v ? w / W : Math.max(w * (1 - tx) / (W * (.968 - fx)), h * .94 / H)) : this.v ? Math.max(w / W, h * .6 / H) : Math.max(w / W, h / H);
    let ox = Math.min(0, Math.max(w - W * s, w * tx - fx * W * s)), oy = this.top && this.v ? 0 : 0; const vh = Math.min(h, H * s);
    this.s = s; this.r = [-ox / s / W, -oy / s / H, w / s / W, vh / s / H];
    const dpr = Math.min(devicePixelRatio || 1, 2), cw = Math.round(Math.min(w * dpr, w / s)), ch = Math.round(cw * vh / w);
    for (const x of [this.bg, this.fg]) { if (x.width !== cw || x.height !== ch) { x.width = cw; x.height = ch; } x.style.width = w + "px"; x.style.height = vh + "px"; }
    Object.assign(this.img.style, { width: W * s + "px", height: H * s + "px", left: ox + "px", top: oy + "px", maxWidth: "none", objectFit: "fill" });
    const low = (this.top ? $(".hb") : $(".ft", this.el.parentElement)).offsetTop - (this.v ? 26 : 30), mg = this.v ? 14 : 30, nav = c.nv ?? (this.v ? 58 : this.top ? 74 : 70), cap = .73, P = c.p.map(([a, b, y, , fr]) => [Math.max(mg, ox + a * W * s), Math.min(w - mg, ox + b * W * s), fr ? Math.min(y * H * s, low) : y * H * s]);
    let z = P.map(([a, b, y], i) => Math.min((b - a) / this.m[i][0] * 100, c.mx ? h * c.mx : 1e9, this.v && c.p[i][4] ? 1e9 : (y - nav) / cap));
    if (c.same) z = z.map(() => Math.min(...z)); if (c.k) { z[1] = Math.min(z[1], z[0] * c.k); z[0] = Math.min(z[0], z[1] / c.k); }
    this.sp.forEach((e, i) => { const [a, b, y] = P[i], f = z[i], t = this.m[i][0] * f / 100, al = c.p[i][3]; e.style.fontSize = f + "px"; e.style.transform = `translate(${(al === "r" ? b - t : al === "l" ? a : (a + b - t) / 2).toFixed(1)}px,${(y - this.m[i][1] * f / 100).toFixed(1)}px)`; e.style.zIndex = c.p[i][4] ? 2 : ""; });
    if (this.top && !this.v) { const g = (P[1][0] - P[0][1]) + z[0] * .02, all = P[0][1] - (P[0][1] - this.m[0][0] * z[0] / 100), end = P[1][0] + this.m[1][0] * z[1] / 100, sh = (w - (all + this.m[1][0] * z[1] / 100)) / 2 - (P[0][1] - all); const H1 = this.el.parentElement.style; H1.setProperty("--wx", Math.min(ox + .742 * W * s, w - 216).toFixed(0) + "px"); H1.setProperty("--wy", (.545 * H * s).toFixed(0) + "px"); H1.setProperty("--ga", sh + "px"); H1.setProperty("--gb", sh + P[0][1] - P[1][0] + z[0] * .015 + "px"); }
    this.t.classList.add("ok"); this.top || this.track(this.vid && this.last === this.vid ? this.vid.currentTime : 0); if (this.last) this.draw(this.last);
  }
  async still() {
    if (this.pack) return; const load = s => { const i = new Image(); i.src = s; return i.decode().then(() => i); }, src = this.src;
    try { const [a, b] = await Promise.all([load(src + ".jpg"), load(src + "_m.webp")]); if (src !== this.src || this.vid && this.last === this.vid) return; const k = .75, c = document.createElement("canvas"), W = Math.round(this.W * k), H = Math.round(this.T * k), M = Math.round(H / 2); c.width = W; c.height = H + M; const x = c.getContext("2d"); x.fillRect(0, 0, W, H + M); x.drawImage(a, 0, 0, W, H); x.drawImage(b, 0, H, W / 2, M); this.pack = c; if (this.last !== this.vid || !this.vid) this.draw(c); } catch (e) {}
  }
  warm() {
    this.hot = true; if (this.top || calm) this.still(); else setTimeout(() => this.last || this.still(), 1400); if (calm || this.vid) return;
    const v = this.vid = document.createElement("video"); v.muted = v.loop = v.playsInline = true; v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.preload = "auto"; v.src = this.src + ".mp4"; this.el.append(v); if (this.live) this.play();
  }
  play() { this.live = true; const v = this.vid; if (!v) return; run(v); if (this.loop === v) return; this.loop = v; const f = (n, m) => { if (this.vid !== v) return; if (this.live && v.readyState > 1 && !v.seeking) { this.draw(v); const t = m ? m.mediaTime : v.currentTime; this.top ? this.beat(t) : this.track(t); } next(); }, next = () => v.requestVideoFrameCallback ? v.requestVideoFrameCallback(f) : requestAnimationFrame(f); next(); }
  stop() { this.live = false; this.vid && this.vid.pause(); }
  track(t) { const a = this.c.tr; if (!a) return; const i = Math.min(a.length - 2, Math.floor(t)), y = a[i] + (a[i + 1] - a[i]) * (t - i); this.t.style.transform = `translateY(${((y - .196) * this.T * this.s).toFixed(2)}px)`; }
  beat(t) { const [a, b] = this.c.shut, on = t >= a && t < b; if (on !== this.on) { this.on = on; this.el.parentElement.classList.toggle("shut", on); } }
  draw(src) {
    if (!this.r) return; const [x, y, w, h] = this.r, vw = src.videoWidth || src.width, vh = src.videoHeight || src.height, ft = Math.round(vw * this.T / this.W) / vh, H = vh * ft, cw = this.bg.width, ch = this.bg.height; this.last = src;
    if (!GL) { this.B.drawImage(src, x * vw, y * H, w * vw, h * H, 0, 0, cw, ch); return; }
    GL.load(src, cw, ch); GL.pass(0, this.r, ft, cw, ch); this.B.drawImage(GL.c, 0, 0, cw, ch, 0, 0, cw, ch); this.rd || (this.rd = true, this.el.classList.add("rd")); GL.pass(1, this.r, ft, cw, ch); this.F.clearRect(0, 0, cw, ch); this.F.drawImage(GL.c, 0, 0, cw, ch, 0, 0, cw, ch);
  }
}
const d = $("#d"), box = $(".dv", d);
const DP = q(".dp").map(e => new Depth(e)), hero = $(".hero");
const all = () => DP.forEach(d => d.size());
Promise.race([Promise.all([document.fonts.load('600 100px Inter', "Аб"), document.fonts.load('600 100px Inter', "Ab")]), new Promise(r => setTimeout(r, 2500))]).finally(() => { DP.forEach(d => d.m = null); all(); DP[0].warm(); DP[0].play(); requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add("on"))); });
document.fonts.addEventListener && document.fonts.addEventListener("loadingdone", () => { DP.forEach(d => d.m = null); all(); });
addEventListener("resize", all); port.addEventListener("change", () => { DP.forEach(d => { d.last = null; d.mode(); }); all(); });
const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const d = DP.find(d => d.el === e.target); d.hot || d.warm(); near.unobserve(e.target); } }), { rootMargin: "120% 0px" });
DP.slice(1).forEach(d => near.observe(d.el));
const CHS = q(".chs").map(b => q(".ch", b)), nav = $("nav"); let tk = 0, ly = scrollY;
const fan = c => { const v = q("video", c); return { live: false, hot: false, warm() { this.hot = true; }, play() { this.live = true; calm || v.forEach(run); }, stop() { this.live = false; v.forEach(x => x.pause()); } }; };
function tick() {
  tk = 0; const h = innerHeight;
  const hr = hero.getBoundingClientRect(); DP[0].hot && (hr.bottom > h * .3 ? DP[0].live || DP[0].play() : DP[0].live && DP[0].stop());
  CHS.forEach(L => L.forEach((c, i) => {
    const a = c.getBoundingClientRect(), n = L[i + 1], p = n ? Math.min(1, Math.max(0, 1 - n.getBoundingClientRect().top / h)) : 0, s = c.firstElementChild.style, sh = c.sh || (c.sh = $(".sh", c).style), vis = a.top < h * .5 && a.bottom > h * .12 && p <= .5, d = c.dd || (c.dd = DP.find(x => c.contains(x.el)) || fan(c));
    if (!calm && p !== c.p) { c.p = p; s.transform = p ? `scale(${(1 - p * .055).toFixed(4)})` : ""; sh.opacity = (p * .6).toFixed(3); } if ((a.top < h && a.bottom > 0 && p < 1) !== c.w) { c.w = !c.w; s.willChange = c.w && !calm ? "transform" : ""; }
    if (a.top < h * .55 && a.bottom > 0) c.classList.add("on");
    if (vis !== d.live) vis ? (d.hot || d.warm(), d.play()) : d.stop();
  }));
  const Y = scrollY; if (Math.abs(Y - ly) > 5) { nav.classList.toggle("up", Y > ly && Y > h * .5); ly = Y; } nav.classList.toggle("top", hr.bottom > h * .55);
}
addEventListener("scroll", () => { tk || (tk = requestAnimationFrame(tick)); }, { passive: true }); addEventListener("resize", tick); tick();
q('a[href^="#"]').forEach(a => a.addEventListener("click", e => { const t = document.getElementById(a.getAttribute("href").slice(1)); if (!t) return; e.preventDefault(); const L = CHS.find(L => L.includes(t)); scrollTo({ top: L ? L[0].parentElement.offsetTop + L.indexOf(t) * L[0].offsetHeight : t.getBoundingClientRect().top + scrollY, behavior: L || calm ? "instant" : "smooth" }); }));
if (fine && !calm) {
  q(".th").forEach(b => { const im = $(".im", b); let v; b.addEventListener("pointerenter", () => { if (!v) { v = document.createElement("video"); v.muted = v.loop = v.playsInline = true; v.src = `m-${b.dataset.k}.mp4`; v.onplaying = () => v.classList.add("on"); $("img", im).after(v); } run(v); }); b.addEventListener("pointerleave", () => { if (v) { v.pause(); v.classList.remove("on"); } }); });
}
const MINI = (() => {
  const A = [], io = new IntersectionObserver(es => es.forEach(e => { const m = A.find(x => x.el === e.target); m.vis = e.intersectionRatio > (port.matches ? .5 : .35); m.go(); }), { threshold: [0, .35, .5, .75] });
  { const el = $(".abv"), v = $("video", el), m = { el, v, vis: false, go() { if (calm) return; m.vis ? run(v) : v.pause(); } }; v.onplaying = () => v.classList.add("on"); A.push(m); }
  q(".cd").forEach(el => {
    const vw = $(".vw", el), im = $("img", vw), v = $("video", vw), L = q("li button", el), nar = el.classList.contains("big") ? "" : "_v", src = k => `c-${k}${nar}`; let on = L[0], tm = 0, held = false;
    const m = { el, v, vis: false, go() { clearTimeout(tm); if (!m.vis || calm) return v.pause(); play(); } };
    const play = () => { const k = on.dataset.c, s = src(k) + ".mp4"; if (!v.src.endsWith("/" + s)) { v.classList.remove("on"); v.src = s; } v.onplaying = () => on.dataset.c === k && v.classList.add("on"); run(v); clearTimeout(tm); tm = setTimeout(next, 3400); };
    const next = () => { if (held || !m.vis || d.open) { clearTimeout(tm); if (m.vis) tm = setTimeout(next, 1200); return; } set(L[(L.indexOf(on) + 1) % L.length]); };
    const set = b => { if (b === on) return; on.classList.remove("on"); on = b; b.classList.add("on"); vw.dataset.k = b.dataset.k; vw.setAttribute("aria-label", "Смотреть ролик: " + b.textContent); const n = new Image(), k = b.dataset.c; n.src = src(k) + ".jpg"; n.decode().catch(() => {}).then(() => { if (on !== b) return; v.classList.remove("on"); v.pause(); im.src = n.src; if (m.vis && !calm) play(); }); };
    L.forEach(b => { b.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { held = true; set(b); } }); b.addEventListener("focus", () => b.matches(":focus-visible") && set(b)); }); el.addEventListener("pointerleave", () => { held = false; }); vw.addEventListener("click", () => show(vw.dataset.k));
    m.set = set; A.push(m);
  });
  A.forEach(m => io.observe(m.el));
  return { all: A, stop() { A.forEach(m => m.v.pause()); }, go() { A.forEach(m => m.go()); } };
})();
let nowk = "";
const show = k => {
  nowk = k; const w = W[k]; box.innerHTML = `<video src="v-${k}.mp4" poster="m-${k}.jpg" controls playsinline autoplay style="--ar:${w[3]}"></video>`; run($("video", box));
  const own = ORD.filter(x => W[x][0] === w[0]); $("b", d).textContent = w[0]; $("em", d).textContent = own.length > 1 ? `${own.indexOf(k) + 1} из ${own.length}` : ""; $("span", d).textContent = w[1] + (w[5] ? `, отрывок ${w[4]} из\u00a0${w[5].replace(" ", "\u00a0")}` : ", " + w[4]); const a = $("p a", d); a.hidden = !w[6]; if (w[6]) a.href = "https://youtu.be/" + w[6];
  if (!d.open) { d.showModal(); DP.forEach(x => x.vid && x.vid.pause()); MINI.stop(); } history.replaceState(null, "", "#" + k);
};
const step = n => show(ORD[(ORD.indexOf(nowk) + n + ORD.length) % ORD.length]);
q("[data-k]:not(.vw)").forEach(b => b.addEventListener("click", () => show(b.dataset.k)));
$(".cl", d).onclick = () => d.close(); $(".pr1", d).onclick = () => step(-1); $(".nx", d).onclick = () => step(1); $(".ask", d).addEventListener("click", () => d.close());
d.addEventListener("click", e => { if (e.target === d || e.target === box) d.close(); });
d.addEventListener("close", () => { box.innerHTML = ""; history.replaceState(null, "", location.pathname); DP.forEach(x => x.live && x.vid && run(x.vid)); MINI.go(); });
d.addEventListener("keydown", e => { if (e.target.tagName === "VIDEO") return; if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
{ const h = decodeURIComponent(location.hash.slice(1)); if (W[h] && !document.getElementById(h)) show(h); }
