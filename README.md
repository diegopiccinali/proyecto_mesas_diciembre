# Aplicación de Toma de Notas como Demostración de Frontend + Backend y Persistencia de Datos — (React/Vite) + Node.js/Express)

Pequeña aplicación full-stack para crear, listar, completar y eliminar tareas. Diseñada como entrega para la materia de Práctica Profesionalizante I de la Tecnicatura Superior en Desarrollo de Software: frontend en React (Vite), backend en Node.js/Express y persistencia simple a nivel local en un simple archivo `db.json`.

---

## Requerimientos de usuario

* Crear tareas con: `title` (obligatorio), `description` (opcional) y `priority` (Alta/Media/Baja).
* Listar tareas y visualizar su prioridad.
* Marcar tareas como completadas.
* Eliminar tareas.
* Persistencia en servidor (al recargar la interfaz se mantiene el estado).
* Frontend en React + Backend en Express (API REST).

---

## Tecnologías usadas

* **Frontend**: React (Vite), JavaScript, CSS.
* **HTTP client**: axios (en `src/api/tasks.js`).
* **Backend**: Node.js, Express, CORS.
* **Desarrollo**: nodemon (script `dev` en backend).
* **Persistencia**: archivo `db.json` (lectura/escritura síncrona en controllers).

---

## Estructura del repositorio

```
/todo-project
├── backend/
│   ├── index.js                
│   ├── db.json                
│   ├── routes/
│   │   └── tasks.js
│   └── controllers/
│       └── tasks.js
├── frontend/
│   ├── package.json
│   └── src/
│       ├── api/
│       │   └── tasks.js        
│       ├── hooks/
│       │   └── useTasks.js     
│       ├── components/
│       │   ├── TaskForm.jsx
│       │   ├── TaskItem.jsx
│       │   └── TaskList.jsx
│       ├── App.jsx
│       └── index.css           
└── README.md
```
* Estructura completa del proyecto (incluyendo archivos autogenerados) disponible en './tree.txt' (generado a través de la herramienta tree v2.2.1 © 1996 - 2024 de Steve Baker, Thomas Moore, Francesc Rocher, Florian Sesser, Kyosuke Tokoro)

---

## Backend — ¿Cómo funciona?

### Archivos clave

* `index.js`

  * Crea la app Express, aplica `cors()` y `express.json()`.
  * Establece la ruta `/tasks` (router en `routes/tasks.js`).
  * Levanta servidor en `PORT = 3001` (según la implementación que se haga).

* `routes/tasks.js`

  * Define las rutas REST: `GET /`, `POST /`, `PATCH /:id`, `DELETE /:id` y delega al controlador.

* `controllers/tasks.js`

  * Lee/escribe `db.json` con funciones `readDB()` / `writeDB()`.
  * Implementa:

    * `getTasks(req, res)` → devuelve `db.tasks`.
    * `addTask(req, res)` → crea tarea con `id: Date.now().toString()`, `completed: false`.
    * `updateTask(req, res)` → modifica campos como `completed`, `priority`, `title`, `description`.
    * `deleteTask(req, res)` → elimina por `id`.

### Persistencia

* `db.json` tiene una estructura sencilla de:

```json
{
  "tasks": []
}
```

* Se usa lectura/escritura síncrona desde `controllers/tasks.js`. Es deliberadamente simple en concepto de poder ser fácilmente comprobable para la entrega del trabajo; en caso de escalar el proyecto se optaría por una base de datos SQL.

### Endpoints

* `GET /tasks` → lista de tareas.
* `POST /tasks` → crear tarea (payload: `{ title, description, priority }`).
* `PATCH /tasks/:id` → actualizar campos o marcar completada (`{ completed: true }`).
* `DELETE /tasks/:id` → eliminar tarea.

---

## Frontend — diseño y flujo

### Componentes principales

* `src/api/tasks.js`

  * Wrappers axios:

    * `getTasks()`, `addTask(task)`, `updateTask(id, fields)`, `deleteTask(id)`.

