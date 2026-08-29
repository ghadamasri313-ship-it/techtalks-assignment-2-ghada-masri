import { NextResponse } from 'next/server';

// Note: In a real app with a shared memory store, we'd use a database,
// but for this in-memory assignment, we can import or reference our tasks array.
// For simplicity in this route, let's handle the lookup logic:

let tasks = [
  { id: 1, title: 'Learn Next.js App Router', completed: false },
  { id: 2, title: 'Build Assignment 3 API Routes', completed: false },
];

// GET: Retrieve a single task by ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const taskId = parseInt(id, 10);
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return NextResponse.json(
      { success: false, error: 'Task not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: task }, { status: 200 });
}

// PUT: Update an existing task
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const taskId = parseInt(id, 10);
    const body = await request.json();
    
    const taskIndex = tasks.findIndex((t) => t.id === taskId);

    if (taskIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Task not found' },
        { status: 404 }
      );
    }

    // Update fields if provided
    if (body.title !== undefined) tasks[taskIndex].title = body.title;
    if (body.completed !== undefined) tasks[taskIndex].completed = body.completed;

    return NextResponse.json(
      { success: true, data: tasks[taskIndex] },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON body' },
      { status: 400 }
    );
  }
}

// DELETE: Remove a task
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const taskId = parseInt(id, 10);
  const taskIndex = tasks.findIndex((t) => t.id === taskId);

  if (taskIndex === -1) {
    return NextResponse.json(
      { success: false, error: 'Task not found' },
      { status: 404 }
    );
  }

  const deletedTask = tasks.splice(taskIndex, 1)[0];

  return NextResponse.json(
    { success: true, data: deletedTask },
    { status: 200 }
  );
}