import Link from 'next/link';

export default function RoutingIndex() {
  return (
    <ul>
      <li>
        <Link href="/02-routing/hello">hello</Link>
      </li>
      <li>
        <Link href={{ pathname: '/02-routing/nextjs', query: { tab: 'review' } }}>nextjs (review 탭)</Link>
      </li>
    </ul>
  );
}