* `src/hooks/useTasks.js`

  * Hook personalizado que:

    * Carga tareas (`useEffect` -> `getTasks()`).
    * Expone `tasks`, `createTask`, `changeTask`, `removeTask`.
    * Mantiene el estado local y sincroniza con backend tras cada operación.

* `src/components/TaskForm.jsx`

  * Formulario controlado para crear tareas.
  * Campos: título, descripción, prioridad.
  * Llama `onSubmit` con `{ title, description, priority }`.

* `src/components/TaskItem.jsx`

  * Representa una tarea con checkbox (toggle completed) y botón eliminar.
  * Aplica clase `completed` para tareas finalizadas.

* `src/components/TaskList.jsx`

  * Itera y renderiza `TaskItem` por cada tarea.

* `src/App.jsx`

  * Usa `useTasks` como fuente de verdad y pasa handlers a componentes.

### Estilos

* Archivo central `src/index.css` con paleta sencilla (fondo `#24273a`, acento `#ee99a0`).
* Clases utilizadas: `.container`, `.task`, `.priority.alta|media|baja`, `.completed`, `.btn-secondary`, `.btn-danger`, etc.
* No se depende de frameworks CSS; todo es CSS simple y autocontenido. A diferencia del backend, este podría mantenerse de esta manera sin comprometer la escalabilidad del proyecto, simplemente habría que ocuparse de modularizarlo correctamente y trabajar con variables a consciencia. 

---

## Testing

En caso de querer realizar pruebas sobre el proyecto adjunto los comandos básicos para hacerlo (teniendo en cuenta un sistema GNU/Linux con Bash como shell)

* Requiere npm.
* Los comandos tienen en cuenta que el usuario está dentro de './' o lo que es lo mismo, la carpeta raiz del proyecto, donde está ubicado este README.md

### Backend

```bash
cd backend
npm install
# En package.json hay un script "dev": "nodemon index.js"
npm run dev
```

Por defecto el servidor escucha en `http://localhost:3001`. Cambiar el puerto dentro del código en caso de estar ocupado.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

En mi caso Vite normalmente sirve en `http://localhost:5173`. Hay que asegurarse de que `src/api/tasks.js` apunte a `http://localhost:3001/tasks`.

---

## Ejemplos de uso

* Obtener tareas:

```bash
curl http://localhost:3001/tasks
```

* Crear tarea:

```bash
curl -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Probar API","description":"Test","priority":"Alta"}'
```

* Marcar completada:

```bash
curl -X PATCH http://localhost:3001/tasks/ID_AQUI \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

* Eliminar:

```bash
curl -X DELETE http://localhost:3001/tasks/ID_AQUI
```

---

## Arquitectura de diseño

* Separación clara cliente/servidor.
* Backend expone API REST simple y síncrona sobre archivo JSON (adecuado para este prototipo del funcionamiento de React).
* Frontend consume API por medio de axios y mantiene un estado reactivo con hooks.
* Hook `useTasks` centraliza la lógica para sincronizar y reduce duplicados en componentes.

---

## Decisiones relevantes que tomé y el por qué de estas

* **Persistencia en archivo**: elección intencional para reducir complejidad en la entrega. Ventaja: simple, reproducible en cualquier equipo. Desventaja: evidentemente no concurrente ni segura para producción.
* **Lectura/escritura síncrona** en controllers: suficiente para prototipo; migraría a operaciones asíncronas/DB en caso de volverlo un proyecto más grande.
* **GUI minimalista**: hoja de estilos realizada en CSS vanilla, sin frameworks externos, si bien contemple usar Tailwind para esto, decidí no hacerlo por que, en este caso, no haría más que agregar complejidad innecesaria al proyecto.

---

## Lo que yo mejoraría (en orden de prioridad)

1. Migrar a base de datos ligera (SQLite) para concurrencia y seguridad de datos.
2. Agregar más validaciones y manejo de errores más fino de parte del backend (status codes y mensajes claros).
3. Añadir edición de tarea (PUT/PATCH con campos editables).
4. Autenticación básica (dependiendo de qué rumbo se quisiera plantear para el proyecto).
5. Despliegue: empaquetar el frontend y exponerlo junto al backend (o desplegar en Netlify/Vercel y el backend en Heroku/Render/PM2).


