# 8. HTTP: HttpClient, loading/error states, httpResource

## What it is
Apps usually get their data from a server. `HttpClient` sends the requests (GET to read, POST to create). You turn it on with `provideHttpClient()` in `app.config.ts`.

Every request has three situations the screen must handle: **loading**, **success**, **error**. Skipping any of them is the most common beginner bug.

## In this app

**GET with HttpClient**, `task.service.ts` `load()`:
```ts
this.http.get<ApiTodo[]>(`${API}/todos?_limit=6`)
  .pipe(map(...), catchError(...))
  .subscribe(tasks => { this.tasks.set(tasks); this.loading.set(false); });
```
- `loading` signal: true before the call, false after.
- `error` signal: set inside `catchError`.
- The template (`task-list.html`) shows "Loading...", the red error box with a **Retry** button, or the list. Retry just calls `load()` again.

**POST with HttpClient**, `add()`: sends `{ title, completed: false }` to the server. When it succeeds we add the task to the signal list. (The fake server accepts the POST but never stores it, so we keep the task locally.)

**httpResource**, `task-detail.ts`:
```ts
todo = httpResource<ApiTodo>(() => `${API}/todos/${this.id()}`);
```
A one-line GET that gives you ready-made signals: `todo.value()`, `todo.isLoading()`, `todo.error()`. It **re-fetches automatically when `id()` changes**. Compare it with `load()` above: same job, much less code, but best for simple reads. (`httpResource` is marked experimental in Angular, so mention that.)

**Try the error state on the detail page:** add your own task, then click its title. The server has never heard of it, so you get the friendly "server does not know this task" message.

## Say it like this
"An HTTP call is **ordering food**. While you wait it is *loading*, then it arrives (*success*) or the kitchen says it is out of stock (*error*). A good screen tells you which one is happening."

## Show it live
1. Network tab -> reload `/tasks` -> see the GET.
2. Add a task -> see the POST in Network.
3. Wifi off -> reload -> error box -> wifi on -> **Retry**.

## Common mistake
Calling `.subscribe()` and forgetting error handling, so the screen stays on "Loading..." forever when the request fails.
