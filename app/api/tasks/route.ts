import { NextResponse } from "next/server";
import db from "@/lib/db";
import { Task } from "@prisma/client";

export async function GET() {
  try {
    const dbTasks = await db.task.findMany({
      orderBy: {
        createdAt: "asc",
      },
    });

    const tasks = dbTasks.map((t: Task) => ({
      id: t.id,
      title: t.title,
      description: t.description,
      status: t.status,
      priority: t.priority,
      tag: t.tag,
      dueDate: t.dueDate,
      assignees: t.assignees,
    }));

    return NextResponse.json(tasks);
  } catch (error: unknown) {
    console.error("GET Tasks Error:", error);
    const message = error instanceof Error ? error.message : "Failed to fetch tasks";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { id, title, description, status, priority, tag, dueDate, assignees } = body;

    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const newTask = await db.task.create({
      data: {
        id: id || `task-${Date.now()}`,
        title,
        description: description || "",
        status: status || "todo",
        priority: priority || "medium",
        tag: tag || "Frontend",
        dueDate: dueDate || "Jun 10",
        assignees: assignees || [],
      },
    });

    return NextResponse.json({
      id: newTask.id,
      title: newTask.title,
      description: newTask.description,
      status: newTask.status,
      priority: newTask.priority,
      tag: newTask.tag,
      dueDate: newTask.dueDate,
      assignees: newTask.assignees,
    });
  } catch (error: unknown) {
    console.error("POST Task Error:", error);
    const message = error instanceof Error ? error.message : "Failed to create task";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
