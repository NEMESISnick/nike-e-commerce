import "dotenv/config";
import { db, products, type NewProduct } from "./index";

const NIKE_PRODUCTS: NewProduct[] = [
  {
    name: "Nike Air Max 90",
    slug: "nike-air-max-90",
    description:
      "The Nike Air Max 90 stays true to its OG roots with its iconic Waffle sole, stitched overlays and classic TPU details.",
    category: "Lifestyle",
    priceCents: 13000,
    imageUrl:
      "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/air-max-90.png",
  },
  {
    name: "Nike Air Force 1 '07",
    slug: "nike-air-force-1-07",
    description:
      "The radiance lives on in the Nike Air Force 1 '07 — the basketball icon that puts a fresh spin on what you know best.",
    category: "Lifestyle",
    priceCents: 11500,
    imageUrl:
      "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/air-force-1-07.png",
  },
  {
    name: "Nike Dunk Low Retro",
    slug: "nike-dunk-low-retro",
    description:
      "Created for the hardwood but taken to the streets, the Dunk Low Retro returns with classic details and throwback hoops flair.",
    category: "Lifestyle",
    priceCents: 11500,
    imageUrl:
      "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/dunk-low.png",
  },
  {
    name: "Nike Pegasus 41",
    slug: "nike-pegasus-41",
    description:
      "Responsive cushioning in the Pegasus 41 gives you an energized ride for your daily runs.",
    category: "Running",
    priceCents: 14000,
    imageUrl:
      "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/pegasus-41.png",
  },
  {
    name: "Nike Vaporfly 3",
    slug: "nike-vaporfly-3",
    description:
      "Built to help you chase new PBs, the Vaporfly 3 has the speed to keep up — however fast your fast may be.",
    category: "Running",
    priceCents: 26000,
    imageUrl:
      "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/vaporfly-3.png",
  },
  {
    name: "Nike Metcon 9",
    slug: "nike-metcon-9",
    description:
      "The Nike Metcon 9 is designed for the workouts you dread and the ones you love.",
    category: "Training",
    priceCents: 15000,
    imageUrl:
      "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/metcon-9.png",
  },
  {
    name: "Nike LeBron XXI",
    slug: "nike-lebron-xxi",
    description:
      "LeBron's latest signature sneaker blends power and agility with plush cushioning for every move on the court.",
    category: "Basketball",
    priceCents: 20000,
    imageUrl:
      "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/lebron-xxi.png",
  },
  {
    name: "Nike Sportswear Club Fleece Hoodie",
    slug: "nike-club-fleece-hoodie",
    description:
      "Made with soft fleece, the Nike Sportswear Club Hoodie is a cozy staple for any casual rotation.",
    category: "Apparel",
    priceCents: 6500,
    imageUrl:
      "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/club-fleece-hoodie.png",
  },
];

async function main() {
  console.log(`Seeding ${NIKE_PRODUCTS.length} products...`);
  await db.delete(products);
  await db.insert(products).values(NIKE_PRODUCTS);
  console.log("Seed complete.");
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
