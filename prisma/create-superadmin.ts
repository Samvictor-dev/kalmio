import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import argon2 from "argon2";

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value?.trim()) throw new Error(`Set ${name} before creating a superadmin.`);
  return value;
}

const name = requiredEnv("SUPERADMIN_NAME").trim();
const email = requiredEnv("SUPERADMIN_EMAIL").trim().toLowerCase();
const password = requiredEnv("SUPERADMIN_PASSWORD");

if (password.length < 12) {
  throw new Error("SUPERADMIN_PASSWORD must be at least 12 characters.");
}

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

async function main() {
  const exists = await prisma.superAdmin.findFirst({
    where: { email: { equals: email, mode: "insensitive" } },
    select: { id: true },
  });
  if (exists) throw new Error("A superadmin with that email already exists.");

  await prisma.superAdmin.create({
    data: { name, email, passwordHash: await argon2.hash(password) },
  });
  console.log("Superadmin account created.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
