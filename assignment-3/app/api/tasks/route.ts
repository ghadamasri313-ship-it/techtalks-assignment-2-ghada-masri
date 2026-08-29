import { NextResponse } from 'next/server';

// In-memory data store for tasks
let tasks = [
  { id: 1, title: 'Learn Next.js App Router', completed: false },
  { id: 2, title: 'Build Assignment 3 API Routes', completed: false },
];

// GET: Retrieve all tasks
export async function GET() {
  return NextResponse.json({ success: true, data: tasks }, { status: 200 });
}

// POST: Create a new task
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    if (!body.title) {
      return NextResponse.json(
        { success: false, error: 'Title is required' },
        { status: 400 }
      );
    }

    const newTask = {
      id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
      title: body.title,
      completed: body.completed || false,
    };

    tasks.push(newTask);

    return NextResponse.json({ success: true, data: newTask }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Invalid JSON body' },
      { status: 400 }
    );
  }
}