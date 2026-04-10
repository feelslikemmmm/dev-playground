import { useState } from 'react';

function Editor({ initial }: { initial: string }) {
  const [text, setText] = useState(initial);
  return <textarea value={text} onChange={(e) => setText(e.target.value)} />;
}

export default function ResetWithKey() {
  const [postId, setPostId] = useState(1);
  return (
    <div>
      <button onClick={() => setPostId((p) => p + 1)}>다음 글</button>
      {/* key가 바뀌면 Editor 상태가 초기화된다 */}
      <Editor key={postId} initial={`글 ${postId}`} />
    </div>
  );
}
