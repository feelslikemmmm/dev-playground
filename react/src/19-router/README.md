# React Router 레이아웃 라우팅

## 레이아웃 라우팅
공통 레이아웃(헤더, 탭바)을 부모 라우트로 두고 `<Outlet />` 자리에 자식 라우트를 렌더링한다.

## 동적 세그먼트
`:id`는 `useParams()`로 읽는다. 쿼리스트링은 `useSearchParams()`.
