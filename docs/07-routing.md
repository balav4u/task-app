# 7. Routing

## What it is
The router shows a different component for each URL **without reloading the browser**.

| Piece | Job |
|-------|-----|
| `provideRouter(routes)` | switches the router on (in `app.config.ts`) |
| `routes` | the list: URL -> component (`app.routes.ts`) |
| `<router-outlet />` | the empty slot where the current page appears (`app.html`) |
| `routerLink` | a link that changes the page without a reload (`app.html`) |
| route parameter `:id` | a changing part of the URL, like `/tasks/3` |
| `loadComponent` | **lazy loading**: download a page's code only when someone visits it |
| `loadChildren` | lazy load a whole **group** of routes |

## In this app
`src/app/app.routes.ts`:
```ts
{ path: 'tasks',     loadComponent: () => import('./tasks/task-list').then(m => m.TaskList) },
{ path: 'tasks/:id', loadComponent: ... TaskDetail },       // :id is the route parameter
{ path: 'add',       loadComponent: ... TaskForm },
{ path: 'lab',       loadChildren: () => import('./lab/lab.routes').then(m => m.LAB_ROUTES) },
```
- **Route parameter**: click a task title. The URL becomes `/tasks/2` and `task-detail.ts` receives it as `id = input.required<string>()`. This works because `app.config.ts` uses `withComponentInputBinding()`.
- **Navigation from code**: after saving, `task-form.ts` calls `router.navigateByUrl('/tasks')`.
- `routerLinkActive` in `app.html` highlights the current menu item.

## Say it like this
"The router is a **TV remote**. `<router-outlet>` is the screen, the URL is the channel, and lazy loading means the channel is only downloaded when you switch to it."

## Show it live: verify lazy loading
1. Open DevTools -> **Network** tab -> filter **JS**, then reload on `/tasks`.
2. Click **Add**. A new file (`chunk-....js`, the task-form) downloads **only now**.
3. Click **Level 2 lab**: another chunk arrives (`loadChildren`).
4. Run `npm run build` and look at the "Lazy chunk files" list in the output.

## Common mistake
Forgetting `<router-outlet />` in the root component: the URL changes but nothing shows.
