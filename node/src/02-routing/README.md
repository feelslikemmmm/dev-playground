# 라우터 분리

## Router 분리
기능별로 Router를 만들고 `app.use('/products', productRouter)`로 붙인다.

## params vs query
- `/products/:id` → `req.params.id`
- `/products?category=shoes` → `req.query.category`

## 순서
라우트는 등록 순서대로 매칭된다. `/:id`가 `/new`보다 먼저 있으면 `new`가 id로 잡힌다.
