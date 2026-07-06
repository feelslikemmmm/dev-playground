import { createBrowserRouter, Link, Outlet, RouterProvider, useParams } from 'react-router-dom';

function Layout() {
  return (
    <div>
      <nav>
        <Link to="/">홈</Link> | <Link to="/products/1">상품 1</Link>
      </nav>
      {/* 레이아웃은 유지되고 Outlet만 바뀐다 → 탭 이동 시 스크롤·상태 유지에 유리 */}
      <Outlet />
    </div>
  );
}

function Home() {
  return <h2>홈</h2>;
}

function ProductDetail() {
  const { id } = useParams();
  return <h2>상품 {id}</h2>;
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/products/:id', element: <ProductDetail /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
