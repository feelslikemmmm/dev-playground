import { NextResponse, type NextRequest } from 'next/server';

type Todo = { id: number; title: string; done: boolean };
const todos: Todo[] = [{ id: 1, title: 'Route Handler 공부', done: false }];

// GET /09-route-handler/api/todos?done=true
export async function GET(req: NextRequest) {
  const done = req.nextUrl.searchParams.get('done');
  const result = done === null ? todos : todos.filter((t) => String(t.done) === done);
  return NextResponse.json(result);
}

// POST /09-route-handler/api/todos
export async function POST(req: NextRequest) {
  const body = (await req.json()) as { title?: string };
  if (!body.title) return NextResponse.json({ message: 'title은 필수입니다' }, { status: 400 });

  const todo = { id: Date.now(), title: body.title, done: false };
  todos.push(todo);
  return NextResponse.json(todo, { status: 201 });
}
