import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const adapter = new PrismaPg(connectionString);
const prisma = new PrismaClient({ adapter });

const products = [
  {
    slug: "graphene-nanopowder",
    name: "Graphene Nanopowder",
    category: "graphene",
    purity: "99.8%",
    size: "1–5 nm flake",
    description:
      "Single and few-layer graphene powder. Ultra-high surface area, exceptional electrical conductivity. Ideal for composite materials, energy storage, and coatings.",
    amazonUrl: "https://www.amazon.com",
    imageUrl: null as string | null,
    specs: {
      layers: "1-3",
      surface_area: "500-700 m²/g",
      conductivity: "~6000 S/m",
    },
    featured: true,
  },
  {
    slug: "carbon-nano-onions",
    name: "Carbon Nano Onions",
    category: "cno",
    purity: null as string | null,
    size: "5–50 nm diameter",
    description:
      "Multi-shell fullerene-like CNOs with concentrically nested graphitic shells. Excellent for lubricant additives, supercapacitors, and biomedical research.",
    amazonUrl: "https://www.amazon.com",
    imageUrl: null as string | null,
    specs: {
      shells: "5-15",
      diameter: "5-50 nm",
      synthesis: "Arc-discharge",
    },
    featured: true,
  },
  {
    slug: "graphene-oxide",
    name: "Graphene Oxide",
    category: "functionalized",
    purity: null as string | null,
    size: null as string | null,
    description:
      "Graphene oxide with controlled oxygen functional groups. Water-dispersible. Perfect for polymer composites, filtration membranes, and chemical sensing.",
    amazonUrl: "https://www.amazon.com",
    imageUrl: null as string | null,
    specs: {
      dispersibility: "Water",
      groups: "Carboxyl/Hydroxyl",
      c_o_ratio: "2.5:1",
    },
    featured: true,
  },
];

async function main() {
  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }
  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
