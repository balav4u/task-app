# 4. Bindings, @if and @for

## What it is
**Bindings** connect the template to the class. There are four kinds:

| Syntax | Name | Direction | Example in app |
|--------|------|-----------|----------------|
| `{{ value }}` | interpolation | code -> text on screen | `{{ task().title }}` |
| `[property]="value"` | property binding | code -> element | `[checked]="task().done"` |
| `(event)="code"` | event binding | user -> code | `(click)="service.load()"` |
| `[(ngModel)]="value"` | two-way binding | both ways | the input in `task-form.html` |

**Control flow** decides what to show:
- `@if (...) { } @else { }`: show or hide.
- `@for (x of list; track x.id) { } @empty { }`: repeat.

## In this app
`task-list.html` uses all of them in one place:
```html
@if (service.loading()) { Loading... }
@else if (service.error()) { error + Retry button }
@else {
  @for (task of service.tasks(); track task.id) { <app-task-card .../> }
  @empty { No tasks yet }
}
```
- `track task.id` tells Angular how to recognise each item, so when the list changes it updates only what moved instead of redrawing everything.
- `task-card.html` also uses `[class.done]="task().done"` (adds a CSS class only when true) and an `@if` for the green "Done" badge.

## Say it like this
- "`{{ }}` **prints**, `[ ]` **pushes data in**, `( )` **listens**. Square brackets in, round brackets out."
- "`@if` is a **light switch**. `@for` is a **photocopier**: one template, many cards."

## Show it live
1. Delete every task: the `@empty` message appears.
2. Turn wifi off and reload: the `@else if (error)` branch appears. Turn it on and click **Retry**.

## Common mistake
Forgetting `track` in `@for` (it is required). Use a unique value such as `id`, not the loop index.
