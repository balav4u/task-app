# 3. Lifecycle hooks

## What it is
A component is **born**, **lives** on the screen, then is **destroyed**. Angular lets you run code at those moments by adding methods with special names.

| Hook | When it runs | Typical use |
|------|--------------|-------------|
| `ngOnInit` | once, right after the component is created and inputs are set | load data |
| `ngOnChanges` | whenever an `input()` value changes (older style) | react to new input |
| `ngOnDestroy` | just before the component is removed | clean up |

(With signals, you will often use `computed()` or `effect()` instead of `ngOnChanges`.)

## In this app
`src/app/tasks/task-list.ts`:
```ts
export class TaskList implements OnInit, OnDestroy {
  ngOnInit()   { ... this.service.load(); }       // page opens -> fetch tasks
  ngOnDestroy(){ console.log('removed'); }         // page closes
}
```

## Say it like this
"Like a shop: `ngOnInit` is **opening the doors in the morning** (set up the shelves), `ngOnDestroy` is **locking up at night** (switch things off)."

## Show it live
1. Open the browser console (F12).
2. Click **Tasks**, then **Add**, then **Tasks** again.
3. You will see `ngOnInit` when the list appears and `ngOnDestroy` when you leave. Router pages are really created and destroyed as you move around.

## Common mistake
Putting heavy work in the **constructor**. Use `ngOnInit` for loading data. The constructor is only for simple setup like `inject()`.
