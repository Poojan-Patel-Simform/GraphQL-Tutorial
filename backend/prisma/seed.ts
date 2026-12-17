import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import { PrismaClient, JobType } from "../src/generated/prisma/client.js";

const adapter = new PrismaPg({ connectionString: process.env["DATABASE_URL"] });
const prisma = new PrismaClient({ adapter });

const PASSWORD = "Password123!";

const users = [
  { name: "Admin User", email: "admin@example.com", role: "ADMIN" as const },
  { name: "Alice Johnson", email: "alice@example.com", role: "USER" as const },
  { name: "Bob Smith", email: "bob@example.com", role: "USER" as const },
  { name: "Carol Davis", email: "carol@example.com", role: "USER" as const },
];

const companies = ["Acme Corp", "Globex", "Initech", "Umbrella Labs", "Stark Industries"];

type SeedJob = {
  title: string;
  description: string;
  location: string;
  type: JobType;
  remote: boolean;
  salary: number;
  company: string;
  creator: string;
  applicants: string[];
};

const jobs: SeedJob[] = [
  { title: "Senior Frontend Engineer", description: "Build and maintain React applications for our core product.", location: "San Francisco, CA", type: "FULL_TIME", remote: true, salary: 150000, company: "Acme Corp", creator: "admin@example.com", applicants: ["alice@example.com", "bob@example.com"] },
  { title: "Backend Engineer (Node.js)", description: "Design GraphQL APIs and services backed by PostgreSQL.", location: "New York, NY", type: "FULL_TIME", remote: false, salary: 140000, company: "Globex", creator: "admin@example.com", applicants: ["carol@example.com"] },
  { title: "UX Design Intern", description: "Assist the design team with research and prototyping.", location: "Austin, TX", type: "INTERNSHIP", remote: false, salary: 30000, company: "Initech", creator: "alice@example.com", applicants: ["bob@example.com", "carol@example.com"] },
  { title: "Part-time QA Analyst", description: "Write and run manual and automated test plans.", location: "Remote", type: "PART_TIME", remote: true, salary: 45000, company: "Umbrella Labs", creator: "bob@example.com", applicants: [] },
  { title: "DevOps Engineer", description: "Own CI/CD pipelines and cloud infrastructure.", location: "Seattle, WA", type: "FULL_TIME", remote: true, salary: 155000, company: "Stark Industries", creator: "admin@example.com", applicants: ["alice@example.com"] },
  { title: "Data Analyst", description: "Turn product data into insights and dashboards.", location: "Chicago, IL", type: "FULL_TIME", remote: false, salary: 95000, company: "Acme Corp", creator: "alice@example.com", applicants: ["bob@example.com"] },
  { title: "Software Engineering Intern", description: "Summer internship on the platform team.", location: "Boston, MA", type: "INTERNSHIP", remote: false, salary: 35000, company: "Stark Industries", creator: "carol@example.com", applicants: ["alice@example.com", "carol@example.com"] },
  { title: "Technical Writer", description: "Create developer documentation and API guides.", location: "Remote", type: "PART_TIME", remote: true, salary: 60000, company: "Globex", creator: "bob@example.com", applicants: [] },
];

async function main() {
  const hashed = await bcrypt.hash(PASSWORD, 10);

  const userByEmail = new Map<string, string>();
  for (const u of users) {
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: { name: u.name, role: u.role },
      create: { ...u, password: hashed },
    });
    userByEmail.set(u.email, user.id);
  }

  const companyByName = new Map<string, string>();
  for (const name of companies) {
    const company = await prisma.company.upsert({ where: { name }, update: {}, create: { name } });
    companyByName.set(name, company.id);
  }

  // Jobs have no natural unique key: skip any that already exist (same title + company).
  let created = 0;
  for (const j of jobs) {
    const companyId = companyByName.get(j.company)!;
    const exists = await prisma.job.findFirst({ where: { title: j.title, companyId } });
    if (exists) continue;
    await prisma.job.create({
      data: {
        title: j.title,
        description: j.description,
        location: j.location,
        type: j.type,
        remote: j.remote,
        salary: j.salary,
        companyId,
        createdById: userByEmail.get(j.creator)!,
        applicants: { connect: j.applicants.map((e) => ({ id: userByEmail.get(e)! })) },
      },
    });
    created++;
  }

  console.log(`Seeded ${users.length} users, ${companies.length} companies, ${created} new jobs.`);
  console.log(`Login with any seeded email and password: ${PASSWORD}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
