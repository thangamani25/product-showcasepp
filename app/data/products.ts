export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  tagline: string;
  description: string;
  material: string;
  finish: string;
  artwork: "lamp" | "stool" | "vase" | "radio" | "tote" | "mug";
  palette: {
    background: string;
    object: string;
    detail: string;
    shadow: string;
  };
};

export const products: Product[] = [
  {
    id: "arc-task-lamp",
    name: "Arc task lamp",
    price: 148,
    category: "Lighting",
    tagline: "A little pool of focus.",
    description:
      "A soft, directional glow for slow mornings and late-night ideas. Arc keeps its lines simple and its light warm, wherever you need a brighter corner.",
    material: "Powder-coated steel",
    finish: "Terracotta / warm white",
    artwork: "lamp",
    palette: {
      background: "#f0ded0",
      object: "#bb6444",
      detail: "#f1c899",
      shadow: "#d0a68b",
    },
  },
  {
    id: "low-tide-stool",
    name: "Low Tide stool",
    price: 220,
    category: "Furniture",
    tagline: "Pull up a little closer.",
    description:
      "A compact, everyday perch with a gently rounded seat and sturdy turned legs. Low Tide works just as well beside a reading chair as it does around the table.",
    material: "Solid ash wood",
    finish: "Deep olive oil",
    artwork: "stool",
    palette: {
      background: "#dce5dc",
      object: "#4f7464",
      detail: "#a9c1ae",
      shadow: "#9cae9f",
    },
  },
  {
    id: "still-water-vase",
    name: "Still Water vase",
    price: 72,
    category: "Home objects",
    tagline: "For stems, or nothing at all.",
    description:
      "Hand-finished stoneware with a quietly sculptural shape. Its wide shoulders welcome a few garden stems; its silhouette looks lovely left on its own.",
    material: "Speckled stoneware",
    finish: "Chalk glaze",
    artwork: "vase",
    palette: {
      background: "#e9e2d6",
      object: "#bdad91",
      detail: "#efe7d6",
      shadow: "#cbbda6",
    },
  },
  {
    id: "relay-radio",
    name: "Relay radio",
    price: 189,
    category: "Sound",
    tagline: "Good company, on every station.",
    description:
      "A small tabletop radio with tactile controls, a clear voice and a warm, room-filling sound. Tune in, turn it down, and let the day find its rhythm.",
    material: "Recycled ABS / cotton grille",
    finish: "Sea glass",
    artwork: "radio",
    palette: {
      background: "#d9e7e4",
      object: "#448578",
      detail: "#f1cc8a",
      shadow: "#91b7ae",
    },
  },
  {
    id: "open-road-tote",
    name: "Open Road tote",
    price: 54,
    category: "Carry",
    tagline: "Room for the long way round.",
    description:
      "A roomy, easy-carry tote cut from sturdy organic canvas. There is space for the market, the library and everything you pick up along the way.",
    material: "Organic cotton canvas",
    finish: "Saffron / natural",
    artwork: "tote",
    palette: {
      background: "#f1e3c8",
      object: "#d69b42",
      detail: "#f7d991",
      shadow: "#d3ba91",
    },
  },
  {
    id: "good-morning-mug",
    name: "Good morning mug",
    price: 32,
    category: "Tabletop",
    tagline: "Your first good thing today.",
    description:
      "A generous, hand-thrown mug with a thumb-friendly handle and a satin glaze. Made for the first cup, the second cup and the quiet bit in between.",
    material: "Hand-thrown stoneware",
    finish: "Salt glaze",
    artwork: "mug",
    palette: {
      background: "#e8e2e3",
      object: "#a57980",
      detail: "#e7cfd0",
      shadow: "#c5aaad",
    },
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
