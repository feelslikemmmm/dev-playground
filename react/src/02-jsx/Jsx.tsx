const user = { name: '낙원', isAdmin: true, tags: ['react', 'ts'] };

export default function Jsx() {
  return (
    <section className="profile">
      {/* 표현식은 중괄호 */}
      <h2>안녕하세요, {user.name}님</h2>

      {/* 조건부 렌더링 */}
      {user.isAdmin && <span>관리자</span>}
      {user.tags.length > 0 ? <p>{user.tags.join(', ')}</p> : <p>태그 없음</p>}

      {/* Fragment로 불필요한 div 줄이기 */}
      <>
        <label htmlFor="memo">메모</label>
        <input id="memo" />
      </>
    </section>
  );
}
