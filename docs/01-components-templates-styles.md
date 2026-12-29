# 1. Components, templates, styles

## What it is
An Angular app is built from **components**. A component is a small piece of the screen with its own look (template + styles) and its own behaviour (TypeScript class).

- **Template**: the HTML of the component.
- **Styles**: the CSS. By default it only affects that component.
- **Class**: the code behind it.

## In this app
Open `src/app/tasks/task-card.ts`. It has three parts that belong together:

| Part | File | Job |
|------|------|-----|
| Class + `@Component` | `task-card.ts` | the brain, plus the settings (`selector`, `templateUrl`, `styleUrl`) |
| Template | `task-card.html` | what it looks like |
| Styles | `task-card.css` | styles only for this card (`.done` strikes the text through) |

Other styling in the app uses **Tailwind**: small classes written straight in the HTML (`rounded-lg`, `bg-indigo-600`). Tailwind is set up once in `src/styles.css` with one line: `@import "tailwindcss";`.

`selector: 'app-task-card'` is the custom HTML tag. That is why `task-list.html` can write `<app-task-card>`.

## Say it like this
"A component is a LEGO brick. Each brick has its own shape (template), colour (styles) and a little engine (class). We snap bricks together to build the page."

## Show it live
1. Change the `.done` colour in `task-card.css`, then tick a task. Only cards change.
2. Change `rounded-lg` to `rounded-none` in `task-card.html` and watch the corners.

## Common mistake
Forgetting to add a component to `imports: [...]` of the parent that uses it. Angular then says "`app-task-card` is not a known element".
