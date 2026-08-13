

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── productController.js
│   │   ├── routes/
│   │   │   └── productRoutes.js
│   │   ├── services/
│   │   │   └── productService.js
│   │   ├── middlewares/
│   │   │   └── errorMiddleware.js
│   │   ├── validators/
│   │   │   └── productValidator.js
│   │   ├── app.js
│   │   └── server.js
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Sidebar.jsx
    │   │   ├── Header.jsx
    │   │   ├── ProductTable.jsx
    │   │   ├── ProductForm.jsx
    │   │   ├── ProductModal.jsx
    │   │   └── ConfirmModal.jsx
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   └── Products.jsx
    │   ├── layouts/
    │   │   └── DashboardLayout.jsx
    │   ├── services/
    │   │   └── productService.js
    │   ├── hooks/
    │   │   ├── useProducts.js
    │   │   └── useDashboardStats.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env
    └── package.json
```
