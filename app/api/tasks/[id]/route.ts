import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const updateData: any = {};
    if (body.title !== undefined) updateData.title = body.title;
    if (body.description !== undefined) updateData.description = body.description;
    if (body.status !== undefined) updateData.status = body.status;
    if (body.priority !== undefined) updateData.priority = body.priority;
    if (body.tag !== undefined) updateData.tag = body.tag;
    if (body.dueDate !== undefined) updateData.dueDate = body.dueDate;
    if (body.assignees !== undefined) {
      updateData.assignees = body.assignees;
    }

    const updatedTask = await db.task.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({
      id: updatedTask.id,
      title: updatedTask.title,
      description: updatedTask.description,
      status: updatedTask.status,
      priority: updatedTask.priority,
      tag: updatedTask.tag,
      dueDate: updatedTask.dueDate,
      assignees: updatedTask.assignees,
    });
  } catch (error: unknown) {
    console.error("PATCH Task Error:", error);
    const message = error instanceof Error ? error.message : "Failed to update task";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await db.task.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: `Task ${id} deleted successfully` });
  } catch (error: unknown) {
    console.error("DELETE Task Error:", error);
    const message = error instanceof Error ? error.message : "Failed to delete task";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
