import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Demo@2026", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@ideaforge.app" },
    update: {},
    create: {
      name: "IdeaForge Admin",
      email: "admin@ideaforge.app",
      passwordHash,
      role: "ADMIN",
      plan: "ENTERPRISE",
      emailVerified: new Date(),
    },
  });

  const demoUser = await prisma.user.upsert({
    where: { email: "demo@ideaforge.app" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@ideaforge.app",
      passwordHash,
      role: "USER",
      plan: "PRO",
      emailVerified: new Date(),
    },
  });

  console.log("Seeded users:", { admin: admin.email, demoUser: demoUser.email });
  console.log("Demo password for both: Demo@2026");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
