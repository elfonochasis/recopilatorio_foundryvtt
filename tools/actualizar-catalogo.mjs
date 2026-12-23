/**
 * Actualiza catalogo.json con la versión publicada, la compatibilidad de Foundry y la
 * fecha de la última release de cada sistema, módulo y herramienta.
 *
 * Uso: node tools/actualizar-catalogo.mjs
 * (La acción «Actualizar catálogo» lo ejecuta cada día y al cambiar el catálogo.)
 */
import { readFile, writeFile } from "node:fs/promises";

const RUTA = new URL("../catalogo.json", import.meta.url);
const catalogo = JSON.parse(await readFile(RUTA, "utf8"));
const antes = JSON.stringify(catalogo.paquetes);
const UA = { "User-Agent": "recopilatorio-foundryvtt" };

async function manifiesto(url) {
  const res = await fetch(url, { redirect: "follow", headers: UA });
  if (!res.ok) throw new Error(`${res.status} al leer ${url}`);
  return res.json();
}

async function ultimaRelease(repo) {
  const api = repo.replace("https://github.com/", "https://api.github.com/repos/") + "/releases/latest";
  const headers = { ...UA, Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(api, { headers });
  if (!res.ok) return null;
  const datos = await res.json();
  return { tag: datos.tag_name ?? null, fecha: datos.published_at?.slice(0, 10) ?? null };
}

let errores = 0;
for (const p of catalogo.paquetes) {
  try {
    if (p.manifiesto) {
      const m = await manifiesto(p.manifiesto);
      if (m.version) p.version = String(m.version);
      if (m.compatibility) {
        p.foundry = {
          minimum: String(m.compatibility.minimum ?? ""),
          verified: String(m.compatibility.verified ?? "")
        };
      }
    }
    const r = await ultimaRelease(p.repo);
    if (r) {
      if (r.fecha) p.publicado = r.fecha;
      if (!p.manifiesto && r.tag) p.version = r.tag.replace(/^v/, "");
    }
    const foundry = p.foundry ? `Foundry ${p.foundry.minimum}–${p.foundry.verified}` : "";
    console.log(`✓ ${p.id.padEnd(20)} ${String(p.version ?? "—").padEnd(10)} ${foundry.padEnd(18)} ${p.publicado ?? ""}`);
  } catch (err) {
    errores++;
    console.warn(`✗ ${p.id}: ${err.message} (se mantienen los datos anteriores)`);
  }
}

if (JSON.stringify(catalogo.paquetes) !== antes) {
  catalogo.actualizado = new Date().toISOString().slice(0, 10);
  await writeFile(RUTA, JSON.stringify(catalogo, null, 2) + "\n");
  console.log("catalogo.json actualizado");
} else {
  console.log("Sin cambios");
}

if (errores === catalogo.paquetes.length) process.exit(1);
