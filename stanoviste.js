// Stanoviště z nástroje, šipky vedou jen na sousední stanoviště
const stanoviste = [
  {
    id: "alej",
    panorama: "assets/alej.jpg",
    thumbnail: "assets/alej_nahled.jpg",
    map: { x: 824, y: 600 },
    links: [
      { nodeId: "louka", position: { yaw: "281deg", pitch: "0deg" } },
    ],
  },
  {
    id: "louka",
    panorama: "assets/louka.jpg",
    thumbnail: "assets/louka_nahled.jpg",
    map: { x: 673, y: 569 },
    links: [
      { nodeId: "alej", position: { yaw: "101deg", pitch: "0deg" } },
      { nodeId: "vstup", position: { yaw: "283deg", pitch: "0deg" } },
    ],
  },
  {
    id: "vstup",
    panorama: "assets/vstup.jpg",
    thumbnail: "assets/vstup_nahled.jpg",
    map: { x: 543, y: 540 },
    links: [
      { nodeId: "louka", position: { yaw: "103deg", pitch: "0deg" } },
      { nodeId: "severni_strana", position: { yaw: "326deg", pitch: "0deg" } },
      { nodeId: "jizni_strana", position: { yaw: "239deg", pitch: "0deg" } },
      { nodeId: "strecha", position: { yaw: "283deg", pitch: "0deg" } },
    ],
  },
  {
    id: "severni_strana",
    panorama: "assets/severni_strana.jpg",
    thumbnail: "assets/severni_strana_nahled.jpg",
    map: { x: 489, y: 461 },
    links: [
      { nodeId: "vstup", position: { yaw: "146deg", pitch: "0deg" } },
      { nodeId: "zapadni_strana", position: { yaw: "231deg", pitch: "0deg" } },
    ],
  },
  {
    id: "jizni_strana",
    panorama: "assets/jizni_strana.jpg",
    thumbnail: "assets/jizni_strana_nahled.jpg",
    map: { x: 459, y: 589 },
    links: [
      { nodeId: "vstup", position: { yaw: "59deg", pitch: "0deg" } },
      { nodeId: "zapadni_strana", position: { yaw: "335deg", pitch: "0deg" } },
    ],
  },
  {
    id: "zapadni_strana",
    panorama: "assets/zapadni_strana.jpg",
    thumbnail: "assets/zapadni_strana_nahled.jpg",
    map: { x: 423, y: 514 },
    links: [
      { nodeId: "severni_strana", position: { yaw: "51deg", pitch: "0deg" } },
      { nodeId: "jizni_strana", position: { yaw: "155deg", pitch: "0deg" } },
    ],
  },
  {
    id: "strecha",
    panorama: "assets/strecha.jpg",
    thumbnail: "assets/strecha_nahled.jpg",
    map: { x: 477, y: 524 },
    links: [
      { nodeId: "vstup", position: { yaw: "103deg", pitch: "0deg" } },
    ],
  },
];
