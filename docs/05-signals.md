# 5. Signals: signal(), computed(), effect()

## What it is
A **signal** is a box that holds a value and **tells Angular when the value changes**, so the screen updates by itself.

- `signal(0)`: create a box. Read with `count()`. Change with `count.set(5)` or `count.update(n => n + 1)`.
- `computed(() => ...)`: a value **calculated from other signals**. It recalculates automatically, and you cannot set it by hand.
- `effect(() => ...)`: code that **runs whenever the signals inside it change**. Use it for side jobs such as logging or saving, not for calculating values.

## In this app
`src/app/core/task.service.ts`:
```ts
tasks = signal<Task[]>([]);                                              // the data
remaining = computed(() => this.tasks().filter(t => !t.done).length);   // worked out from tasks
```
The badge "5 of 6 remaining" in the task list reads `service.remaining()`. Tick a task and the number changes, and **nobody wrote code to refresh it**.

`src/app/tasks/task-form.ts`: `canSave = computed(() => title().trim().length >= 3)` enables or disables the Save button.

`src/app/lab/lab.ts`: `effect(() => console.log('count is now', count()))` logs each click.

## Say it like this
- "A signal is a **whiteboard on the wall**. When someone rubs out the number and writes a new one, everyone who looks at the board sees it."
- "A computed is a **calculator display**: it always shows the answer for whatever the numbers are now."

## Show it live
1. Tick and untick tasks: watch "remaining" change.
2. Go to **Level 2 lab**, click **Add 1**, and watch the console (the effect).

## Common mistakes
- Writing `count` instead of `count()`. You must **call** the signal to read it.
- Changing a signal's array in place (`tasks().push(x)`). Always make a new array with `update` or `set` (see `add()` in the service).
