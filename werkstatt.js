// Die Werkstatt: Dateien, Editor, Browser-Vorschau, Konsole, Untersuchen, Versionen, ZIP.
const WERKSTATT = (() => {
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const id = () => Math.random().toString(36).slice(2, 9);
const istText = p => /\.(html|css|js|json|txt|md|svg|csv)$/i.test(p), istBild = p => /\.(jpe?g|png|gif|webp|svg)$/i.test(p), istVideo = p => /\.(mp4|webm|mov)$/i.test(p), istTon = p => /\.(mp3|wav|ogg|m4a)$/i.test(p);
const endung = p => (p.match(/\.(\w+)$/) || [, ""])[1].toLowerCase();
const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const IC = { plus: ic("M12 5v14M5 12h14"), hoch: ic("M12 16V4m-5 5 5-5 5 5M4 17v3h16v-3"), mehr: ic("M5 12h.01M12 12h.01M19 12h.01"), zur: ic("m14 6-6 6 6 6"), vor: ic("m10 6 6 6-6 6"), neu: ic("M19 12a7 7 0 1 1-2-5l2 2m0-5v5h-5"), gross: ic("M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"), such: ic("M5 4l14 7-6 2-2 6Z") };

// ---------- Speicher: IndexedDB, damit auch Bilder Platz haben ----------
const db = new Promise(ok => { try { const r = indexedDB.open("olivia-werkstatt", 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ok(null); } catch (e) { ok(null); } });
const holen = async () => { const d = await db; if (!d) return null; return new Promise(ok => { const r = d.transaction("kv").objectStore("kv").get("alles"); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); }); };
let warnte = false;
const sichern = async () => { const d = await db, w = () => { if (!warnte) { warnte = true; toast("Speichern geht in diesem Browser nicht. Lade dein Projekt als ZIP herunter."); } }; if (!d) return w(); try { const t = d.transaction("kv", "readwrite"); t.objectStore("kv").put(W, "alles"); t.onerror = t.onabort = w; } catch (e) { w(); } };
let sUhr; const bald = () => { clearTimeout(sUhr); sUhr = setTimeout(sichern, 400); };
addEventListener("pagehide", () => W && sichern()); document.addEventListener("visibilitychange", () => document.hidden && W && sichern());

// ---------- Vorlagen ----------
const FOTO = n => "foto:" + n; // eingebaute Bilder nur als Verweis speichern
const nav = (a, b = "") => `  <nav>\n    <a href="${b}index.html">Start</a>\n    <a href="${b}karte.html">Karte</a>\n    <a href="${b}kontakt.html">Kontakt</a>\n  </nav>`;
const mitJs = h => h.replace("</body>", `  <script src="script.js"></script>\n</body>`);
const VORLAGEN = {
  cafe: ["Café Miez", "Fertige Webseite mit 3 Seiten, Bildern, CSS und JavaScript zum Umbauen", () => ({
    "index.html": seiteCss("Café Miez", nav() + `\n\n  <header>\n    <h1>Café Miez</h1>\n    <p>Kuchen essen, Katzen streicheln.</p>\n  </header>\n\n  <main>\n    <img src="bilder/katze.jpg" alt="Unsere Katze Mimi">\n    <h2>Über uns</h2>\n    <p>Bei uns wohnen fünf Katzen. Sie freuen sich auf dich!</p>\n  </main>\n\n  <footer>\n    <p>Café Miez, Katzenweg 5</p>\n  </footer>`),
    "karte.html": seiteCss("Karte", nav() + `\n\n  <main>\n    <h1>Unsere Karte</h1>\n    <div class="reihe">\n      <div class="kasten">\n        <img src="bilder/kaffee.jpg" alt="Eine Tasse Kaffee">\n        <h3>Kaffee</h3>\n        <p>2,50 €</p>\n      </div>\n      <div class="kasten">\n        <img src="bilder/kuchen.jpg" alt="Ein Stück Kuchen">\n        <h3>Kuchen</h3>\n        <p>3,00 €</p>\n      </div>\n    </div>\n  </main>`),
    "kontakt.html": mitJs(seiteCss("Kontakt", nav() + `\n\n  <main>\n    <h1>Tisch reservieren</h1>\n    <input id="gast" placeholder="Dein Name">\n    <button onclick="reservieren()">Reservieren</button>\n    <p id="antwort"></p>\n  </main>\n`)),
    "style.css": "body {\n  margin: 0;\n  background-color: #fff8ef;\n  color: #3b2a3f;\n  font-family: Verdana, sans-serif;\n}\n\nnav {\n  background-color: #7a3b69;\n  padding: 18px;\n}\n\nnav a {\n  color: white;\n  text-decoration: none;\n  padding: 10px;\n}\n\nnav a:hover {\n  background-color: #a65a93;\n}\n\nheader, main, footer {\n  padding: 20px;\n}\n\nimg {\n  width: 220px;\n  max-width: 100%;\n  border-radius: 16px;\n}\n\n.reihe {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n}\n\n.kasten {\n  background-color: white;\n  padding: 16px;\n  border-radius: 20px;\n}\n",
    "script.js": `function reservieren() {\n  let name = document.getElementById("gast").value;\n  if (name == "") {\n    document.getElementById("antwort").textContent = "Wie heißt du denn?";\n  } else {\n    document.getElementById("antwort").textContent = "Tisch für " + name + " ist reserviert!";\n  }\n  console.log("Reservierung für", name);\n}\n`,
    "bilder/katze.jpg": FOTO("katze.jpg"), "bilder/kaffee.jpg": FOTO("kaffee.jpg"), "bilder/kuchen.jpg": FOTO("kuchen.jpg"), "bilder/hund.jpg": FOTO("hund.jpg"), "bilder/hafen.jpg": FOTO("hafen.jpg") })],
  geruest: ["Grundgerüst", "index.html, style.css und script.js, fertig verbunden", () => ({ "index.html": mitJs(seiteCss("Meine Seite", "  <h1>Meine Seite</h1>\n")), "style.css": "body {\n  font-family: Verdana, sans-serif;\n}\n", "script.js": "" })],
  leer: ["Ganz leer", "Nur eine leere index.html, wie in der Prüfung", () => ({ "index.html": "" })],
};

let W = null, P = null, cm = null, docs = {}, offen = [], datei = "", root = null, frame = null, kanal = "", seiteOffen = "index.html", verlauf = [], vIdx = -1, sprung = "", inspekt = false, werkTab = "konsole", meldungen = [], ungesichert = false, linien = null;
const OPT = { hilfe: true, live: true, gr: 15, umbruch: false };

// ---------- Kleine Helfer ----------
let tUhr; const toast = t => { let e = $("#toast"); if (!e) { e = document.createElement("div"); e.id = "toast"; e.setAttribute("role", "status"); document.body.append(e); } e.textContent = t; e.hidden = false; clearTimeout(tUhr); tUhr = setTimeout(() => e.hidden = true, 2800); };
const dialog = (html, bereit) => new Promise(ok => {
  const d = document.createElement("dialog"); d.innerHTML = html; document.body.append(d); let wert = null;
  const zu = w => { wert = w; d.close(); }; d.addEventListener("close", () => { d.remove(); ok(wert); });
  d.addEventListener("click", e => { if (e.target === d) d.close(); const b = e.target.closest("[data-w]"); if (b) zu(b.dataset.w); });
  bereit && bereit(d, zu); d.showModal();
});
const KNOEPFE = (ja, nein = "Abbrechen") => `<div class="fuss"><button type="button" class="btn leise" data-w="">${nein}</button><button class="btn">${ja}</button></div>`;
const frage = (titel, wert, ok, hilfe = "") => dialog(`<form><h2>${esc(titel)}</h2>${hilfe ? `<p>${hilfe}</p>` : ""}<input type="text" aria-label="${esc(titel)}" value="${esc(wert)}" autocapitalize="off" autocorrect="off" spellcheck="false">${KNOEPFE(ok)}</form>`, (d, zu) => { const i = $("input", d); $("form", d).onsubmit = e => { e.preventDefault(); zu(i.value.trim()); }; setTimeout(() => { i.focus(); const p = i.value.lastIndexOf("."); i.setSelectionRange(0, p > 0 ? p : i.value.length); }); });
const sicher = (titel, text, ok) => dialog(`<form><h2>${esc(titel)}</h2><p>${esc(text)}</p>${KNOEPFE(ok)}</form>`, (d, zu) => $("form", d).onsubmit = e => { e.preventDefault(); zu("ja"); });
const wahl = (titel, liste) => dialog(`<h2>${esc(titel)}</h2><div class="wahl">${liste.map(([w, t, s]) => `<button type="button" data-w="${esc(w)}"><b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ""}</button>`).join("")}</div><button type="button" class="btn leise" data-w="">Schließen</button>`);
const laden = (blob, name) => { const a = document.createElement("a"), u = URL.createObjectURL(blob); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 9000); };
const putz = n => n.trim().toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/\\/g, "/").replace(/\s+/g, "-").replace(/[^a-z0-9._/-]/g, "").replace(/\/+/g, "/").replace(/^[/.]+/, "").replace(/(^|\/)\.+(?=\/|$)/g, "");
const inhalt = p => { const v = P.files[p]; return typeof v === "string" && v.startsWith("foto:") ? PIXEL.FOTOS[v.slice(5)] : v; };
const aufloesen = (von, ziel) => { if (/^[a-z][\w+.-]*:|^\/\//i.test(ziel)) return null; let z = ziel.split(/[?#]/)[0]; try { z = decodeURIComponent(z); } catch (e) {} if (!z) return von; const t = z[0] === "/" ? [] : von.split("/").slice(0, -1); z.split("/").forEach(s => { if (s === "..") t.pop(); else if (s && s !== ".") t.push(s); }); return t.join("/"); };

// ---------- Läuft in der Vorschau ----------
const drinnen = O => {
  const melde = m => parent.postMessage(Object.assign({ werk: O.id }, m), "*");
  const form = (v, t = 0) => { try { if (typeof v === "string") return t ? JSON.stringify(v) : v; if (v instanceof Error) return v.name + ": " + v.message; if (typeof v === "function") return "ƒ " + (v.name || "") + "()"; if (v instanceof Element) return "<" + v.tagName.toLowerCase() + (v.id ? ' id="' + v.id + '"' : "") + (v.className ? ' class="' + v.className + '"' : "") + ">"; if (Array.isArray(v) || v instanceof NodeList || v instanceof HTMLCollection) return t > 2 ? "[…]" : "[" + [...v].slice(0, 60).map(x => form(x, t + 1)).join(", ") + "]"; if (v && typeof v === "object") return t > 2 ? "{…}" : "{" + Object.keys(v).slice(0, 40).map(k => k + ": " + form(v[k], t + 1)).join(", ") + "}"; return String(v); } catch (e) { return "?"; } };
  let anzahl = 0; const sag = (art, a, zeile) => { if (++anzahl === 400) melde({ art: "warn", text: "Zu viele Ausgaben. Den Rest zeige ich nicht." }); if (anzahl < 400) melde({ art, text: a.map(x => form(x)).join(" "), zeile }); };
  ["log", "info", "warn", "error", "debug"].forEach(k => { const o = console[k]; console[k] = (...a) => { o.apply(console, a); sag(k === "error" || k === "warn" ? k : "log", a); }; });
  console.table = v => sag("log", [v]); console.clear = () => melde({ leeren: 1 });
  addEventListener("error", e => { if (e.message) sag("error", [e.message], e.lineno); });
  addEventListener("unhandledrejection", e => sag("error", [e.reason]));
  // Bilder, Videos, Links zu Projektdateien
  const teile = (von, ziel) => { if (/^[a-z][\w+.-]*:|^\/\//i.test(ziel)) return null; let z = ziel.split(/[?#]/)[0]; try { z = decodeURIComponent(z); } catch (e) {} if (!z) return von; const t = z[0] === "/" ? [] : von.split("/").slice(0, -1); z.split("/").forEach(s => { if (s === "..") t.pop(); else if (s && s !== ".") t.push(s); }); return t.join("/"); };
  const roh = new WeakMap(), fehlt = new Set();
  for (const K of [HTMLImageElement, HTMLMediaElement, HTMLSourceElement]) {
    const d = Object.getOwnPropertyDescriptor(K.prototype, "src");
    Object.defineProperty(K.prototype, "src", { configurable: true, get() { return roh.get(this) ?? d.get.call(this); }, set(v) {
      v = String(v); roh.set(this, v); const p = teile(O.datei, v); if (p === null) return d.set.call(this, v);
      if (O.medien[p]) d.set.call(this, O.medien[p]); else { d.set.call(this, "data:,"); if (!fehlt.has(v)) { fehlt.add(v); melde({ art: "error", text: "Datei nicht gefunden: " + v }); } }
    } });
  }
  const medium = e => { const v = e.getAttribute("src"); if (v != null && !/^(data|blob):/.test(v)) e.src = v; };
  const SEL = "img,video,audio,source";
  new MutationObserver(l => l.forEach(m => { if (m.type === "attributes") { if (m.target.matches(SEL)) medium(m.target); } else m.addedNodes.forEach(n => { if (n.nodeType !== 1) return; if (n.matches(SEL)) medium(n); n.querySelectorAll(SEL).forEach(medium); }); })).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
  const holen = window.fetch; window.fetch = (u, o) => { const p = typeof u === "string" ? teile(O.datei, u) : null; if (p === null) return holen(u, o); return O.texte[p] != null ? Promise.resolve(new Response(O.texte[p])) : Promise.resolve(new Response("", { status: 404 })); };
  // Merkzettel des Browsers nachbauen
  const kiste = (start, art) => { const m = new Map(Object.entries(start)), s = () => art && melde({ speicher: Object.fromEntries(m) }); return new Proxy({ getItem: k => m.has(String(k)) ? m.get(String(k)) : null, setItem: (k, v) => { m.set(String(k), String(v)); s(); }, removeItem: k => { m.delete(String(k)); s(); }, clear: () => { m.clear(); s(); }, key: i => [...m.keys()][i] ?? null }, { get: (t, k) => k === "length" ? m.size : k in t ? t[k] : m.has(k) ? m.get(k) : undefined, set: (t, k, v) => { t.setItem(k, v); return true; } }); };
  Object.defineProperty(window, "localStorage", { configurable: true, value: kiste(O.speicher, 1) }); Object.defineProperty(window, "sessionStorage", { configurable: true, value: kiste({}, 0) });
  window.alert = t => { const zeig = () => { const b = document.createElement("div"); b.style.cssText = "position:fixed;inset:0;background:#0006;display:grid;place-items:center;z-index:2147483647;font:16px system-ui;color:#222;text-align:left"; const k = document.createElement("div"); k.style.cssText = "background:#fff;border-radius:18px;padding:22px;min-width:220px;max-width:80%;box-shadow:0 20px 60px #0005"; const p = document.createElement("p"); p.textContent = String(t); p.style.cssText = "margin:0 0 16px;white-space:pre-wrap"; const o = document.createElement("button"); o.textContent = "OK"; o.style.cssText = "padding:9px 24px;border:0;border-radius:99px;background:#0064e0;color:#fff;font:600 15px system-ui"; o.onclick = e => { e.stopPropagation(); b.remove(); }; k.append(p, o); b.append(k); document.body.append(b); o.focus(); }; document.body ? zeig() : addEventListener("DOMContentLoaded", zeig); };
  window.prompt = (t, v) => { sag("warn", ["prompt() und confirm() gehen hier nicht, am PC schon. Nimm hier ein Eingabefeld."]); return v ?? null; }; window.confirm = t => { window.prompt(t); return true; };
  window.__geh = z => { melde({ geh: String(z) }); return z; }; history.back = () => melde({ blaettern: -1 }); history.forward = () => melde({ blaettern: 1 });
  let runden = 0; window.__schleife = () => { if (++runden > 300000) throw new Error("Endlosschleife"); return true; }; setInterval(() => runden = 0, 250);
  const anker = h => { const n = h && document.getElementById(h); if (n) n.scrollIntoView(); return !!n; };
  addEventListener("click", e => { if (e.defaultPrevented || inspekt) return; const a = e.target.closest && e.target.closest("a[href]"); if (!a) return; const h = a.getAttribute("href"); if (/^javascript:/i.test(h)) return; e.preventDefault(); if (h[0] === "#") { if (h.length > 1 && !anker(h.slice(1))) melde({ art: "warn", text: "Keine id „" + h.slice(1) + "“ auf dieser Seite" }); else if (h === "#") scrollTo(0, 0); } else melde({ geh: h }); });
  addEventListener("submit", e => { if (e.defaultPrevented) return; e.preventDefault(); const z = e.target.getAttribute("action"); melde({ art: "log", text: "Formular abgeschickt: " + [...new FormData(e.target)].map(([k, v]) => k + " = " + v).join(", ") }); if (z) melde({ geh: z }); });
  // Untersuchen
  let inspekt = false; const rahmen = document.createElement("div"); rahmen.style.cssText = "position:fixed;pointer-events:none;border:2px solid #0064e0;background:#0064e033;z-index:2147483646;border-radius:4px";
  const zeigR = n => { const r = n.getBoundingClientRect(); Object.assign(rahmen.style, { left: r.left - 2 + "px", top: r.top - 2 + "px", width: r.width + "px", height: r.height + "px" }); if (!rahmen.isConnected) document.documentElement.append(rahmen); };
  addEventListener("pointermove", e => inspekt && e.target instanceof Element && zeigR(e.target), true);
  addEventListener("click", e => { if (!inspekt) return; e.preventDefault(); e.stopImmediatePropagation(); const n = e.target, s = getComputedStyle(n), r = n.getBoundingClientRect(), tag = n.tagName.toLowerCase(); zeigR(n); const v = k => s.getPropertyValue(k);
    melde({ element: { tag, id: n.id, klasse: n.getAttribute("class") || "", nr: [...document.getElementsByTagName(tag)].indexOf(n), werte: { "Größe": Math.round(r.width) + " × " + Math.round(r.height) + " px", color: v("color"), "background-color": v("background-color"), "font-family": v("font-family"), "font-size": v("font-size"), padding: v("padding"), margin: v("margin"), border: v("border"), display: v("display") } } }); }, true);
  addEventListener("message", e => { if (e.source !== parent || !e.data) return; if (e.data.inspekt != null) { inspekt = e.data.inspekt; if (!inspekt) rahmen.remove(); }
    if (typeof e.data.rechne === "string") { try { let w; try { w = (0, eval)("(" + e.data.rechne.replace(/;\s*$/, "") + ")"); } catch (x) { if (!(x instanceof SyntaxError)) throw x; w = (0, eval)(e.data.rechne); } melde({ art: "aus", text: form(w, 1) }); } catch (x) { sag("error", [x]); } } });
  addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key === "s") { e.preventDefault(); melde({ sichern: 1 }); } });
  addEventListener("load", () => { melde({ fertig: 1, titel: document.title }); anker(O.anker); });
};

// ---------- Seite zusammenbauen ----------
const json = o => JSON.stringify(o).replace(/</g, "\\u003c").replace(/\u2028|\u2029/g, " ");
const umleiten = s => s.replace(/(?<![\w.$])(?:window\.|document\.|self\.)?location(?:\.href)?\s*=(?!=)\s*("[^"\n]*"|'[^'\n]*'|`[^`\n]*`)/g, "__geh($1)").replace(/(?<![\w.$])(?:window\.)?location\.(?:assign|replace)\(/g, "__geh(");
const zusammen = pfad => {
  const texte = {}, medien = {}, alle = Object.keys(P.files), quelle = P.files[pfad] || "";
  alle.forEach(p => { if (istText(p)) texte[p] = inhalt(p); });
  const alltext = alle.filter(p => /\.(html|css|js)$/.test(p)).map(p => P.files[p]).join("\n");
  alle.forEach(p => { if (!istText(p) || /\.svg$/i.test(p)) if (alltext.includes(p.split("/").pop()) || P.files[p].length < 20000) { const v = inhalt(p); medien[p] = /\.svg$/i.test(p) && !/^data:/.test(v) ? "data:image/svg+xml," + encodeURIComponent(v) : v; } });
  const extra = [], urls = (css, von) => css.replace(/url\(\s*["']?([^"')]+)["']?\s*\)/g, (t, u) => { const p = aufloesen(von, u); return p && medien[p] ? `url("${medien[p]}")` : t; });
  const css = (p, tief = 0) => tief > 4 ? "" : urls(texte[p], p).replace(/@import\s+(?:url\()?["']([^"']+)["']\)?\s*;/g, (t, u) => { const z = aufloesen(p, u); return z && texte[z] != null ? css(z, tief + 1) : t; });
  let nr = 0; const js = [];
  let h = umleiten(quelle)
    .replace(/<style([^>]*)>([\s\S]*?)<\/style>/gi, (_, a, c) => `<style${a}>${urls(c, pfad)}</style>`)
    .replace(/(\sstyle\s*=\s*)("[^"]*"|'[^']*')/gi, (t, a, w) => /url\(/.test(w) ? a + '"' + urls(w.slice(1, -1), pfad).replace(/"/g, "'") + '"' : t)
    .replace(/(<script(?![^>]*\ssrc\s*=)[^>]*>)([\s\S]*?)(<\/script>)/gi, (_, a, c, z) => a + PIXEL.schutz(c) + z)
    .replace(/<link\b[^>]*>/gi, t => { const u = (t.match(/href\s*=\s*["']?([^"'\s>]+)/i) || [])[1], p = u && aufloesen(pfad, u); if (!p) return t; if (/rel\s*=\s*["']?(icon|manifest|shortcut)/i.test(t)) return ""; if (!/rel\s*=\s*["']?stylesheet/i.test(t)) { extra.push(["warn", `In der link-Zeile zu ${u} fehlt rel="stylesheet"`]); return ""; } if (texte[p] == null) { extra.push(["error", "Datei nicht gefunden: " + u]); return ""; } return `<style>${css(p).replace(/<\/style/gi, "").replace(/\n/g, " ")}</style>` + "\n".repeat((t.match(/\n/g) || []).length); })
    .replace(/<script\b([^>]*?)\ssrc\s*=\s*["']?([^"'\s>]+)["']?([^>]*)>\s*<\/script>/gi, (t, a, u, b) => { const p = aufloesen(pfad, u); if (!p) return t; if (texte[p] == null) { extra.push(["error", "Datei nicht gefunden: " + u]); return ""; } const k = "wsjs" + nr++; js.push([k, p]); const spaeter = /\bdefer\b|\btype\s*=\s*["']?module/i.test(a + b); const c = PIXEL.schutz(umleiten(texte[p])).replace(/<\/script/gi, "<\\/script"); return `<script data-k="${k}"${/type\s*=\s*["']?module/i.test(a + b) ? ' type="module"' : ""}>${spaeter && !/module/.test(a + b) ? `addEventListener("DOMContentLoaded",()=>{(0,eval)(${json(c)})})` : c}<\/script>`; });
  const kopf = "<!DOCTYPE html><script>" + `(${drinnen})(${json({ id: kanal, datei: pfad, medien, texte, speicher: P.speicher || {}, anker: sprung })})`.replace(/<(?=\/script|!--|script)/gi, "\\x3c") + "<\/script>";
  const ganz = kopf + h, zeile = i => ganz.slice(0, i).split("\n").length;
  linien = { kopf: kopf.split("\n").length - 1, html: pfad, bloecke: js.map(([k, p]) => { const a = zeile(ganz.indexOf(`data-k="${k}"`)); return { p, a, n: texte[p].split("\n").length }; }) };
  return { ganz, extra };
};
const wo = z => { if (!z || !linien) return null; let weg = linien.kopf; for (const b of linien.bloecke) { if (z >= b.a && z < b.a + b.n && b.n > 0 && !(b.n === 1 && !P.files[b.p])) return [b.p, z - b.a + 1]; if (z >= b.a + b.n) weg += b.n - 1; } return z > weg ? [linien.html, z - weg] : null; };

// ---------- Vorschau ----------
const BREITEN = { frei: null, handy: 390, tablet: 820, pc: 1280 }; let breite = "frei";
const passt = () => { const b = $(".ibuehne", root), w = BREITEN[breite]; if (!frame) return; if (!w) { frame.style.cssText = ""; return; } const s = Math.min(1, b.clientWidth / w); frame.style.cssText = `width:${w}px;height:${b.clientHeight / s}px;transform:scale(${s})`; };
const zeige = (pfad = seiteOffen, merken = true) => {
  if (!root) return; if (P.files[pfad] == null) pfad = P.files["index.html"] != null ? "index.html" : Object.keys(P.files).find(p => /\.html$/.test(p)); if (!pfad) return;
  if (merken && (pfad !== verlauf[vIdx])) { verlauf = verlauf.slice(0, vIdx + 1).concat(pfad); vIdx = verlauf.length - 1; }
  seiteOffen = pfad; meldungen = []; kanal = "w" + id(); const neu = document.createElement("iframe"); neu.title = "Vorschau deiner Webseite"; neu.setAttribute("sandbox", "allow-scripts allow-popups allow-popups-to-escape-sandbox"); neu.allow = "fullscreen; autoplay";
  const z = zusammen(pfad); sprung = ""; neu.srcdoc = z.ganz; frame ? frame.replaceWith(neu) : $(".ibuehne", root).append(neu); frame = neu; passt();
  $(".iadr output", root).textContent = pfad; $(".izur", root).disabled = vIdx < 1; $(".ivor", root).disabled = vIdx >= verlauf.length - 1;
  z.extra.forEach(([art, text]) => meldungen.push({ art, text })); werkMalen();
};
const geh = z => { if (/^(https?:)?\/\//i.test(z)) { meldungen.push({ art: "log", text: "Link ins Internet: " + z, link: z }); toast("Der Link führt ins Internet. Du findest ihn in der Konsole."); return werkMalen(); } if (/^(mailto|tel):/i.test(z)) return toast("Am echten Gerät öffnet sich hier Mail oder Telefon."); const p = aufloesen(seiteOffen, z); if (P.files[p] == null) { meldungen.push({ art: "error", text: `Seite nicht gefunden: ${z}` }); toast(`Die Datei „${z}“ gibt es nicht.`); return werkMalen(); } if (!/\.html$/.test(p)) return oeffne(p); sprung = (z.split("#")[1] || ""); zeige(p); };
addEventListener("message", e => {
  const m = e.data; if (!m || !frame || m.werk !== kanal || e.source !== frame.contentWindow) return;
  if (m.art) { if (m.art === "error" && /^Script error/.test(m.text)) return; meldungen.push({ art: m.art, text: m.text, ort: wo(m.zeile) }); if (m.art === "error" && werkTab === "konsole") $(".iwerk", root).classList.contains("auf") || punkt(); werkMalen(); }
  if (m.leeren) { meldungen = []; werkMalen(); }
  if (m.geh != null) geh(m.geh); if (m.blaettern) blaettern(m.blaettern); if (m.sichern) speichern();
  if (m.speicher) { P.speicher = m.speicher; bald(); }
  if (m.fertig) { $(".ititel", root).textContent = m.titel || seiteOffen; if (inspekt) frame.contentWindow.postMessage({ inspekt: true }, "*"); }
  if (m.element) { werkTab = "element"; $(".iwerk", root).classList.add("auf"); werkMalen(m.element); passt(); }
});
const blaettern = d => { const n = vIdx + d; if (n < 0 || n >= verlauf.length) return; vIdx = n; zeige(verlauf[n], false); };
const punkt = () => toast("Es gibt einen Fehler. Schau in die Konsole.");

// ---------- Probleme finden ----------
const zeileVon = (t, s, ab = 0) => { const i = t.indexOf(s, ab); return i < 0 ? 1 : t.slice(0, i).split("\n").length; };
const probleme = () => {
  const r = [], alle = Object.keys(P.files), alljs = alle.filter(p => /\.(js|html)$/.test(p)).map(p => P.files[p]).join("\n");
  alle.filter(p => /\.(html|css)$/.test(p)).forEach(p => {
    const t = P.files[p], l = t.trim() && PIXEL.lint(t, p); if (l) { const m = l.match(/^Zeile (\d+): ([\s\S]*)/); r.push(["error", m ? m[2] : l, p, m ? +m[1] : 1]); }
    if (!/\.html$/.test(p) || !t.trim()) return;
    const d = new DOMParser().parseFromString(t, "text/html");
    if (!/^\s*<!doctype html>/i.test(t)) r.push(["warn", "Oben fehlt <!DOCTYPE html>", p, 1]);
    if (!d.title.trim()) r.push(["warn", "Die Seite hat keinen Titel (title im head)", p, 1]);
    if (d.querySelectorAll("h1").length > 1) r.push(["warn", "Es gibt mehr als eine h1", p, zeileVon(t, "<h1", t.indexOf("<h1") + 3)]);
    d.querySelectorAll("img").forEach(e => { if (!(e.getAttribute("alt") || "").trim()) r.push(["warn", "Ein Bild hat keinen alt-Text", p, zeileVon(t, e.getAttribute("src") || "<img")]); });
    [["img", "src"], ["a", "href"], ["link", "href"], ["script", "src"], ["video", "src"], ["audio", "src"], ["source", "src"]].forEach(([g, a]) => d.querySelectorAll(`${g}[${a}]`).forEach(e => { const u = e.getAttribute(a); if (!u) return r.push(["warn", `Bei ${g} ist ${a} leer`, p, zeileVon(t, `<${g}`)]); const z = aufloesen(p, u); if (z && P.files[z] == null) { const nah = alle.find(x => x.toLowerCase() === z.toLowerCase() || x.split("/").pop() === z.split("/").pop()); r.push(["error", `${u} gibt es nicht.${nah ? ` Meinst du ${nah}?` : ""}`, p, zeileVon(t, u)]); } }));
    const ids = {}; d.querySelectorAll("[id]").forEach(e => { if (ids[e.id]) r.push(["warn", `Die id „${e.id}“ gibt es doppelt`, p, zeileVon(t, `"${e.id}"`, t.indexOf(`"${e.id}"`) + 1)]); ids[e.id] = 1; });
    d.querySelectorAll("[onclick]").forEach(e => { const n = (e.getAttribute("onclick").match(/^\s*([\wäöüß$]+)\s*\(/) || [])[1]; if (n && !["alert", "confirm", "prompt"].includes(n) && !new RegExp(`function\\s+${n.replace(/\$/g, "\\$")}\\b|\\b${n.replace(/\$/g, "\\$")}\\s*=`).test(alljs)) r.push(["error", `Die Funktion ${n}() gibt es nicht`, p, zeileVon(t, n + "(")]); });
  });
  return r;
};

// ---------- Konsole, Probleme, Untersuchen ----------
let letztes = null;
const werkMalen = el => {
  if (!root) return; if (el) letztes = el; const box = $(".iwinh", root), pr = probleme(), fe = meldungen.filter(m => m.art === "error").length;
  $$(".iwtabs [data-t]", root).forEach(b => { b.setAttribute("aria-pressed", b.dataset.t === werkTab); const n = b.dataset.t === "konsole" ? fe : b.dataset.t === "probleme" ? pr.length : 0; b.textContent = { konsole: "Konsole", probleme: "Probleme", element: "Element" }[b.dataset.t] + (n ? ` (${n})` : ""); });
  $(".iein", root).classList.toggle("an", werkTab === "konsole");
  const ort = o => o ? `<button type="button" data-ort="${esc(o[0])}" data-z="${o[1]}">${esc(o[0])}:${o[1]}</button>` : "";
  if (werkTab === "konsole") { box.innerHTML = meldungen.map(m => `<div class="iz ${m.art}"><span>${m.art === "ein" ? "› " : m.art === "aus" ? "‹ " : ""}${esc(m.text)}${m.art === "error" ? `<small>${esc(/^Datei nicht|^Seite nicht/.test(m.text) ? "Ist der Name genau richtig geschrieben? Liegt die Datei im richtigen Ordner?" : PIXEL.deutsch(m.text))}</small>` : ""}</span>${m.link && /^(https?:)?\/\//i.test(m.link) ? `<a href="${esc(m.link)}" target="_blank" rel="noopener">Öffnen</a>` : ort(m.ort)}</div>`).join("") || `<div class="insp">Hier erscheinen Fehler und alles, was du mit <code>console.log()</code> ausgibst.</div>`; box.scrollTop = box.scrollHeight; }
  else if (werkTab === "probleme") box.innerHTML = pr.map(p => `<div class="iz ${p[0]}"><span>${esc(p[1])}</span>${ort([p[2], p[3]])}</div>`).join("") || `<div class="insp">Alles sauber, keine Probleme gefunden.</div>`;
  else box.innerHTML = letztes ? `<div class="insp"><code>&lt;${esc(letztes.tag)}${letztes.id ? ` id="${esc(letztes.id)}"` : ""}${letztes.klasse ? ` class="${esc(letztes.klasse)}"` : ""}&gt;</code> <button type="button" class="ibtn" style="display:inline-block;color:var(--akz)" data-code="1">Im Code zeigen</button><dl>${Object.entries(letztes.werte).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl></div>` : `<div class="insp">Schalte oben „Untersuchen“ ein (der Pfeil) und tippe dann auf etwas in deiner Webseite.</div>`;
};
const imCode = () => { const q = P.files[seiteOffen].replace(/<!--[\s\S]*?-->|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, m => m.replace(/[^\n]/g, " ")), re = new RegExp(`<${letztes.tag}\\b`, "gi"); let m, i = 0; while (m = re.exec(q)) if (i++ === letztes.nr) return oeffne(seiteOffen, q.slice(0, m.index).split("\n").length); toast("Das Element hat JavaScript erzeugt. Es steht nicht direkt im HTML."); };

// ---------- Editor ----------
const MODUS = { html: "htmlmixed", css: "css", js: "javascript", json: "application/json", svg: "xml" };
const doc = p => docs[p] || (docs[p] = CodeMirror.Doc(P.files[p], MODUS[endung(p)] || "text/plain"));
const pane = n => { $(".iraum", root).dataset.p = n; $$(".iwahl button", root).forEach(b => b.setAttribute("aria-pressed", b.dataset.p === n)); if (n === "code") cm.refresh(); if (n === "sicht") passt(); };
const oeffne = (p, zeile, wechsel = true) => {
  if (P.files[p] == null) return; datei = p; if (!offen.includes(p)) offen.push(p); const b = $(".ibild", root), text = istText(p) && !/^data:|^foto:/.test(P.files[p]);
  b.hidden = text;
  if (text) { cm.swapDoc(doc(p)); if (zeile) { const z = Math.min(zeile, cm.lineCount()) - 1; cm.setCursor(z, 0); cm.scrollIntoView({ line: z, ch: 0 }, 120); const l = cm.addLineClass(z, "background", "fzeile"); setTimeout(() => cm.removeLineClass(l, "background", "fzeile"), 2200); } }
  else { const v = esc(inhalt(p)), k = Math.round(inhalt(p).length * .75 / 1024); b.innerHTML = `<div>${istBild(p) ? `<img src="${v}" alt="">` : istVideo(p) ? `<video src="${v}" controls playsinline></video>` : istTon(p) ? `<audio src="${v}" controls></audio>` : "<p>Diese Datei kann ich nicht anzeigen.</p>"}<p style="margin-top:14px">${esc(p)}, etwa ${k} KB</p>${istBild(p) ? `<button type="button" class="btn" data-ein="1">In die Seite einfügen</button>` : ""}</div>`; }
  baum(); tabs(); fuss(); if (wechsel) pane("code"); if (text) { cm.refresh(); if (zeile || !matchMedia("(pointer:coarse)").matches) cm.focus(); }
};
const tabs = () => { $(".itabs", root).innerHTML = offen.map(p => `<div class="${p === datei ? "an" : ""}"><button type="button" data-auf="${esc(p)}">${esc(p.split("/").pop())}</button><button type="button" data-zu="${esc(p)}" aria-label="${esc(p)} schließen">×</button></div>`).join(""); const a = $(".itabs .an", root); a && a.scrollIntoView({ block: "nearest", inline: "nearest" }); };
const fuss = () => { const c = cm.getCursor(); $(".ifuss", root).textContent = `Zeile ${c.line + 1}, Spalte ${c.ch + 1}   ·   ${ungesichert && !OPT.live ? "Nicht gespeichert (Strg + S)" : "Gespeichert"}`; };
const baum = () => {
  const g = {}; Object.keys(P.files).sort((a, b) => (a !== "index.html") - (b !== "index.html") || a.localeCompare(b)).forEach(p => { const i = p.lastIndexOf("/"), o = i < 0 ? "" : p.slice(0, i); (g[o] = g[o] || []).push(p); });
  $(".baum", root).innerHTML = Object.keys(g).sort().map(o => (o ? `<div class="ord">${esc(o)}</div>` : "") + g[o].map(p => `<div class="dz ${p === datei ? "an" : ""}"><button type="button" data-auf="${esc(p)}"><i class="${istBild(p) ? "bild" : endung(p)}"></i>${esc(p.slice(o ? o.length + 1 : 0))}</button><button type="button" class="ibtn" data-menue="${esc(p)}" aria-label="Mehr zu ${esc(p)}">${IC.mehr}</button></div>`).join("")).join("");
};
let vUhr; const geaendert = () => { if (!istText(datei) || cm.getDoc() !== docs[datei]) return; P.files[datei] = cm.getValue(); ungesichert = true; bald(); fuss(); clearTimeout(vUhr); if (OPT.live) vUhr = setTimeout(() => zeige(), 600); };
const version = grund => { const texte = {}; Object.keys(P.files).forEach(p => { if (istText(p)) texte[p] = P.files[p]; }); const l = P.versionen[0]; if (l && JSON.stringify(l.texte) === JSON.stringify(texte)) return; P.versionen.unshift({ zeit: Date.now(), grund, texte }); P.versionen.length = Math.min(P.versionen.length, 25); };
const speichern = () => { version("Gespeichert"); ungesichert = false; sichern(); zeige(); fuss(); toast("Gespeichert"); };

// Autovervollständigung: Dateinamen, ids, Klassen, dann die Sprache selbst
const vorschlag = c => {
  const k = c.getCursor(), z = c.getLine(k.line).slice(0, k.ch); let m; const liste = (w, l) => ({ list: l.filter(x => x.toLowerCase().includes(w.toLowerCase()) && x !== w), from: CodeMirror.Pos(k.line, k.ch - w.length), to: k });
  const alle = Object.keys(P.files), html = alle.filter(p => /\.html$/.test(p)).map(p => P.files[p]).join("\n"), css = alle.filter(p => /\.(css|html)$/.test(p)).map(p => P.files[p]).join("\n"), sammle = (t, re) => [...new Set([...t.matchAll(re)].flatMap(x => x[1].split(/\s+/)).filter(Boolean))];
  const rel = p => { const t = datei.split("/").slice(0, -1), n = p.split("/"); while (t.length && n.length > 1 && t[0] === n[0]) { t.shift(); n.shift(); } return "../".repeat(t.length) + n.join("/"); };
  if (m = z.match(/(src|href)\s*=\s*["']([^"']*)$/)) { const tag = (z.match(/<(\w+)[^<]*$/) || [])[1]; return liste(m[2], alle.filter(p => tag === "img" ? istBild(p) : tag === "a" ? /\.html$/.test(p) : tag === "link" ? /\.css$/.test(p) : tag === "script" ? /\.js$/.test(p) : true).map(rel)); }
  if (m = z.match(/getElementById\(\s*["']([^"']*)$/)) return liste(m[1], sammle(html, /\sid\s*=\s*["']([^"']+)/g));
  if (m = z.match(/class\s*=\s*["'](?:[^"']*\s)?([^"'\s]*)$/)) return liste(m[1], sammle(css, /\.([a-zA-Z][\w-]*)\s*[{,:]/g));
  if (m = z.match(/onclick\s*=\s*["'](\w*)$/)) return liste(m[1], sammle(alle.filter(p => /\.(js|html)$/.test(p)).map(p => P.files[p]).join("\n"), /function\s+(\w+)\s*\(/g).map(x => x + "()"));
  const t = c.getModeAt(k).name, H = CodeMirror.hint;
  if (t === "css") { if (m = z.match(/(^|\s)\.([\w-]*)$/)) return liste(m[2], sammle(html, /class\s*=\s*["']([^"']+)/g)); return H.css(c); }
  if (t === "javascript") { if (m = z.match(/(^|[\s(;{])([a-zA-Z]{2,})$/)) { const w = ["function", "let", "const", "if", "else", "for", "while", "return", "document.getElementById(\"\")", "console.log()", "alert(\"\")", "Number()", ...sammle(c.getValue(), /(?:function|let|const|var)\s+(\w+)/g)]; const r = liste(m[2], w); r.list = r.list.filter(x => x.toLowerCase().startsWith(m[2].toLowerCase())); return r.list.length ? r : null; } if (m = z.match(/\.(\w*)$/)) return liste(m[1], ["textContent", "innerHTML", "value", "style", "src", "backgroundColor", "color", "display", "length", "classList", "addEventListener"]); return null; }
  return H.html(c);
};
const TAGS = "a b i p h1 h2 h3 h4 ul ol li table tr td th nav div span header main footer section article button form label title body head html script style strong em video audio select option textarea".split(" ");
const kuerzel = c => {
  if (c.somethingSelected()) return c.execCommand("indentMore"); const k = c.getCursor(), z = c.getLine(k.line).slice(0, k.ch), m = z.match(/(!|[a-z][a-z0-9]*(?:[.#][\w-]+)?(?:>[a-z][a-z0-9]*)?(?:\*\d{1,2})?)$/);
  if (m && /\.html$/.test(datei) && c.getModeAt(k).name === "xml" && !/<[^>]*$/.test(z)) {
    const ein = z.match(/^\s*/)[0], von = CodeMirror.Pos(k.line, k.ch - m[1].length); let t = null;
    if (m[1] === "!") t = seite("Titel", "  ");
    else { const [, a, art, name, kind, n] = m[1].match(/^([a-z0-9]+)(?:([.#])([\w-]+))?(?:>([a-z0-9]+))?(?:\*(\d+))?$/) || []; const bau = (x, attr, inn) => x === "img" ? `<img src="" alt="">` : x === "br" ? "<br>" : x === "input" ? `<input id="">` : x === "a" ? `<a href=""${attr}>${inn}</a>` : x === "button" ? `<button onclick=""${attr}>${inn}</button>` : TAGS.includes(x) ? `<${x}${attr}>${inn}</${x}>` : null, attr = art ? ` ${art === "." ? "class" : "id"}="${name}"` : "", mal = Math.min(+n || 1, 50);
      if (a) { if (kind) { const i = bau(kind, "", ""); if (i && bau(a, "", "")) t = bau(a, attr, "\n" + Array(mal).fill(ein + "  " + i).join("\n") + "\n" + ein); } else { const e = bau(a, attr, ""); if (e) t = Array(mal).fill(e).join("\n" + ein); } } }
    if (t !== null) { c.replaceRange(t, von, k); const i = t.search(/""|><\//), p = c.indexFromPos(von) + (i < 0 ? t.length : i + 1); c.setCursor(c.posFromIndex(p)); return; }
  }
  c.replaceSelection("  ", "end");
};
const aufraeumen = () => { const o = { indent_size: 2, preserve_newlines: true, max_preserve_newlines: 2, wrap_line_length: 0, end_with_newline: false, extra_liners: [], indent_inner_html: false }, e = endung(datei), f = { html: window.html_beautify, css: window.css_beautify, js: window.js_beautify, json: window.js_beautify }[e]; if (!f) return toast("Aufräumen geht bei HTML, CSS und JavaScript."); const k = cm.getCursor(); cm.operation(() => { cm.setValue(f(cm.getValue(), o)); cm.setCursor(k); }); toast("Code ordentlich eingerückt"); };
const einfuegen = t => { if (!istText(datei) || !$(".ibild", root).hidden) oeffne(seiteOffen); const e = cm.getLine(cm.getCursor().line).match(/^\s*/)[0]; cm.replaceSelection(t.replace(/\n/g, "\n" + e), "end"); pane("code"); cm.focus(); };

// ---------- Dateien ----------
const pruefName = (n, alt) => { if (!n) return null; let p = putz(n); if (!p) { toast("Dieser Name geht nicht."); return null; } if (!/\.\w+$/.test(p)) p += alt ? "." + endung(alt) : ".html"; if (P.files[p] != null && p !== alt) { toast("Diese Datei gibt es schon."); return null; } if (p !== n) toast("Ich habe daraus gemacht: " + p); return p; };
const neueDatei = async () => { const n = pruefName(await frage("Neue Datei", "", "Anlegen", "Zum Beispiel <code>galerie.html</code>. Mit Ordner: <code>seiten/galerie.html</code>")); if (!n) return; P.files[n] = ""; bald(); oeffne(n); if (/\.html$/.test(n)) toast("Tipp: Tippe ! und drücke Tab für das Grundgerüst"); };
const umbenennen = async (p, kopie) => {
  const n = pruefName(await frage(kopie ? "Name der Kopie" : "Umbenennen oder verschieben", kopie ? p.replace(/(\.\w+)$/, "-kopie$1") : p, kopie ? "Kopieren" : "Umbenennen"), kopie ? "" : p); if (!n || n === p) return;
  if (docs[p]) P.files[p] = docs[p].getValue(); P.files[n] = P.files[p]; if (!kopie) { delete P.files[p]; delete docs[p]; offen = offen.map(x => x === p ? n : x); if (seiteOffen === p) seiteOffen = n; verlauf = verlauf.map(x => x === p ? n : x); }
  bald(); oeffne(n); zeige(); if (!kopie && Object.keys(P.files).some(x => istText(x) && P.files[x].includes(p))) toast("Denk daran, die Links zu dieser Datei zu ändern. Sie stehen unter Probleme.");
};
const loeschen = async p => { if (Object.keys(P.files).length < 2) return toast("Eine Datei muss bleiben."); if (!await sicher("Datei löschen?", p + " wird aus dem Projekt gelöscht.", "Löschen")) return; version("Vor dem Löschen"); delete P.files[p]; delete docs[p]; offen = offen.filter(x => x !== p); bald(); if (datei === p) oeffne(offen[0] || Object.keys(P.files)[0]); else { baum(); tabs(); } zeige(); };
const dateiMenue = async p => { const w = await wahl(p, [["um", "Umbenennen oder verschieben"], ["ko", "Kopie anlegen"], ...(istBild(p) ? [["ein", "Bild in die Seite einfügen"]] : []), ["la", "Herunterladen"], ["lo", "Löschen"]]); if (w === "um") umbenennen(p); if (w === "ko") umbenennen(p, true); if (w === "ein") bildEin(p); if (w === "lo") loeschen(p); if (w === "la") laden(await alsBlob(p), p.split("/").pop()); };
const bildEin = p => { if (!/\.html$/.test(datei)) oeffne(seiteOffen); const tiefe = datei.split("/").length - 1; einfuegen(`<img src="${"../".repeat(tiefe)}${p}" alt="" width="300">`); toast("Schreib noch bei alt, was zu sehen ist."); };
const alsBlob = async p => { const v = inhalt(p); if (!/^data:/.test(v)) return new Blob([v], { type: "text/plain" }); const [k, d] = [v.slice(0, v.indexOf(",")), v.slice(v.indexOf(",") + 1)], typ = k.slice(5).split(";")[0]; if (/base64/.test(k)) return new Blob([Uint8Array.from(atob(d), c => c.charCodeAt(0))], { type: typ });
  const svg = decodeURIComponent(d); if (/\.svg$/i.test(p)) return new Blob([svg], { type: typ }); // eingebaute Zeichnung als echtes Foto ausgeben
  const i = new Image(); i.src = v; await i.decode(); const c = document.createElement("canvas"); c.width = 800; c.height = 600; c.getContext("2d").drawImage(i, 0, 0, 800, 600); return new Promise(ok => c.toBlob(ok, "image/jpeg", .9)); };
const lies = (f, art) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; art === "text" ? r.readAsText(f) : r.readAsDataURL(f); });
const bildKlein = async f => { if (f.size < 1.2e6 || !/jpe?g|png|webp/i.test(f.type)) return lies(f); try { const b = await createImageBitmap(f), s = Math.min(1, 1600 / Math.max(b.width, b.height)), c = document.createElement("canvas"); c.width = b.width * s; c.height = b.height * s; c.getContext("2d").drawImage(b, 0, 0, c.width, c.height); return c.toDataURL(f.type, .86); } catch (e) { return lies(f); } };
const TYP = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", gif: "image/gif", webp: "image/webp", mp4: "video/mp4", webm: "video/webm", mp3: "audio/mpeg", wav: "audio/wav", ogg: "audio/ogg", m4a: "audio/mp4", ico: "image/x-icon", pdf: "application/pdf", woff2: "font/woff2" };
const hochladen = async files => {
  let n = 0, letzte = ""; version("Vor dem Hochladen");
  const rein = (p, v) => { P.files[p] = v; delete docs[p]; n++; letzte = p; };
  for (const f of files) {
    if (f.size > 25e6) { toast(f.name + " ist zu groß (über 25 MB)."); continue; }
    if (/\.zip$/i.test(f.name)) { try { const z = await JSZip.loadAsync(f); let l = Object.values(z.files).filter(x => !x.dir && !/__MACOSX|\/\.|^\./.test(x.name)); const o = l[0] && l[0].name.split("/")[0] + "/"; const kuerze = l.length && l.every(x => x.name.startsWith(o)) ? o.length : 0; for (const x of l) { const p = x.name.slice(kuerze).replace(/^[/.]+/, ""); if (p) rein(p, istText(p) ? await x.async("string") : `data:${TYP[endung(p)] || "application/octet-stream"};base64,` + await x.async("base64")); } } catch (e) { toast("Diese ZIP-Datei kann ich nicht lesen."); } continue; }
    const p = putz(f.name); if (!p) continue; if (istText(p)) rein(p, await lies(f, "text")); else rein((istBild(p) ? "bilder/" : istVideo(p) || istTon(p) ? "medien/" : "") + p, istBild(p) ? await bildKlein(f) : await lies(f));
  }
  if (!n) return; bald(); if (docs[datei] == null && P.files[datei] == null) datei = "index.html"; oeffne(letzte); zeige(); toast(n === 1 ? letzte + " ist jetzt im Projekt" : n + " Dateien sind jetzt im Projekt");
};
const dateiWahl = () => { const i = document.createElement("input"); i.type = "file"; i.multiple = true; i.accept = "image/*,video/*,audio/*,.html,.css,.js,.json,.txt,.svg,.zip"; i.onchange = () => hochladen(i.files); i.click(); };
const zip = async () => { const z = new JSZip(), o = z.folder(putz(P.name).replace(/\//g, "-") || "projekt"); for (const p of Object.keys(P.files)) o.file(p, await alsBlob(p)); laden(await z.generateAsync({ type: "blob" }), (putz(P.name).replace(/\//g, "-") || "projekt") + ".zip"); toast("ZIP wird geladen. Am PC: Rechtsklick, Alle extrahieren."); };

// ---------- Projekte ----------
const setzeProjekt = p => { P = p; W.aktiv = p.id; docs = {}; verlauf = []; vIdx = -1; seiteOffen = P.files["index.html"] != null ? "index.html" : Object.keys(P.files).find(x => /\.html$/.test(x)) || ""; offen = []; const erste = seiteOffen || Object.keys(P.files)[0]; ["style.css", "script.js"].forEach(x => P.files[x] != null && offen.push(x)); offen.unshift(erste); offen = [...new Set(offen)]; projekte(); oeffne(erste, 0, false); zeige(); bald(); };
const projekte = () => { $(".iproj", root).innerHTML = W.projekte.map(p => `<option value="${p.id}" ${p === P ? "selected" : ""}>${esc(p.name)}</option>`).join("") + `<option value="+">Neues Projekt …</option>`; };
const neuesProjekt = async () => { const v = await wahl("Neues Projekt", Object.entries(VORLAGEN).map(([k, x]) => [k, x[0], x[1]])); if (!v) return projekte(); const n = await frage("Wie heißt dein Projekt?", v === "cafe" ? "Café Miez" : "Mein Projekt", "Anlegen"); if (!n) return projekte(); const p = { id: id(), name: n, files: VORLAGEN[v][2](), versionen: [], speicher: {} }; W.projekte.push(p); setzeProjekt(p); };
const zeit = t => new Date(t).toLocaleString("de-DE", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const TASTEN = [["Strg + S", "Speichern"], ["Strg + Z", "Rückgängig"], ["Strg + Y", "Wiederholen"], ["Strg + F", "Suchen"], ["Strg + D", "Gleiches Wort dazu auswählen"], ["Strg + #  oder  Strg + /", "Zeile als Kommentar"], ["Strg + Leertaste", "Vorschläge zeigen"], ["Umschalt + Alt + F", "Code aufräumen"], ["Alt + Pfeil", "Zeile verschieben"], ["! und Tab", "Grundgerüst"], ["h1 und Tab", "Tag auf und zu"], ["ul>li*3 und Tab", "Liste mit 3 Punkten"]];
const menue = async () => {
  const w = await wahl(P.name, [["save", "Speichern", "Merkt sich eine Version, zu der du zurück kannst"], ["ver", "Frühere Versionen", P.versionen.length ? P.versionen.length + " gespeichert" : "Noch keine"], ["bau", "Bausteine einfügen", "Menü, Tabelle, Knopf und mehr"], ["zip", "Als ZIP herunterladen", "Zum Weitermachen am echten PC"], ["hoch", "Dateien oder ZIP hochladen"], ["name", "Projekt umbenennen"], ["kopie", "Projekt kopieren"], ["opt", "Einstellungen", "Schriftgröße, Prüfungsmodus"], ["tast", "Tastenkürzel"], ["weg", "Projekt löschen"]]);
  if (w === "save") speichern(); if (w === "zip") zip(); if (w === "hoch") dateiWahl(); if (w === "bau") bausteine(); if (w === "opt") einstellungen();
  if (w === "name") { const n = await frage("Projekt umbenennen", P.name, "Umbenennen"); if (n) { P.name = n; projekte(); bald(); } }
  if (w === "kopie") { const p = structuredClone(P); p.id = id(); p.name += " Kopie"; W.projekte.push(p); setzeProjekt(p); toast("Kopie angelegt"); }
  if (w === "weg" && await sicher("Projekt löschen?", `„${P.name}“ mit allen Dateien und Versionen ist dann weg. Das geht nicht rückgängig.`, "Löschen")) { W.projekte = W.projekte.filter(p => p !== P); if (!W.projekte.length) W.projekte.push({ id: id(), name: "Mein Projekt", files: VORLAGEN.geruest[2](), versionen: [], speicher: {} }); setzeProjekt(W.projekte[0]); }
  if (w === "ver") { const v = await wahl("Frühere Versionen", P.versionen.map((x, i) => [i + "", zeit(x.zeit), `${x.grund}, ${Object.keys(x.texte).length} Dateien`])); const x = v && P.versionen[+v]; if (x) { version("Vor dem Zurückholen"); { Object.keys(P.files).forEach(p => { if (istText(p)) delete P.files[p]; }); Object.assign(P.files, x.texte); setzeProjekt(P); toast("Alte Version ist zurück"); } } }
  if (w === "tast") dialog(`<h2>Tastenkürzel am PC</h2><div class="insp" style="padding:0"><dl>${TASTEN.map(([a, b]) => `<dt><code>${esc(a)}</code></dt><dd>${esc(b)}</dd>`).join("")}</dl></div><button type="button" class="btn leise" data-w="">Schließen</button>`);
};
const bausteine = async () => { const w = await wahl("Baustein einfügen", SPICKER.map((s, i) => [i + "", s[0], s[2] ? "CSS" : /^(for|if|let|document)/.test(s[1]) ? "JavaScript" : "HTML"])); if (w) { if (SPICKER[w][2] && !/\.css$/.test(datei) && P.files["style.css"] != null) oeffne("style.css"); else if (!SPICKER[w][2] && /\.css$/.test(datei)) oeffne(seiteOffen); einfuegen(SPICKER[w][1] + "\n"); } };
const einstellungen = () => dialog(`<h2>Einstellungen</h2><label class="sch">Prüfungsmodus: keine Hilfe, neu laden erst nach Speichern<input type="checkbox" data-o="pruef" ${!OPT.hilfe && !OPT.live ? "checked" : ""}></label><label class="sch">Vorschläge beim Tippen<input type="checkbox" data-o="hilfe" ${OPT.hilfe ? "checked" : ""}></label><label class="sch">Vorschau lädt von selbst<input type="checkbox" data-o="live" ${OPT.live ? "checked" : ""}></label><label class="sch">Lange Zeilen umbrechen<input type="checkbox" data-o="umbruch" ${OPT.umbruch ? "checked" : ""}></label><label class="sch">Schriftgröße<input type="range" min="12" max="24" data-o="gr" value="${OPT.gr}" style="width:150px"></label><div class="fuss"><button type="button" class="btn" data-w="">Fertig</button></div>`, d => d.addEventListener("input", e => { const o = e.target.dataset.o; if (!o) return; if (o === "pruef") { OPT.hilfe = OPT.live = !e.target.checked; $$("[data-o=hilfe],[data-o=live]", d).forEach(x => x.checked = OPT.live); } else OPT[o] = o === "gr" ? +e.target.value : e.target.checked; if (o === "hilfe" || o === "live") $("[data-o=pruef]", d).checked = !OPT.hilfe && !OPT.live; anwenden(); W.opt = { ...OPT }; bald(); }));
const anwenden = () => { root.style.setProperty("--gr", OPT.gr + "px"); cm.setOption("lineWrapping", OPT.umbruch); cm.setOption("autoCloseTags", OPT.hilfe); cm.setOption("autoCloseBrackets", OPT.hilfe); cm.refresh(); fuss(); };

// ---------- Oberfläche ----------
const bauen = () => {
  root.innerHTML = `<div class="ibar glas"><select class="iproj" aria-label="Projekt"></select><button type="button" data-a="menue">Menü</button><button type="button" data-a="bau">Bausteine</button><button type="button" data-a="tidy">Aufräumen</button><label title="Farbe einfügen"><span class="nurlesen">Farbe einfügen</span><input type="color" value="#7a3b69"></label><span class="sp"></span><button type="button" data-a="zip">Als ZIP laden</button><button type="button" class="haupt" data-a="save">Speichern</button></div>
  <div class="iwahl glas"><button type="button" data-p="dat">Dateien</button><button type="button" data-p="code">Code</button><button type="button" data-p="sicht">Vorschau</button></div>
  <div class="iraum" data-p="code"><div class="ipane idat glas"><div class="ikopf"><h2>Dateien</h2><button type="button" class="ibtn" data-a="hoch" aria-label="Hochladen" title="Bilder oder Dateien hochladen">${IC.hoch}</button><button type="button" class="ibtn" data-a="datei" aria-label="Neue Datei" title="Neue Datei">${IC.plus}</button></div><div class="baum"></div></div>
  <div class="ipane icode"><div class="itabs"></div><div class="ieditor"><div class="ibild" hidden></div></div><div class="tasten">${["<", ">", "/", "=", '"', "'", "(", ")", "{", "}", ":", ";", "#", "."].map(t => `<button type="button" tabindex="-1">${esc(t)}</button>`).join("")}<button type="button" tabindex="-1" data-k="undo" aria-label="Rückgängig">↺</button><button type="button" tabindex="-1" data-k="tab">Tab</button></div><div class="ifuss"></div></div>
  <button type="button" class="zieh" aria-label="Breite ändern, mit Pfeiltasten"></button>
  <div class="ipane isicht glas"><div class="iadr"><button type="button" class="ibtn izur" data-a="zur" aria-label="Zurück">${IC.zur}</button><button type="button" class="ibtn ivor" data-a="vor" aria-label="Vor">${IC.vor}</button><button type="button" class="ibtn" data-a="neu" aria-label="Neu laden">${IC.neu}</button><output></output><button type="button" class="ibtn" data-a="insp" aria-pressed="false" aria-label="Untersuchen" title="Element untersuchen">${IC.such}</button><button type="button" class="ibtn" data-a="gross" aria-pressed="false" aria-label="Vollbild" title="Vollbild">${IC.gross}</button></div><div class="ibuehne"></div>
  <div class="iwerk"><div class="iwtabs"><button type="button" class="ibtn" data-t="konsole"></button><button type="button" class="ibtn" data-t="probleme"></button><button type="button" class="ibtn" data-t="element"></button><span style="flex:1"></span><select class="ibtn" aria-label="Bildschirmgröße" style="border:0;background:none"><option value="frei">Frei</option><option value="handy">Handy</option><option value="tablet">Tablet</option><option value="pc">Computer</option></select></div><div class="iwinh"></div><form class="iein"><span>›</span><input aria-label="JavaScript ausprobieren" placeholder="JavaScript ausprobieren, z. B. 3 * 4" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false"></form></div></div></div><span class="ititel nurlesen"></span>`;
  const mac = /Mac|iP/.test(navigator.platform), kom = c => c.toggleComment({ indent: true });
  cm = CodeMirror($(".ieditor", root), { lineNumbers: true, tabSize: 2, indentUnit: 2, matchBrackets: true, matchTags: { bothTags: true }, autoCloseTags: true, autoCloseBrackets: true, styleActiveLine: true, foldGutter: true, gutters: ["CodeMirror-linenumbers", "CodeMirror-foldgutter"], keyMap: "sublime", scrollbarStyle: "native", inputStyle: matchMedia("(pointer:coarse)").matches ? "contenteditable" : "textarea", autocapitalize: false, autocorrect: false, spellcheck: false,
    phrases: { "Search:": "Suchen:", "(Use /re/ syntax for regexp search)": "", "Replace?": "Ersetzen?", "Replace with:": "Ersetzen durch:", "Replace:": "Ersetzen:", "Replace all:": "Alle ersetzen:", "With:": "Durch:", "Yes": "Ja", "No": "Nein", "All": "Alle", "Stop": "Stopp" },
    hintOptions: { hint: vorschlag, completeSingle: false, closeOnUnfocus: true },
    extraKeys: { Tab: kuerzel, "Shift-Tab": "indentLess", "Ctrl-S": speichern, "Cmd-S": speichern, "Ctrl-Space": c => c.showHint(), "Ctrl-F": "findPersistent", "Cmd-F": "findPersistent", "Ctrl-H": "replace", "Ctrl-/": kom, "Cmd-/": kom, "Ctrl-#": kom, "Shift-Alt-F": aufraeumen, "Alt-Up": "swapLineUp", "Alt-Down": "swapLineDown", "Ctrl-Y": "redo", "Ctrl-Enter": speichern } });
  cm.getInputField().setAttribute("aria-label", "Code-Editor");
  cm.on("change", (c, e) => { if (e.origin !== "setValue" || c.getDoc() === docs[datei]) geaendert(); }); cm.on("cursorActivity", fuss);
  cm.on("beforeChange", (c, e) => { if (e.origin === "+input" && /[“”„‘’‚]/.test(e.text.join(""))) e.update(null, null, e.text.map(t => t.replace(/[“”„]/g, '"').replace(/[‘’‚]/g, "'"))); });
  cm.on("inputRead", (c, e) => { if (OPT.hilfe && !c.state.completionActive && e.origin !== "paste" && /[\w<./"'(-]$/.test(e.text[e.text.length - 1])) { const k = c.getCursor(), t = c.getTokenAt(k); if (t.type === "comment" || (!t.type && c.getModeAt(k).name === "xml" && !/</.test(t.string))) return; c.showHint(); } });
  cm.on("change", (c, e) => { if (!OPT.hilfe || !/^(""|'')$/.test(e.text.join(""))) return; setTimeout(() => { const k = c.getCursor(); if (/((src|href|class|onclick)\s*=\s*|getElementById\()["']$/.test(c.getLine(k.line).slice(0, k.ch))) c.showHint(); }); });
  root.onclick = e => {
    const b = e.target.closest("button"); if (!b || !root.contains(b)) return; const d = b.dataset;
    if (d.p) pane(d.p); if (d.auf) oeffne(d.auf); if (d.menue) dateiMenue(d.menue); if (d.ein) bildEin(datei); if (d.ort) oeffne(d.ort, +d.z); if (d.code) imCode();
    if (d.zu) { offen = offen.filter(x => x !== d.zu); if (!offen.length) offen = [Object.keys(P.files)[0]]; if (datei === d.zu) oeffne(offen[offen.length - 1]); else tabs(); }
    if (d.t) { const w = $(".iwerk", root); if (werkTab === d.t && w.classList.contains("auf")) w.classList.remove("auf"); else { werkTab = d.t; w.classList.add("auf"); } werkMalen(); passt(); }
    const A = { menue, bau: bausteine, tidy: aufraeumen, zip, save: speichern, hoch: dateiWahl, datei: neueDatei, zur: () => blaettern(-1), vor: () => blaettern(1), neu: () => zeige(),
      insp: () => { inspekt = !inspekt; b.setAttribute("aria-pressed", inspekt); frame.contentWindow.postMessage({ inspekt }, "*"); if (inspekt) toast("Tippe jetzt auf etwas in deiner Webseite"); },
      gross: () => { const g = $(".isicht", root).classList.toggle("gross"); b.setAttribute("aria-pressed", g); $("#oben").style.visibility = g ? "hidden" : ""; passt(); } };
    if (d.a) A[d.a](); if (b.parentNode.className === "tasten") { if (d.k === "undo") cm.undo(); else if (d.k === "tab") kuerzel(cm); else cm.replaceSelection(b.textContent, "end"); cm.focus(); }
  };
  $(".icode .tasten", root).onpointerdown = e => e.preventDefault();
  $(".iproj", root).onchange = e => e.target.value === "+" ? neuesProjekt() : setzeProjekt(W.projekte.find(p => p.id === e.target.value));
  $(".iwtabs select", root).onchange = e => { breite = e.target.value; passt(); };
  $("input[type=color]", root).onchange = e => { cm.replaceSelection(e.target.value, "end"); cm.focus(); };
  const hist = []; let hi = 0; const ein = $(".iein input", root);
  $(".iein", root).onsubmit = e => { e.preventDefault(); const t = ein.value.trim(); if (!t) return; hist.push(t); hi = hist.length; meldungen.push({ art: "ein", text: t }); werkMalen(); frame.contentWindow.postMessage({ rechne: t }, "*"); ein.value = ""; };
  ein.onkeydown = e => { if (e.key === "ArrowUp" && hi > 0) { e.preventDefault(); ein.value = hist[--hi]; } if (e.key === "ArrowDown" && hi < hist.length) { e.preventDefault(); ein.value = hist[++hi] || ""; } };
  const z = $(".zieh", root), raum = $(".iraum", root); let anteil = 50; const setz = v => { anteil = Math.max(22, Math.min(78, v)); raum.style.gridTemplateColumns = `210px minmax(0,${anteil}fr) 10px minmax(0,${100 - anteil}fr)`; cm.refresh(); passt(); };
  z.onpointerdown = e => { z.setPointerCapture(e.pointerId); root.classList.add("ide-zieh"); z.onpointermove = x => { const r = raum.getBoundingClientRect(); setz((x.clientX - r.left - 220) / (r.width - 230) * 100); }; }; z.onpointerup = z.onpointercancel = () => { z.onpointermove = null; root.classList.remove("ide-zieh"); };
  z.onkeydown = e => { if (e.key === "ArrowLeft") setz(anteil - 4); if (e.key === "ArrowRight") setz(anteil + 4); };
  root.ondragover = e => { if ([...e.dataTransfer.types].includes("Files")) e.preventDefault(); }; root.addEventListener("drop", e => { if (e.dataTransfer.files.length) { e.preventDefault(); e.stopPropagation(); hochladen([...e.dataTransfer.files]); } }, true);
  new ResizeObserver(passt).observe($(".ibuehne", root));
  addEventListener("keydown", e => { if (root.offsetParent && (e.ctrlKey || e.metaKey) && e.key === "s" && !e.defaultPrevented) { e.preventDefault(); speichern(); } if (e.key === "Escape" && $(".isicht.gross", root) && !$("dialog")) $("[data-a=gross]", root).click(); });
  addEventListener("hashchange", () => { if (!root.offsetParent && $(".isicht.gross", root)) $("[data-a=gross]", root).click(); });
};
let start_ = null;
const start = ziel => start_ ? start_.then(() => { cm.refresh(); passt(); }) : start_ = (async () => {
  root = ziel; W = await holen(); if (!W || !W.projekte || !W.projekte.length) W = { projekte: [{ id: id(), name: "Café Miez", files: VORLAGEN.cafe[2](), versionen: [], speicher: {} }] };
  Object.assign(OPT, W.opt); bauen(); anwendenSicher(); setzeProjekt(W.projekte.find(p => p.id === W.aktiv) || W.projekte[0]); pane("code");
})();
const anwendenSicher = () => { try { anwenden(); } catch (e) {} };
return { start };
})();
