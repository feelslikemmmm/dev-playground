export default function Loading() {
  return (
    <ul aria-busy="true">
      {Array.from({ length: 3 }, (_, i) => (
        <li key={i} style={{ height: 20, background: '#eee', margin: 8, borderRadius: 4 }} />
      ))}
    </ul>
  );
}
