# API del curso

Esta es una API simple para gestionar productos. Proporciona endpoints para obtener la lista de productos y detalles de cada producto.

## Endpoints

- `GET /api/productos`: Obtiene la lista de todos los productos.
- `GET /api/productos/:id`: Obtiene los detalles de un producto especifico por su ID.
- `POST /api/productos`: Crea un nuevo producto.
- `PUT /api/productos/:id`: Actualiza un producto existente por su ID.
- `DELETE /api/productos/:id`: Elimina un producto existente por su ID.

## Ejemplo de respuesta

```json
[
    { id: 1, nombre: "Prod 1 ", precio: 100 },
    { id: 2, nombre: "Prod 2 ", precio: 200 },
]
```

## CRUD

| CRUD   | Uso Habitual | Metodo HTTP habitual |
| ------ | ------------ | -------------------- |
| Create | Crear        | POST                 |
| Read   | Leer         | GET                  |
| Update | Actualizar   | PUT / PATCH          |
| Delete | Eliminar     | DELETE               |

## Contrato de productos

| Necesidad           | Metodo | Endpoint         | Respuesta Esperada             | Estado principal esperado |
| ------------------- | ------ | ---------------- | ------------------------------ | ------------------------- |
| Listar Productos    | GET    | /api/productos   | Array Productos en JSON        | 200                       |
| Obtener un producto | GET    | /api/productos/1 | Objeto Producto en JSON        | 200                       |
| Crear un producto   | Post   | /api/productos/  | Objeto Producto en JSON con ID | 201                       |
| Actualizar producto | PUT    | /api/productos/1 | Objeto Producto en JSON        | 200                       |
| Eliminar producto   | DELETE | /api/productos/1 | Confirmacion o sin contenido   | 200 o 204                 |
