import type { Employee } from "generated";
import { prisma } from "./prisma.js";
import { faker } from "@faker-js/faker";
import bcrypt from "bcryptjs";

async function main() {
  const hashedPassword = await bcrypt.hash("password", 10);
  console.log("⚡[server]: Seed data...");
  await prisma.user.deleteMany();
  await prisma.employee.deleteMany();

  const positions = ["Senior", "Junior", "Internship", "Trainee"];
  const employees = [];

  await prisma.division.createMany({
    data: [
      { name: "Frontend" },
      { name: "Human Resource" },
      { name: "Marketing" },
      { name: "Mobile App" },
      { name: "Backend" },
      { name: "Quality Assurance" },
      { name: "UI/UX Designer" },
      { name: "Graphic Design" },
    ],
  });

  const divisionIds = await prisma.division.findMany({
    select: {
      id: true,
    },
  });

  for (let index = 0; index < 50; index++) {
    const employee: Partial<Employee> = {
      name: faker.person.fullName(),
      divisionId: divisionIds[faker.number.int({ min: 0, max: divisionIds.length - 1 })].id,
      phone: faker.phone.number(),
      image: faker.image.personPortrait(),
      position: positions[faker.number.int({ min: 0, max: positions.length - 1 })],
    };
    employees.push(employee);
  }

  await prisma.employee.createMany({ data: employees });
  await prisma.user.createMany({
    data: [
      {
        name: "Abya Lacks",
        email: "abyalaxx@gmail.com",
        password: hashedPassword,
        username: "Abya",
        phone: "087765290292",
      },
      {
        name: "John Doe",
        email: "M3o8o@example.com",
        password: hashedPassword,
        username: "johndoe",
        phone: "1234567890",
      },
      {
        name: "Jane Doe",
        email: "RnM2o@example.com",
        password: hashedPassword,
        username: "janedoe",
        phone: "1234567890",
      },
    ],
  });
}

main()
  .then(async () => {
    console.log("✅ Seed data successfully created");
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
