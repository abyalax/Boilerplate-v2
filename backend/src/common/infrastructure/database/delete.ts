import { prisma } from "./prisma.js";

async function main() {
  console.log("⚡[server]: Delete user data...");
  await prisma.user.deleteMany();
}

main()
  .then(async () => {
    console.log("✅ Remove data successfully");
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
