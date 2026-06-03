/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require("@prisma/client");
const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

const INITIAL_TASKS = [
  {
    id: "task-1",
    title: "Design Landing Page UI",
    description: "Create glassmorphic high-fidelity wireframes and modern design layout for the SaaS landing page.",
    status: "todo",
    priority: "medium",
    tag: "Design",
    dueDate: "Jun 10",
    assigneesJson: JSON.stringify([
      { name: "Elena", avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
    ]),
  },
  {
    id: "task-2",
    title: "Build Login Auth Feature",
    description: "Integrate OAuth services and setup secure JWT tokens or session-based cookies.",
    status: "in_progress",
    priority: "high",
    tag: "Backend",
    dueDate: "Jun 05",
    assigneesJson: JSON.stringify([
      { name: "Sarah", avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
      { name: "David", avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
    ]),
  },
  {
    id: "task-3",
    title: "Setup Project Infrastructure",
    description: "Configure GitHub workflows, ESLint plugins, and Tailwind CSS v4 variables.",
    status: "completed",
    priority: "low",
    tag: "DevOps",
    dueDate: "May 28",
    assigneesJson: JSON.stringify([
      { name: "Alex", avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
    ]),
  },
  {
    id: "task-4",
    title: "Write API Documentation",
    description: "Generate clean OpenAPI schemas and beautiful reference guides using Swagger/Redoc.",
    status: "review",
    priority: "medium",
    tag: "Backend",
    dueDate: "Jun 02",
    assigneesJson: JSON.stringify([
      { name: "Alex", avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
      { name: "Elena", avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
    ]),
  },
  {
    id: "task-5",
    title: "Implement Task Filters",
    description: "Add client-side filtering logic for priority status, tags, and text query matching.",
    status: "in_progress",
    priority: "medium",
    tag: "Frontend",
    dueDate: "Jun 08",
    assigneesJson: JSON.stringify([
      { name: "David", avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" },
    ]),
  },
];

async function main() {
  console.log("Cleaning database...");
  await prisma.task.deleteMany({});

  console.log("Seeding initial tasks...");
  for (const task of INITIAL_TASKS) {
    await prisma.task.create({
      data: task,
    });
  }

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
