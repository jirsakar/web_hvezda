import { Viewer } from "@photo-sphere-viewer/core";
import { MarkersPlugin } from "@photo-sphere-viewer/markers-plugin";
import { VirtualTourPlugin } from "@photo-sphere-viewer/virtual-tour-plugin";
import { MapPlugin } from "@photo-sphere-viewer/map-plugin";
import { CompassPlugin } from "@photo-sphere-viewer/compass-plugin";
import { GalleryPlugin } from "@photo-sphere-viewer/gallery-plugin";

// Spojí stanoviště z nástroje s texty z obsah.js (podle názvu, jinak podle pořadí)
const texty = Object.values(obsah);
const uzly = stanoviste.map((s, i) => {
  const o = obsah[s.id] || texty[i] || { znacky: [] };
  return {
    ...s,
    name: o.nazev || s.name || s.id,
    caption: o.nazev || s.caption || s.id,
    description: o.popis,
    thumbnail: s.thumbnail || `assets/${s.id}_nahled.jpg`,
    markers: o.znacky.map((z, j) => ({
      id: `${s.id}-${j}`,
      position: { yaw: z.yaw, pitch: z.pitch },
      html: '<span class="znacka">i</span>',
      anchor: "center center",
      tooltip: z.nadpis,
      content: `<h2>${z.nadpis}</h2>` + z.text.map((t) => `<p>${t}</p>`).join("") +
        (z.obrazek ? `<figure style="margin:16px 0"><a href="${z.obrazek}" target="_blank" rel="noopener"><img src="${z.obrazek}" alt="${z.nadpis}" style="width:100%" onerror="this.closest('figure').remove()"></a><figcaption style="font-size:13px">${z.popisek}</figcaption></figure>` : "") +
        (z.odkaz ? `<p><a style="color:#9fd0ff" href="${z.odkaz}" target="_blank" rel="noopener">Více o tématu</a></p>` : ""),
    })),
  };
});

const sMapou = uzly.every((u) => u.map);
const viewer = new Viewer({
  container: "viewer",
  defaultZoomLvl: 20,
  navbar: ["zoom", "move", "gallery", "markersList", "description", "caption", "fullscreen"],
  plugins: [
    MarkersPlugin,
    ...(sMapou ? [[MapPlugin, { size: window.innerWidth < 600 ? "110px" : "200px", position: "bottom left", defaultZoom: window.innerWidth < 600 ? 20 : 30 }]] : []),
    [CompassPlugin, { size: "100px", position: "top right" }],
    [GalleryPlugin, { thumbnailSize: { width: 160, height: 80 } }],
    [VirtualTourPlugin, {
      positionMode: "manual",
      transitionOptions: { showLoader: true, effect: "none", rotation: false },
      renderMode: "3d",
      ...(sMapou ? { map: { imageUrl: "assets/mapa.jpg", size: { width: 1024, height: 1024 } } } : {}),
      nodes: uzly,
      startNodeId: uzly[0].id,
    }],
  ],
});

// První pohled na stanovišti: vlastnost "pohled" v obsah.js, jinak směrem k tlačítku
viewer.getPlugin(VirtualTourPlugin).addEventListener("node-changed", ({ node }) => {
  const o = obsah[node.id] || {};
  viewer.rotate(o.pohled || { yaw: o.znacky?.[0]?.yaw || "0deg", pitch: "0deg" });
});

// Pomůcka pro umístění tlačítek: prohlidka.html#poloha
if (location.hash === "#poloha") {
  const box = document.getElementById("poloha");
  box.hidden = false;
  box.textContent = "Klikněte do panoramatu.";
  viewer.addEventListener("click", ({ data }) => {
    const st = (r) => Math.round((r * 180) / Math.PI);
    box.textContent = `yaw: "${st(data.yaw)}deg", pitch: "${st(data.pitch)}deg"`;
  });
}