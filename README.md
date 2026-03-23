# 🍜 Restaurant Menu — Vue 3 + NestJS

## Cấu trúc
```
restaurant-menu/
├── backend/          # NestJS API
│   └── src/
│       ├── main.ts
│       ├── app.module.ts
│       └── menu/
│           ├── menu.module.ts
│           ├── menu.controller.ts
│           ├── menu.service.ts
│           └── menu.interfaces.ts
└── frontend/
    └── index.html    # Vue 3 (CDN, không cần build)
```

## Chạy Backend (NestJS)

```bash
cd backend
npm install
npm run build
npm start
# API chạy tại http://localhost:3000/api
```

## Chạy Frontend

Chỉ cần mở `frontend/index.html` trong trình duyệt.
Nếu backend chưa chạy, frontend tự dùng mock data.

## API Endpoints

| Method | Path               | Mô tả                   |
|--------|--------------------|-------------------------|
| GET    | /api/categories    | Danh sách danh mục      |
| GET    | /api/menu          | Tất cả món              |
| GET    | /api/menu?category=bun | Lọc theo danh mục   |
| GET    | /api/toppings      | Danh sách topping       |
| POST   | /api/orders        | Đặt món                 |
| GET    | /api/orders        | Xem tất cả đơn          |
| GET    | /api/orders/:id    | Xem chi tiết đơn        |

## Topping có sẵn

| ID        | Tên       | Giá     |
|-----------|-----------|---------|
| tom-tuoi  | Tôm tươi  | 15.000đ |
| cua       | Cua       | 25.000đ |
| cha-cua   | Chả cua   | 18.000đ |
| gio-heo   | Giò heo   | 20.000đ |
| cha-ca    | Chả cá    | 15.000đ |
| quay      | Quẩy      |  5.000đ |

## POST /api/orders — Request body mẫu

```json
{
  "tableNumber": 5,
  "items": [
    {
      "menuItemId": 1,
      "quantity": 2,
      "note": "ít cay",
      "toppings": [
        { "toppingId": "tom-tuoi", "quantity": 1 },
        { "toppingId": "quay",     "quantity": 2 }
      ]
    }
  ]
}
```
