# 6. Services, inject() and shared state

## What it is
A **service** is a plain class that holds **data and logic shared by many components**. Components stay small and only show things; the service does the work.

`inject(SomeService)` is how a component asks Angular for the service. Angular creates it once (`providedIn: 'root'`) and gives **the same instance** to everybody.

## In this app
`src/app/core/task.service.ts` is the heart of the app. It holds:
- the task list (signal), `loading` and `error` (signals), `remaining` (computed)
- the actions: `load()`, `add()`, `toggle()`, `remove()`

Used in two different pages:
```ts
// task-list.ts
service = inject(TaskService);
// task-form.ts
private service = inject(TaskService);
```
Add a task on the `/add` page, go back to `/tasks`, and it is there. Both pages are talking to the **same** service, so the data is shared.

The service itself also uses `inject(HttpClient)` to talk to the server.

## Say it like this
"The service is the **shared notice board** in the office. The task form pins a new note, the task list reads the board. They never talk to each other directly."

## Show it live
1. Add a task, then click **Tasks**. It is still there, and the list did **not** reload from the server (check the console: no new GET request).
2. Open `task-list.ts` and `task-form.ts` side by side. Both just call `inject(TaskService)`.

## Common mistake
Keeping the shared data inside one component. When you leave that page the data is lost. Put shared data in a service.
