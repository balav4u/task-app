# Angular for Beginners: TaskBoard teaching guide

TaskBoard is a tiny task manager. Every Angular topic in this guide is used somewhere in it, so you can **show the code, then show the result in the browser**.

## Run it

```bash
cd task-app
npm install
npm start
```

Open http://localhost:4200. The task list comes from a free fake API (jsonplaceholder.typicode.com), so you need internet. To show the **error + Retry** state, turn off wifi and reload.

## The app on one page

```
App (navbar + <router-outlet>)
 ├── /tasks      TaskList ── TaskCard (x many) ── uses Panel
 ├── /tasks/:id  TaskDetail   (loads one task from the server)
 ├── /add        TaskForm     (warns if you leave with unsaved text)
 ├── /people     PeopleTable  (Signal Forms: table with dynamic rows)
 └── /lab        Lab          (Level 2: RxJS, effect, @defer)

TaskService  <- shared data (signals) + HTTP calls, used by the pages above
```

## Suggested order for the session

| # | File | Topics | Level |
|---|------|--------|-------|
| 1 | [01-components-templates-styles.md](01-components-templates-styles.md) | components, templates, styles | Basic |
| 2 | [02-composition-and-communication.md](02-composition-and-communication.md) | composition, `input()`/`output()`, parent-child, content projection | Basic |
| 3 | [03-lifecycle.md](03-lifecycle.md) | lifecycle hooks | Basic |
| 4 | [04-bindings-and-control-flow.md](04-bindings-and-control-flow.md) | bindings, `@if`, `@for` | Basic |
| 5 | [05-signals.md](05-signals.md) | `signal()`, `computed()`, `effect()` | Basic |
| 6 | [06-services-and-inject.md](06-services-and-inject.md) | services, `inject()`, shared state | Basic |
| 7 | [07-routing.md](07-routing.md) | `provideRouter`, `router-outlet`, `routerLink`, params, `loadComponent`, `loadChildren` | Basic |
| 8 | [08-http.md](08-http.md) | `HttpClient` GET/POST, loading/error/retry, `httpResource` | Basic |
| 9 | [09-rxjs.md](09-rxjs.md) | Observable, Subject, BehaviorSubject, `pipe`, `map`, `switchMap`, `catchError`, `takeUntilDestroyed`, Signals vs RxJS | Level 2 |
| 10 | [10-advanced.md](10-advanced.md) | guards, functional interceptors, `@defer` | Level 2 |
| 11 | [11-signal-forms.md](11-signal-forms.md) | Signal Forms: dynamic table rows with text box, dropdown, radio buttons, delete | Level 2 (experimental) |

**Tip:** if time is short, do 1 to 8 and skip 9 to 11. Those three are for a second session.

## Every topic file has the same shape

1. **What it is** (one or two plain sentences)
2. **In this app** (which file, what to point at)
3. **Say it like this** (an analogy you can repeat)
4. **Show it live** (something to click or edit)
5. **Common mistake** (what beginners trip on)
