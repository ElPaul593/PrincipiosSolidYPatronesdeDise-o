# Vehicle API - NestJS

API REST con patrones de diseño: Factory, Strategy, Repository.

## 🚀 Instalación

```bash
npm install
```

## ▶️ Ejecutar

```bash
npm run dev
```

## 📡 Endpoints

```
GET    /api/vehicles          # Listar todos
POST   /api/vehicles          # Agregar { "type": "Mustang" }
POST   /api/vehicles/:id/start
POST   /api/vehicles/:id/stop
POST   /api/vehicles/:id/gas
```

## 📚 Swagger

```
http://localhost:3000/api/docs
```

## ✅ Características

- ✅ Año actual automático
- ✅ Ford Escape color RED
- ✅ 20 propiedades extensibles
- ✅ In-Memory storage
- ✅ Factory Pattern
- ✅ CORS habilitado

## 🎯 Agregar Modelo Nuevo

1. Crear clase en `src/domain/vehicles/ford-xxx.ts`
2. Agregar case en `src/factories/vehicle.factory.ts`
3. ¡Listo!
