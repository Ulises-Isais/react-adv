import type { Product } from "../interfaces/interfaces";

const product1 = {
  id: "1",
  title: "Coffe Mug - Card",
  img: "coffee-mug.png",
};
const product2 = {
  id: "12",
  title: "Coffe Mug - Meme",
  img: "coffeemug2.png",
};

export const products: Product[] = [product1, product2];
