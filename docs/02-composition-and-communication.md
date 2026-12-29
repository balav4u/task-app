# 2. Composition, input()/output(), parent-child, content projection

## What it is
- **Composition**: building a big component out of small ones.
- **Parent-child communication**: the parent sends data **down** with `input()`; the child tells the parent something happened with `output()`.
- **Content projection**: a component with "holes" that the user fills with their own content (`<ng-content>`).

## In this app

**Composition.** `TaskList` (parent) uses `TaskCard` (child) and `Panel` (frame):
`task-list.ts` -> `imports: [TaskCard, Panel, RouterLink]`.

**input(): data down.** In `task-card.ts`:
```ts
task = input.required<Task>();   // "I must be given a task"
```
In `task-list.html`: `<app-task-card [task]="task" ... />` hands each task to its card.

**output(): events up.** In `task-card.ts`:
```ts
toggled = output<number>();
removed = output<number>();
```
The card does `toggled.emit(task().id)` when the checkbox is ticked. The parent listens: `(toggled)="service.toggle($event)"`. `$event` is the value that was emitted (the task id).

**Content projection.** `src/app/shared/panel.ts` has three `<ng-content>` holes. In `task-list.html`:
```html
<app-panel>
  <h2 panel-title>My Tasks</h2>        <!-- goes to the title slot -->
  <span panel-actions>...</span>       <!-- goes to the actions slot -->
  ...everything else...                <!-- goes to the main slot -->
</app-panel>
```
The same `Panel` is reused on the Add, Detail and Lab pages.

## Say it like this
- "Input is a **parcel arriving** at the child. Output is the child **ringing a doorbell** to tell the parent something happened."
- "Content projection is a **picture frame**: the frame (Panel) stays the same, you choose the picture."

## Show it live
1. Add `console.log('card says delete', id)` where the parent handles `(removed)` and click Delete.
2. Open `panel.ts`, change the `border-slate-200`, and see the change on every page.

## Common mistake
Trying to change an `input()` inside the child. Inputs are **read-only**. If the child wants a change, it emits an event and the parent does it.
