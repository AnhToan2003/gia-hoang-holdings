import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function test() {
  const [users, lands, services, constructions] = await Promise.all([
    prisma.user.count(),
    prisma.land.count(),
    prisma.service.count(),
    prisma.construction.count(),
  ]);

  console.log("=== DATABASE CONNECTION TEST ===");
  console.log("Users       :", users);
  console.log("Lands       :", lands);
  console.log("Services    :", services);
  console.log("Constructions:", constructions);
  console.log("=== OK ===");

  await prisma.$disconnect();
}

test().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
