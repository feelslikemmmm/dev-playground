'use server';

import { revalidatePath } from 'next/cache';

type Todo = { id: number; title: string };
const db: Todo[] = [];

export async function getTodos() {
  return db;
}

export async function addTodo(formData: FormData) {
  const title = String(formData.get('title') ?? '').trim();
  if (title.length < 2) return; // 서버에서도 검증
  db.push({ id: Date.now(), title });
  revalidatePath('/10-server-actions');
}
