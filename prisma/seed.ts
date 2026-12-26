
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  console.log("🌱 شروع Seed...");

await prisma.shippingPrice.upsert({
  where: { class: "SMALL" },
  update: { price: 50000, unitWeight: 1, maxCapacity: 4 },
  create: { class: "SMALL", price: 50000, unitWeight: 1, maxCapacity: 4 },
});

await prisma.shippingPrice.upsert({
  where: { class: "MEDIUM" },
  update: { price: 80000, unitWeight: 1, maxCapacity: 10 },
  create: { class: "MEDIUM", price: 80000, unitWeight: 1, maxCapacity: 10 },
});

await prisma.shippingPrice.upsert({
  where: { class: "LARGE" },
  update: { price: 120000, unitWeight: 1, maxCapacity: 20 },
  create: { class: "LARGE", price: 120000, unitWeight: 1, maxCapacity: 20 },
});

  console.log("✅ قیمت‌های ارسال با موفقیت ثبت شدند");
}

main()
  .catch((error) => {
    console.error("❌ Seed Error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });