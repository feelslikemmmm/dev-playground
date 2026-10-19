import { useActionState, useOptimistic } from 'react';

type Comment = { id: number; text: string; sending?: boolean };

async function postComment(text: string): Promise<Comment> {
  await new Promise((r) => setTimeout(r, 800));
  if (text.includes('에러')) throw new Error('등록 실패');
  return { id: Date.now(), text };
}

export default function ActionForm() {
  const [comments, submit, isPending] = useActionState(async (prev: Comment[], formData: FormData) => {
    const text = String(formData.get('text'));
    try {
      return [...prev, await postComment(text)];
    } catch {
      return prev;
    }
  }, []);

  const [optimistic, addOptimistic] = useOptimistic(comments, (state, text: string) => [
    ...state,
    { id: -1, text, sending: true },
  ]);

  return (
    <form
      action={(formData) => {
        addOptimistic(String(formData.get('text')));
        return submit(formData);
      }}
    >
      <ul>
        {optimistic.map((c) => (
          <li key={c.id} style={{ opacity: c.sending ? 0.5 : 1 }}>
            {c.text}
          </li>
        ))}
      </ul>
      <input name="text" />
      <button disabled={isPending}>등록</button>
    </form>
  );
}
