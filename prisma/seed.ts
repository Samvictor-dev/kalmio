import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import argon2 from "argon2";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const existingOrg = await prisma.organisation.findUnique({
    where: { id: "demo-org" },
  });

  if (existingOrg) {
    console.log("Demo data already seeded.");
    return;
  }

  const org = await prisma.organisation.create({
    data: {
      id: "demo-org",
      name: "Demo Organisation",
      users: {
        create: {
          name: "Demo Admin",
          email: "demo@kalmio.app",
          passwordHash: await argon2.hash("password1234"),
        },
      },
      departments: {
        create: [
          { name: "Engineering", description: "Builds the product" },
          { name: "Design", description: "UX and UI" },
          { name: "Operations" },
        ],
      },
    },
  });

  const eng = await prisma.department.findFirst({
    where: { orgId: org.id, name: "Engineering" },
  });

  await prisma.staff.createMany({
    data: [
      {
        orgId: org.id,
        departmentId: eng!.id,
        name: "Ada Lovelace",
        email: "ada@demo.io",
        role: "Backend Developer",
      },
      {
        orgId: org.id,
        departmentId: eng!.id,
        name: "Alan Turing",
        email: "alan@demo.io",
        role: "Engineering Lead",
      },
    ],
  });

  const createdStaff = await prisma.staff.findMany({
    where: { orgId: org.id },
  });

  const project = await prisma.project.create({
    data: {
      orgId: org.id,
      name: "Kalmio v1",
      description: "Ship the MVP",
      status: "IN_PROGRESS",
      startDate: new Date(),
      phases: {
        create: [
          { name: "Discovery", status: "COMPLETED", orderIndex: 0 },
          { name: "Design", status: "COMPLETED", orderIndex: 1 },
          { name: "Development", status: "IN_PROGRESS", orderIndex: 2 },
          { name: "Launch", status: "NOT_STARTED", orderIndex: 3 },
        ],
      },
      staff: {
        create: createdStaff.map((member) => ({
          staffId: member.id,
        })),
      },
    },
  });

  console.log({
    org: org.id,
    project: project.id,
    assignedStaff: createdStaff.length,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
