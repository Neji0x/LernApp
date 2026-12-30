{
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const md = s => s.replace(/\[\[([\s\S]+?)\]\]/g, (_, c) => `<code>${esc(c)}</code>`);
const LEKT = KAPITEL.flatMap(k => k.lektionen);

// ---------- Speichern (nur in diesem Browser) ----------
let stand = { fertig: [], schritt: {}, pruef: {} };
try { stand = Object.assign(stand, JSON.parse(localStorage.getItem("pixel-lernen") || "{}")); } catch (e) {}
const speichern = () => { try { localStorage.setItem("pixel-lernen", JSON.stringify(stand)); } catch (e) {} };

const GESICHT = `<svg viewBox="236 20 176 124" aria-hidden="true"><path d="M262 74l6-46 32 26q24-8 48 0l32-26 6 46q14 62-62 64-76-2-62-64Z" fill="#2e1539" stroke="#ffffff66" stroke-width="3"/><ellipse cx="300" cy="86" rx="13" ry="15" fill="#ffd04a"/><ellipse cx="348" cy="86" rx="13" ry="15" fill="#ffd04a"/><ellipse cx="302" cy="87" rx="5" ry="11" fill="#2e1539"/><ellipse cx="346" cy="87" rx="5" ry="11" fill="#2e1539"/><path d="M318 104h12l-6 7Z" fill="#ff8fae"/><path d="M324 111q-7 9-14 3M324 111q7 9 14 3" fill="none" stroke="#ff8fae" stroke-width="3" stroke-linecap="round"/></svg>`;
const sagt = (html, gut) => `<div class="sagt ${gut ? "gut" : ""}" role="status">${GESICHT}<div>${html}</div></div>`;
const LOB = ["Schnurr! Genau richtig.", "Perfekt, das sitzt!", "Pfote drauf, stimmt!", "Super gemacht!", "Miau, du kannst das!"];
const lob = () => LOB[Math.floor(Math.random() * LOB.length)];

// ---------- Übungsbilder ----------
const bild = (bg, i) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="${bg}"/>${i}</svg>`);
const tier = (f, o) => `<ellipse cx="200" cy="290" rx="120" ry="80" fill="${f}"/>${o}<circle cx="200" cy="150" r="80" fill="${f}"/><circle cx="172" cy="140" r="11" fill="#fff"/><circle cx="228" cy="140" r="11" fill="#fff"/><circle cx="174" cy="142" r="6" fill="#222"/><circle cx="226" cy="142" r="6" fill="#222"/><path d="M190 165h20l-10 12z" fill="#5a2130"/><path d="M200 177q-12 16-24 5M200 177q12 16 24 5" stroke="#5a2130" stroke-width="4" fill="none"/>`;
const FOTOS = {
  "katze.jpg": bild("#8fd6e8", tier("#f29a3c", `<path d="M130 120l0-70 55 35zM270 120l0-70-55 35z" fill="#f29a3c"/>`)),
  "hund.jpg": bild("#bfe3a8", tier("#b98052", `<ellipse cx="120" cy="140" rx="26" ry="58" fill="#7d5130"/><ellipse cx="280" cy="140" rx="26" ry="58" fill="#7d5130"/>`)),
  "kaffee.jpg": bild("#ffe0a3", `<ellipse cx="190" cy="245" rx="130" ry="22" fill="#fff"/><path d="M110 120h160v60q0 60-80 60t-80-60z" fill="#d81e5b"/><path d="M270 138h20q26 0 26 26t-30 30h-22" fill="none" stroke="#d81e5b" stroke-width="15"/><ellipse cx="190" cy="120" rx="80" ry="18" fill="#5b3420"/><path d="M165 88q-14-18 0-36M205 88q-14-18 0-36" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>`),
  "kuchen.jpg": bild("#ffc9d6", `<ellipse cx="200" cy="245" rx="150" ry="24" fill="#fff"/><path d="M90 150h220v85H90z" fill="#f6d28b"/><path d="M90 185h220v16H90z" fill="#d81e5b"/><path d="M90 150q0-35 110-35t110 35v14q-18 20-36 0t-37 0-37 0-37 0-37 0-26 0z" fill="#fff"/><circle cx="200" cy="102" r="16" fill="#d81e5b"/>`),
  "hafen.jpg": bild("#9fdcf0", `<circle cx="330" cy="60" r="28" fill="#ffd04a"/><path d="M0 190h400v110H0z" fill="#2f7fa8"/><path d="M90 190h200l-28 50H122z" fill="#d81e5b"/><path d="M130 150h110v40H130z" fill="#fff"/><path d="M160 110h24v40h-24zM196 110h24v40h-24z" fill="#2e1539"/><path d="M0 250q50-16 100 0t100 0 100 0 100 0v50H0z" fill="#256a90"/>`),
};

// ---------- Läuft in der Vorschau, vor dem Code der Schülerin ----------
const innen = (O) => {
  const roh = new WeakMap(), melde = m => parent.postMessage(Object.assign({ pixel: O.id }, m), "*");
  const ERR = [], ALERTS = [], fehlt = new Set();
  const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
  const setz = (img, v) => {
    roh.set(img, v);
    const name = v.replace(/^\.\//, ""), kurz = name.replace(/^bilder\//, ""), ok = O.fotos[kurz] && (!O.nurOrdner || name !== kurz);
    if (!ok && !/^data:/.test(v) && !fehlt.has(v)) { fehlt.add(v); melde({ bild: v }); }
    d.set.call(img, ok ? O.fotos[kurz] : /^data:/.test(v) ? v : "data:,");
  };
  Object.defineProperty(HTMLImageElement.prototype, "src", { configurable: true, get() { return roh.get(this) ?? this.getAttribute("src") ?? ""; }, set(v) { setz(this, String(v)); } });
  const pruefBild = e => { const v = e.getAttribute("src"); if (v != null && !/^data:/.test(v)) setz(e, v); };
  new MutationObserver(l => l.forEach(m => { if (m.type === "attributes") { if (m.target.tagName === "IMG") pruefBild(m.target); } else m.addedNodes.forEach(n => { if (n.tagName === "IMG") pruefBild(n); n.querySelectorAll && n.querySelectorAll("img").forEach(pruefBild); }); })).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
  window.addEventListener("error", e => { if (e.message) { ERR.push(e.message); melde({ fehler: e.message }); } });
  window.alert = t => {
    ALERTS.push(String(t)); if (O.tests) return;
    const b = document.createElement("div"); b.style.cssText = "position:fixed;inset:0;background:#0006;display:grid;place-items:center;z-index:9999;font:16px system-ui;color:#222;text-align:left";
    const k = document.createElement("div"); k.style.cssText = "background:#fff;border-radius:14px;padding:20px;min-width:200px;max-width:80%";
    const p = document.createElement("p"); p.textContent = String(t); p.style.margin = "0 0 14px";
    const o = document.createElement("button"); o.textContent = "OK"; o.style.cssText = "padding:8px 20px"; o.onclick = () => b.remove();
    k.append(p, o); b.append(k); document.body.append(b); o.focus();
  };
  window.prompt = window.confirm = () => { melde({ fehler: "prompt" }); return null; };
  let runden = 0; window.__schleife = () => { if (++runden > 20000) throw new Error("Endlosschleife"); return true; };
  ["click", "input", "keydown"].forEach(t => window.addEventListener(t, () => runden = 0, true));
  (O.weg || []).forEach(w => melde({ weg: w }));
  document.addEventListener("click", e => { const a = e.target.closest && e.target.closest("a[href]"); if (!a) return; e.preventDefault(); const z = a.getAttribute("href"); if (z[0] === "#") { const n = document.getElementById(z.slice(1)); if (n) n.scrollIntoView(); else if (z.length > 1) melde({ anker: z }); return; } if (!O.tests) melde({ geh: a.getAttribute("href") }); });
  document.addEventListener("submit", e => e.preventDefault());
  if (!O.tests) return;
  window.addEventListener("load", () => {
    const FILES = O.files, SRC = O.files[O.datei], $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
    const S = q => { const e = $(q); return e ? getComputedStyle(e) : {}; }; const X = q => { const e = $(q); return e ? e.textContent.trim() : ""; };
    const klick = q => $(q) && $(q).click(), setze = (q, v) => { const e = $(q); e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); };
    const P = n => { const t = FILES[n], doc = new DOMParser().parseFromString(t || "", "text/html"); return { da: t != null, text: t || "", one: q => doc.querySelector(q), all: q => [...doc.querySelectorAll(q)], some: q => !!doc.querySelector(q), x: q => { const e = doc.querySelector(q); return e ? e.textContent.trim() : ""; } }; };
    melde({ ergebnis: O.tests().map(f => { try { return !!f({ FILES, SRC, $, $$, X, S, P, klick, setze, ERR, ALERTS }); } catch (e) { return false; } }) });
  });
};
const json = o => JSON.stringify(o).replace(/</g, "\\u003c").replace(/\u2028|\u2029/g, " ");
// Schutz vor Endlosschleifen: jede Bedingung zählt mit
const schutz = js => {
  let aus = "", i = 0; const re = /\b(for|while)\s*\(/g; let m;
  while (re.lastIndex = i, m = re.exec(js)) {
    let p = re.lastIndex, t = 1, q = "", semi = []; const start = p;
    for (; p < js.length && t; p++) { const c = js[p]; if (q) { if (c === "\\") p++; else if (c === q) q = ""; } else if (/["'`]/.test(c)) q = c; else if (c === "(") t++; else if (c === ")") t--; else if (c === ";" && t === 1) semi.push(p); }
    if (t) break;
    const ende = p - 1; let neu = js.slice(start, ende);
    if (m[1] === "while") { if (neu.trim()) neu = `__schleife()&&(${neu})`; }
    else if (semi.length === 2) { const b = js.slice(semi[0] + 1, semi[1]); neu = js.slice(start, semi[0] + 1) + (b.trim() ? `__schleife()&&(${b})` : "__schleife()") + js.slice(semi[1], ende); }
    aus += js.slice(i, start) + neu; i = ende;
  }
  return aus + js.slice(i);
};
// Eigene CSS- und JS-Dateien direkt einsetzen
const einsetzen = (html, files, weg) => html.replace(/<link\b[^>]*>/gi, t => {
  const h = (t.match(/href\s*=\s*["']?([^"'\s>]+)/i) || [])[1]; if (!h || !/\.css$/i.test(h)) return t;
  if (!/rel\s*=\s*["']?stylesheet/i.test(t)) { weg.push("rel"); return ""; }
  const c = files[h.replace(/^\.\//, "")]; if (c == null) { weg.push(h); return ""; } return `<style>${c.replace(/<\/style/gi, "")}</style>`;
}).replace(/<script\b[^>]*\bsrc\s*=\s*["']?([^"'\s>]+)["']?[^>]*>\s*<\/script>/gi, (t, h) => { const c = files[h.replace(/^\.\//, "")]; if (c == null) { weg.push(h); return ""; } return "<script>" + c + "<\/script>"; })
  .replace(/(<script[^>]*>)([\s\S]*?)(<\/script>)/gi, (_, a, b, c) => a + schutz(b) + c);
const bauen = (files, datei, id, opt = {}) => {
  const weg = [], koerper = einsetzen(files[datei] || "", files, weg);
  const tests = opt.tests ? `,tests:()=>[${opt.tests.map(t => `({FILES,SRC,$,$$,X,S,P,klick,setze,ERR,ALERTS})=>(${t})()`).join(",")}]` : "";
  const kopf = `(${innen})({id:${json(id)},datei:${json(datei)},files:${json(files)},fotos:${json(FOTOS)},weg:${json(weg)},nurOrdner:${!!opt.nurOrdner}${tests}})`;
  return "<!DOCTYPE html><script>" + kopf.replace(/<(?=\/script|!--|script)/gi, "\\x3c") + "<\/script>" + koerper;
};
let nr = 0; const hoerer = {};
addEventListener("message", e => { const h = e.data && hoerer[e.data.pixel]; if (h && h.f.contentWindow === e.source) h.cb(e.data); });
const rahmen = () => { const f = document.createElement("iframe"); f.setAttribute("sandbox", "allow-scripts"); f.title = "Vorschau"; return f; };
const testen = (files, datei, pruef, opt) => new Promise(ok => {
  const id = "t" + ++nr, f = rahmen(); f.style.cssText = "position:absolute;left:-9999px;width:600px;height:400px"; f.setAttribute("aria-hidden", "true"); f.tabIndex = -1;
  const ende = r => { clearTimeout(z); delete hoerer[id]; f.remove(); ok(r); };
  const z = setTimeout(() => ende(null), 4000);
  hoerer[id] = { f, cb: m => m.ergebnis && ende(m.ergebnis) };
  f.srcdoc = bauen(files, datei, id, { ...opt, tests: pruef.map(p => String(p[1])) }); document.body.append(f);
});

// ---------- Fehler freundlich erklären ----------
const deutsch = m => {
  let t;
  if (/Endlosschleife/.test(m)) return "Deine Schleife hört nie auf. Zählt sie weiter, zum Beispiel mit i++? Stimmt die Bedingung?";
  if (m === "prompt") return "prompt und confirm gehen hier in der App nicht. Nimm lieber ein Eingabefeld.";
  if (t = m.match(/(?:ReferenceError: )?(?:Can't find variable: )?([\w$äöüß]+) is not defined|Can't find variable: ([\w$]+)/)) return `JavaScript kennt „${t[1] || t[2]}“ nicht. Ist der Name überall gleich geschrieben? Fehlen Anführungszeichen?`;
  if (/null/.test(m)) return "JavaScript findet kein Element mit dieser id. Ist sie in HTML und JavaScript genau gleich geschrieben?";
  if (t = m.match(/([\w.$]+)(?:\(.*\))? is not a function/)) return `„${t[1]}“ gibt es nicht als Befehl. Prüfe Groß- und Kleinschreibung.`;
  if (/SyntaxError|Unexpected|missing|Invalid/i.test(m)) return "Im JavaScript fehlt etwas oder ist zu viel. Zähle Klammern ( ) { } und Anführungszeichen.";
  return "JavaScript meldet: " + m;
};
const OHNE = "area base br col embed hr img input link meta source track wbr".split(" ");
const lintCss = q => {
  const t = q.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, " ")).split("\n"); let offen = 0;
  if (/<\/?\w/.test(t.join("\n"))) return "In einer CSS-Datei stehen keine HTML-Tags, auch kein <style>.";
  for (let i = 0; i < t.length; i++) {
    const z = t[i].trim(); if (!z) continue;
    if (z.includes("{")) { if (offen) return `Zeile ${i + 1}: Davor fehlt eine schließende Klammer }.`; if (z === "{" && !(t[i - 1] || "").trim()) return `Zeile ${i + 1}: Vor { fehlt, wen du meinst, zum Beispiel h1.`; offen = i + 1; }
    const w = z.replace(/^[^{]*\{/, "").replace(/\}.*$/, "").trim();
    if (offen && w && !z.endsWith("{")) {
      if (!w.includes(":")) return `Zeile ${i + 1}: Fehlt da ein Doppelpunkt?`;
      if (!z.includes("}") && !w.endsWith(";")) return `Zeile ${i + 1}: Am Ende fehlt ein Strichpunkt ;`;
    }
    if (z.includes("}")) { if (!offen) return `Zeile ${i + 1}: Diese Klammer } ist zu viel.`; offen = 0; }
  }
  return offen ? `Zeile ${offen}: Die Klammer { ist noch offen. Es fehlt }.` : "";
};
const lint = (q, name = "") => {
  if (/\.css$/.test(name)) return lintCss(q); if (/\.js$/.test(name)) return "";
  if (/[“”„‟]/.test(q.replace(/>[^<]*</g, "><")) ) return "Da sind schräge Anführungszeichen im Code. Im Code brauchst du gerade: \"";
  const leer = q.replace(/<!--[\s\S]*?-->/g, m => m.replace(/[^\n]/g, " ")).replace(/(<(script|style)[^>]*>)([\s\S]*?)(<\/\2>)/gi, (_, a, n, b, c) => a + b.replace(/[^\n]/g, " ") + c);
  const zeile = i => leer.slice(0, i).split("\n").length, stapel = [], re = /<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>|<(\/?)([a-zA-Z][\w-]*)/g; let m;
  while (m = re.exec(leer)) {
    if (m[5]) return `Zeile ${zeile(m.index)}: Bei <${m[4]}${m[5]} fehlt ein > oder ein Anführungszeichen.`;
    const n = m[2].toLowerCase();
    if (/</.test(m[3].replace(/"[^"]*"|'[^']*'/g, ""))) return `Zeile ${zeile(m.index)}: Bei <${m[1]}${n} fehlt das > am Ende.`;
    if (/=\s*"[^"]*\n[^"]*"/.test(m[3]) || /=\s*"[^"]*<[^"]*"/.test(m[3])) return `Zeile ${zeile(m.index)}: Bei <${n}> fehlt wohl ein Anführungszeichen.`;
    if (OHNE.includes(n)) continue;
    if (!m[1]) { stapel.push([n, zeile(m.index)]); continue; }
    const o = stapel[stapel.length - 1];
    if (!o) return `Zeile ${zeile(m.index)}: </${n}> schließt etwas, das nie geöffnet wurde.`;
    if (o[0] !== n) return stapel.some(s => s[0] === n) ? `Zeile ${o[1]}: <${o[0]}> ist noch offen. Es fehlt </${o[0]}>.` : `Zeile ${zeile(m.index)}: </${n}> passt nicht. Offen ist gerade <${o[0]}>.`;
    stapel.pop();
  }
  const r = stapel.pop(); return r ? `Zeile ${r[1]}: <${r[0]}> ist noch offen. Es fehlt </${r[0]}>.` : "";
};

// ---------- Farben im Editor ----------
const farbe = (q, name = "") => {
  let inJs = false, inCss = false; const w = (k, s) => `<span class="${k}">${s}</span>`;
  const js = t => t.replace(/(\/\/[^\n]*)|("[^"\n]*"?|'[^'\n]*'?)|\b(let|const|var|function|if|else|return|for|while|true|false)\b|([&<>])/g, (a, c, s, k, z) => c ? w("c", esc(c)) : s ? w("s", esc(s)) : k ? w("k", k) : esc(z));
  const css = t => t.replace(/(\/\*[\s\S]*?(?:\*\/|$))|([^{};\/]+)(?=\{)|([\w-]+)(\s*:)([^;{}\n]*)|([&<>])/g, (a, c, s, p, d, v, z) => c ? w("c", esc(c)) : s ? w("t", esc(s)) : p ? w("k", p) + d + w("s", esc(v)) : esc(z || a));
  if (/\.css$/.test(name)) return css(q) + "\n"; if (/\.js$/.test(name)) return js(q) + "\n";
  return q.replace(/(<!--[\s\S]*?(?:-->|$))|(<\/?[a-zA-Z!][^<>]*>?)|([^<]+|<)/g, (a, c, t, x) => {
    if (inJs && !/^<\/script/i.test(a)) return js(a);
    if (inCss && !/^<\/style/i.test(a)) return css(a);
    if (c) return w("c", esc(c));
    if (t) { inJs = /^<script/i.test(t); inCss = /^<style/i.test(t); return w("t", t.replace(/("[^"]*"?|'[^']*'?)|([^"']+)/g, (_, s, r) => s ? w("s", esc(s)) : esc(r))); }
    return esc(x);
  }) + "\n";
};

// ---------- Editor mit Dateien und Vorschau ----------
const studio = (ziel, files, opt = {}) => {
  let datei = opt.start || "index.html", zeigt = "index.html", uhr, uhr2, sicher = false;
  const id = "v" + ++nr, f = rahmen();
  ziel.innerHTML = `<div class="studio"><div class="ed"><div class="reiter"></div><div class="feld"><pre aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" aria-label="Dein Code"></textarea></div><div class="tasten" aria-label="Sondertasten">${["<", ">", "/", "=", '"', "'", "(", ")", "{", "}", ":", ";", "#", "+"].map(t => `<button type="button" tabindex="-1">${esc(t)}</button>`).join("")}</div></div><div class="br"><header><span></span><button type="button">Neu laden</button></header></div></div><p class="hinweis" role="status"></p>${opt.mehr ? `<form class="werkz"><input aria-label="Name der neuen Datei" placeholder="kontakt.html, style.css" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="btn leise">+ Datei</button><button type="button" class="btn leise weg">Datei löschen</button><button type="button" class="btn leise kop">Code kopieren</button></form>` : ""}`;
  const ta = $("textarea", ziel), pre = $(".feld pre", ziel), hin = $(".hinweis", ziel), reiter = $(".reiter", ziel);
  $(".br", ziel).append(f);
  const vorschau = (n = zeigt) => { if (/\.html$/.test(n)) zeigt = n; if (files[zeigt] == null) zeigt = "index.html"; n = zeigt; hin.textContent = ""; $(".br span", ziel).textContent = n; f.srcdoc = bauen(files, n, id, opt); };
  hoerer[id] = { f, cb: m => {
    if (m.fehler) hin.textContent = "Pixel sagt: " + deutsch(m.fehler);
    if (m.bild != null) hin.textContent = `Pixel sagt: Das Bild „${m.bild}“ finde ich nicht. Name und Ordner richtig?`;
    if (m.weg) hin.textContent = m.weg === "rel" ? 'Pixel sagt: In der link-Zeile fehlt rel="stylesheet".' : `Pixel sagt: Die Datei „${m.weg}“ finde ich nicht. Name richtig?`;
    if (m.anker) hin.textContent = `Pixel sagt: Auf dieser Seite gibt es keine id „${m.anker.slice(1)}“.`;
    if (m.geh != null) {
      const z = m.geh.replace(/^\.\//, "").split("#")[0];
      if (/^https?:/.test(z)) hin.textContent = "Pixel sagt: Dieser Link führt ins Internet. Der Weg stimmt! Öffnen kannst du ihn am echten Computer.";
      else if (files[z] != null) { vorschau(z); }
      else if (z) hin.textContent = `Pixel sagt: Die Datei „${z}“ gibt es nicht. Vorhanden: ${Object.keys(files).join(", ")}.`;
    } } };
  const malen = () => { pre.innerHTML = farbe(ta.value, datei); pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; };
  const tabs = () => { reiter.innerHTML = Object.keys(files).map(n => `<button type="button" aria-pressed="${n === datei}">${esc(n)}</button>`).join(""); };
  const auf = n => { datei = n; ta.value = files[n]; ta.scrollTop = ta.scrollLeft = 0; sicher = false; if (opt.mehr) $(".weg", ziel).textContent = "Datei löschen"; tabs(); malen(); vorschau(n); };
  const neu = () => {
    files[datei] = ta.value; malen(); opt.weg && opt.weg(files);
    clearTimeout(uhr); clearTimeout(uhr2);
    uhr = setTimeout(() => vorschau(datei), 500);
    uhr2 = setTimeout(() => { const l = lint(files[datei], datei); if (l) hin.textContent = "Pixel sagt: " + l; }, 1600);
  };
  const tippe = t => { ta.focus(); ta.setRangeText(t, ta.selectionStart, ta.selectionEnd, "end"); neu(); };
  ta.oninput = () => { if (/[“”„‘’‚]/.test(ta.value) && /[“”„‘’‚]/.test(ta.value.slice(ta.selectionStart - 1, ta.selectionStart))) { const p = ta.selectionStart, z = ta.value[p - 1]; ta.setRangeText(/[“”„]/.test(z) ? '"' : "'", p - 1, p, "end"); } neu(); };
  ta.onscroll = () => { pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; };
  ta.onkeydown = e => {
    if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); tippe("  "); }
    if (e.key === "Escape") ta.blur();
    if (e.key === "Enter" && !e.isComposing) { const z = ta.value.slice(0, ta.selectionStart).split("\n").pop().match(/^ */)[0]; if (z) { e.preventDefault(); tippe("\n" + z); } }
  };
  $(".tasten", ziel).onpointerdown = e => { const b = e.target.closest("button"); if (b) e.preventDefault(); };
  $(".tasten", ziel).onclick = e => { const b = e.target.closest("button"); if (b) tippe(b.textContent); };
  reiter.onclick = e => { const b = e.target.closest("button"); if (b) auf(b.textContent); };
  $(".br button", ziel).onclick = () => vorschau(datei);
  if (opt.mehr) {
    const ein = $(".werkz input", ziel);
    $(".werkz", ziel).onsubmit = e => {
      e.preventDefault(); let n = ein.value.trim(); if (!n) { ein.focus(); hin.textContent = "Pixel sagt: Tippe erst einen Namen ein, zum Beispiel kontakt.html."; return; }
      if (/[^a-z0-9._-]/.test(n)) { hin.textContent = "Pixel sagt: Nur kleine Buchstaben, Zahlen und Bindestriche. Keine Leerzeichen, kein ä, ö, ü, ß."; return; }
      if (!/.\.(html|css|js)$/.test(n)) { hin.textContent = "Pixel sagt: Der Name muss auf .html enden, oder auf .css fürs Aussehen."; return; }
      if (files[n] != null) { hin.textContent = "Pixel sagt: Diese Datei gibt es schon."; return; }
      files[n] = ""; ein.value = ""; opt.weg && opt.weg(files); auf(n); ta.focus({ preventScroll: true });
    };
    $(".weg", ziel).onclick = e => {
      if (datei === "index.html") { hin.textContent = "Pixel sagt: Die Startseite brauchst du immer."; return; }
      if (!sicher) { sicher = true; e.target.textContent = "Wirklich löschen?"; return; }
      delete files[datei]; opt.weg && opt.weg(files); auf("index.html");
    };
    $(".kop", ziel).onclick = e => kopiere(ta.value, e.target);
  }
  auf(datei);
  return { files, setzen: neuF => { Object.assign(files, neuF); opt.weg && opt.weg(files); auf(files[datei] != null ? datei : "index.html"); } };
};
const kopiere = (t, b) => { const alt = b.textContent; navigator.clipboard.writeText(t).then(() => b.textContent = "Kopiert!", () => b.textContent = "Bitte von Hand kopieren").then(() => setTimeout(() => b.textContent = alt, 1600)); };

const ergebnisHtml = (pruef, r, datei) => {
  if (!r) return sagt("<p><b>Ich konnte die Seite nicht prüfen.</b> Meist ist ein script oder ein Kommentar nicht geschlossen, oder eine Schleife hört nie auf.</p>");
  const alle = r.every(Boolean), l = alle || !datei ? "" : `${datei[0]}, ${lint(datei[1], datei[0])}`;
  return sagt(`<p><b>${alle ? lob() : r.some(Boolean) ? "Fast! Das fehlt noch:" : "Noch nicht ganz. Das brauchst du:"}</b></p><ul>${pruef.map((p, i) => `<li>${r[i] ? "✓" : "○"} ${esc(p[0])}</li>`).join("")}</ul>${l ? `<p style="margin-top:8px">${esc(l)}</p>` : ""}`, alle);
};

// ---------- Startseite ----------
const HAKEN = `<span class="kreis"><svg viewBox="0 0 14 14"><path d="m2.500 7.500 3 3 6-7"/></svg></span>`;
const startseite = () => {
  const fertig = l => stand.fertig.includes(l.id), n = LEKT.filter(fertig).length, dran = LEKT.find(l => !fertig(l));
  $("#heldtext").textContent = !n ? "Hey Olivia! Hier lernst du Schritt für Schritt, eigene Webseiten zu bauen." : dran ? `${n} von ${LEKT.length} Lektionen geschafft. Als Nächstes: ${dran.titel}.` : "Alle Lektionen geschafft! Jetzt übe die Prüfungen.";
  $("#gesamt").style.width = n / LEKT.length * 100 + "%";
  const k = $("#weiterlernen"); k.href = dran ? "#lektion-" + dran.id : "#pruefung"; k.textContent = !n ? "Los geht’s" : dran ? "Weiterlernen" : "Zur Übungsprüfung";
  $("#kapitel").innerHTML = KAPITEL.map(k => `<section class="kapitel"><header><h2>${k.titel}</h2><span>${k.lektionen.filter(fertig).length} von ${k.lektionen.length}</span></header><div class="glas">${k.lektionen.map(l => `<a class="${fertig(l) ? "fertig" : l === dran ? "dran" : ""}" href="#lektion-${l.id}">${HAKEN}<span>${l.titel}${fertig(l) ? `<span class="nurlesen"> geschafft</span>` : ""}</span></a>`).join("")}</div></section>`).join("");
};
const SPRUECHE = ["Miau!", "Schnurr…", "Hallo Olivia!", "Das ist JavaScript!", "Du schaffst das!"]; let klicks = 0;
$("#katze").insertAdjacentHTML("beforeend", GESICHT);
$("#katze").onclick = () => { $("#sprech").hidden = false; $("#sprech").textContent = SPRUECHE[klicks++ % SPRUECHE.length]; };

// ---------- Lektion ----------
const mischen = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const lektion = id => {
  const l = LEKT.find(x => x.id === id), v = $("#v-lektion"); if (!l) { location.hash = "#start"; return; }
  let i = Math.min(stand.schritt[id] || 0, l.schritte.length - 1);
  const zeig = () => {
    const s = l.schritte[i]; stand.schritt[id] = i; speichern();
    v.innerHTML = `<div class="kopf"><a href="#start">Zurück</a><div class="leiste" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="${l.schritte.length}" aria-valuenow="${i}"><i style="width:${(i + .4) / l.schritte.length * 100}%"></i></div></div><div class="karte ${s.art === "code" ? "breit" : ""}"><div class="inhalt"></div><div class="fuss"><button class="btn leise zur" ${i ? "" : "disabled"}>Zurück</button><button class="btn vor">Weiter</button></div></div>`;
    const inh = $(".inhalt", v), vor = $(".vor", v);
    $(".zur", v).onclick = () => { i--; zeig(); }; vor.onclick = () => { i++; i < l.schritte.length ? zeig() : fest(); };
    ART[s.art](s, inh, vor, l); scrollTo(0, 0);
  };
  const fest = () => {
    if (!stand.fertig.includes(id)) stand.fertig.push(id); stand.schritt[id] = 0; speichern();
    const n = LEKT[LEKT.indexOf(l) + 1];
    v.innerHTML = `<div class="karte fest">${GESICHT}<h1>Geschafft!</h1><p><b>${l.titel}</b> kannst du jetzt.</p><p>${n ? "Als Nächstes: " + n.titel : "Das war die letzte Lektion. Zeit für eine Übungsprüfung!"}</p><div class="fuss" style="justify-content:center"><a class="btn leise" href="#start">Übersicht</a><a class="btn" href="${n ? "#lektion-" + n.id : "#pruefung"}">${n ? "Nächste Lektion" : "Zur Prüfung"}</a></div></div>`; scrollTo(0, 0);
  };
  zeig();
};
const probe = (code, nach) => { const id = "v" + ++nr, f = rahmen(), k = document.createElement("div"); k.className = "probe"; k.append(f); hoerer[id] = { f, cb() {} }; f.srcdoc = bauen({ "index.html": code }, "index.html", id); nach.after(k); };
const ART = {
  lies(s, e) {
    e.innerHTML = `<h2>${s.titel}</h2>${md(s.text)}${s.code ? `<pre>${farbe(s.code, s.css ? "a.css" : "")}</pre>` : ""}${s.zeig ? `<h3>So sieht das aus</h3>` : ""}${s.danach ? md(s.danach) : ""}`;
    if (s.zeig) probe(s.code, $("h3", e));
  },
  quiz(s, e, vor) {
    vor.disabled = true;
    const wahl = mischen(s.antworten.map((t, i) => [t, i]));
    e.innerHTML = `<h2>${esc(s.frage)}</h2>${s.code ? `<pre>${farbe(s.code).replace("___", `<span class="luecke">?</span>`)}</pre>` : ""}<div class="antw ${s.code ? "mono" : ""}">${wahl.map(([t, i]) => `<button type="button" data-i="${i}">${esc(t)}</button>`).join("")}</div><div class="rueck"></div>`;
    $(".antw", e).onclick = x => {
      const b = x.target.closest("button"); if (!b || b.disabled) return; const ok = +b.dataset.i === s.richtig;
      b.className = ok ? "ja" : "nein"; b.disabled = true;
      if (ok) { $$(".antw button", e).forEach(k => k.disabled = true); vor.disabled = false; vor.focus({ preventScroll: true }); if (s.code) { const lk = $(".luecke", e); lk.textContent = s.antworten[s.richtig]; } }
      $(".rueck", e).innerHTML = ok ? sagt(`<p><b>${lob()}</b> ${esc(s.warum)}</p>`, true) : sagt("<p><b>Knapp daneben.</b> Probier eine andere Antwort.</p>");
      $(".rueck", e).scrollIntoView({ block: "nearest" });
    };
  },
  luecke(s, e, vor) { ART.quiz(s, e, vor); },
  puzzle(s, e, vor) {
    vor.disabled = true; let rest = mischen(s.zeilen.map((_, i) => i)), da = [];
    if (rest.every((x, i) => x === i)) rest.reverse();
    e.innerHTML = `<h2>${esc(s.frage)}</h2><div class="gebaut" aria-label="Deine Reihenfolge"></div><p class="hinweis">Falsch gelegt? Tippe die Zeile oben an, dann kommt sie zurück.</p><div class="antw ${s.klartext ? "" : "mono"}"></div><div class="rueck"></div>`;
    const gleich = (a, p) => a === p || (s.egal && s.egal.includes(a) && s.egal.includes(p));
    const mal = pruef => {
      $(".gebaut", e).innerHTML = da.length ? da.map((x, p) => `<button type="button" class="${pruef && !gleich(x, p) ? "nein" : ""}">${s.klartext ? p + 1 + ". " + esc(s.zeilen[x]) : farbe(s.zeilen[x]).trimEnd()}</button>`).join("") : `<span class="c">Hier entsteht deine Lösung</span>`;
      $(".antw", e).innerHTML = rest.map(x => `<button type="button">${esc(s.zeilen[x].trim())}</button>`).join("");
      $$(".gebaut button", e).forEach((b, p) => b.onclick = () => { if (!vor.disabled) return; rest.push(da.splice(p, 1)[0]); $(".rueck", e).innerHTML = ""; mal(); });
      $$(".antw button", e).forEach((b, p) => b.onclick = () => {
        da.push(rest.splice(p, 1)[0]); const voll = !rest.length, ok = voll && da.every(gleich); mal(voll);
        if (voll) { vor.disabled = !ok; $(".rueck", e).innerHTML = ok ? sagt(`<p><b>${lob()}</b></p>`, true) : sagt("<p><b>Fast.</b> Die rosa Zeilen stehen noch falsch. Tippe sie an und leg sie neu.</p>"); }
      });
    }; mal();
  },
  code(s, e, vor, l) {
    const offen = stand.fertig.includes(l.id); vor.disabled = !offen;
    e.innerHTML = `<h2>${s.titel}</h2>${md(s.text)}<div class="ws"></div><div class="rueck"></div><div class="werkz"><button class="btn pr">Prüfen</button><button class="btn leise tp">Tipp</button><button class="btn leise ls" hidden>Lösung zeigen</button></div>`;
    const st = studio($(".ws", e), { ...s.dateien }, { mehr: s.mehr, start: s.start, nurOrdner: l.nurOrdner }), r = $(".rueck", e), pr = $(".pr", e);
    pr.onclick = async () => {
      pr.disabled = true; const erg = await testen(st.files, "index.html", s.pruef, { nurOrdner: l.nurOrdner }); pr.disabled = false; if (!r.isConnected) return;
      const kaputt = Object.entries(st.files).find(([n, t]) => lint(t, n));
      r.innerHTML = ergebnisHtml(s.pruef, erg, kaputt);
      if (erg && erg.every(Boolean)) vor.disabled = false; else $(".ls", e).hidden = false;
      r.scrollIntoView({ block: "nearest" });
    };
    $(".tp", e).onclick = () => { r.innerHTML = sagt(`<p><b>Tipp:</b> ${esc(s.tipp)}</p>`); $(".ls", e).hidden = false; };
    $(".ls", e).onclick = () => { st.setzen(s.loesung); vor.disabled = false; r.innerHTML = sagt("<p>So geht es. Schau es dir in Ruhe an, lösch es wieder und <b>tippe es selbst</b>. So bleibt es im Kopf.</p>"); };
  },
};

const BILDTEXT = `<p class="hinweis">Bilder zum Benutzen: ${Object.keys(FOTOS).map(n => `<code>${n}</code>`).join(" ")}</p>`;
// ---------- Prüfung ----------
let takt;
const pruefung = id => {
  const v = $("#v-pruefung"), p = PRUEFUNGEN.find(x => x.id === id);
  if (!p) {
    v.innerHTML = `<h1>Übungsprüfung</h1><p>Leeres Blatt, eine Aufgabe, los. Nimm dir Zeit. Beim ersten Mal darfst du spicken, beim zweiten Mal versuch es ohne.</p><div class="raster">${PRUEFUNGEN.map(p => `<article><h3>${p.titel}</h3><p>Etwa ${p.zeit} Minuten${stand.pruef[p.id] ? (stand.pruef[p.id].ok ? ", bestanden" : ", angefangen") : ""}</p><a class="btn" href="#pruefung-${p.id}">${stand.pruef[p.id] ? "Weitermachen" : "Starten"}</a></article>`).join("")}</div><h2>Erklär es dem Lehrer</h2><p>Sag die Antwort erst laut, dann tippe auf die Frage. Eigene Worte sind besser als auswendig gelernte.</p><div class="liste glas">${LEHRERFRAGEN.map(([f, a]) => `<details><summary>${esc(f)}</summary><p>${esc(a)}</p></details>`).join("")}</div>`; return;
  }
  const st = stand.pruef[id] || (stand.pruef[id] = { files: { "index.html": "" }, sek: 0, ok: false });
  v.innerHTML = `<div class="kopf"><a href="#pruefung">Zurück</a><b class="uhr" style="margin-left:auto"></b></div><h1>${p.titel}</h1>${p.text}<div class="ws"></div>${BILDTEXT}<div class="rueck"></div><div class="werkz"><button class="btn pr">Abgeben und prüfen</button><button class="btn leise nx">Von vorne anfangen</button></div>`;
  const uhr = () => $(".uhr", v).textContent = `${Math.floor(st.sek / 60)} von ${p.zeit} Minuten`; uhr();
  takt = setInterval(() => { if (document.hidden) return; st.sek++; if (st.sek % 10 === 0) { speichern(); uhr(); } }, 1000);
  studio($(".ws", v), st.files, { mehr: true, weg: speichern });
  $(".pr", v).onclick = async e => {
    const b = e.currentTarget; b.disabled = true; const r = await testen(st.files, "index.html", p.pruef); b.disabled = false; const z = $(".rueck", v); if (!z) return;
    const k = Object.entries(st.files).find(([n, t]) => lint(t, n)); if (r && r.every(Boolean)) { st.ok = true; speichern(); }
    z.innerHTML = ergebnisHtml(p.pruef, r, k) + (r && r.every(Boolean) ? "<p>Klick jetzt noch einmal selbst alles durch. Das macht der Lehrer auch.</p>" : ""); z.scrollIntoView({ block: "nearest" });
  };
  let j = 0; $(".nx", v).onclick = e => { if (!j++) { e.target.textContent = "Wirklich alles löschen?"; return; } delete stand.pruef[id]; speichern(); route(); };
};

// ---------- Spickzettel ----------
const spicker = () => {
  const q = $("#suche").value.trim().toLowerCase(), l = SPICKER.filter(s => (s[0] + s[1]).toLowerCase().includes(q));
  $("#spickliste").innerHTML = l.map(s => `<article><h3>${esc(s[0])}</h3><pre>${farbe(s[1], s[2] ? "a.css" : "")}</pre><button class="btn leise" data-i="${SPICKER.indexOf(s)}">Kopieren</button></article>`).join("") || "<p>Dazu habe ich nichts. Versuch es mit einem anderen Wort.</p>";
};
$("#suche").oninput = spicker; $("#spickliste").onclick = e => { const b = e.target.closest("[data-i]"); if (b) kopiere(SPICKER[b.dataset.i][1], b); };
$("#hilfeliste").innerHTML = HILFE.map(([f, a]) => `<details><summary>${esc(f)}</summary><p>${esc(a)}</p></details>`).join("");

self.PIXEL = { testen, LEKT, lint, deutsch, schutz, FOTOS, esc, farbe };
// ---------- Navigation ----------
const route = () => {
  clearInterval(takt); speichern(); Object.keys(hoerer).forEach(k => k[0] === "v" && delete hoerer[k]);
  const h = location.hash.slice(1), teil = h.split("-")[0], rest = h.slice(teil.length + 1);
  const wo = ["lektion", "werkstatt", "pruefung", "spicker"].includes(teil) ? teil : "start";
  ["start", "lektion", "werkstatt", "pruefung", "spicker"].forEach(n => $("#v-" + n).hidden = n !== wo);
  $$("#oben a").forEach(a => a.getAttribute("href") === "#" + (wo === "lektion" ? "start" : wo) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  ({ start: startseite, lektion: () => lektion(rest), werkstatt: () => WERKSTATT.start($("#ide")), pruefung: () => pruefung(rest), spicker })[wo](); scrollTo(0, 0);
};
addEventListener("hashchange", route); addEventListener("pagehide", speichern); route();

}
