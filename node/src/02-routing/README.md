# 라우터 분리

## Router 분리
기능별로 Router를 만들고 `app.use('/products', productRouter)`로 붙인다.

## params vs query
- `/products/:id` → `req.params.id`
- `/products?category=shoes` → `req.query.category`
