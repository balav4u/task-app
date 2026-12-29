# 11. Signal Forms: a table with dynamic rows (Level 2)

> Signal Forms is **experimental** in Angular 21 (`@angular/forms/signals`). The API may still change, so check the Angular docs before reusing this in a real project.

## What it is
A way to build forms where **your data is a normal signal**. You wrap that signal with `form()` and Angular gives you, for every field: its value, whether it is valid, whether the user touched it, and its error messages, all as signals.

Compare with what the app already uses:

| | Template-driven (`task-form`) | Signal Forms (`people-table`) |
|---|---|---|
| Data lives in | a signal + `[(ngModel)]` | **one model signal**, wrapped by `form()` |
| Connect an input | `[(ngModel)]="title"` | `[formField]="person.name"` |
| Validation | hand-written `computed()` | rules written once with `required(...)` |
| Rows added at runtime | you manage everything | **just update the model**, the form follows |

## The screen
Click **People** in the navbar (`/people`). Files:
- `src/app/people/people-table.ts`: the model, the rules, add/delete
- `src/app/people/people-table.html`: the table

What it does:
1. **+ Add** puts a new row in the table: a **name** text box, a **department** dropdown, **gender** option buttons, and a **Delete** button.
2. Every click on **+ Add** adds another row.
3. **Delete** removes only that row.
4. **Save all** is enabled only when every field in every row is filled.
5. The black box under the table prints the **model live**: type, and watch the JSON change.

## How it works, step by step

**Step 1: the model is a plain signal.**
```ts
model = signal<{ people: Person[] }>({ people: [] });
```

**Step 2: wrap it with `form()` and add rules.**
```ts
form = form(this.model, (root) => {
  applyEach(root.people, (person) => {          // rules for EVERY row, now and future
    required(person.name,       { message: 'Name is required' });
    required(person.department, { message: 'Pick a department' });
    required(person.gender,     { message: 'Pick one' });
  });
});
```

**Step 3: connect each input with `[formField]`.** One directive for every kind of input.
```html
<input type="text" [formField]="person.name" />                         <!-- text box -->
<select [formField]="person.department"> ... </select>                  <!-- dropdown -->
<input type="radio" [value]="g" [formField]="person.gender" />          <!-- option buttons -->
```
For radio buttons, all three share the same `person.gender` field and each has its own `value`. The form picks the one that matches.

**Step 4: add and delete rows by changing the model only.**
```ts
addRow()      { this.model.update(m => ({ people: [...m.people, { id: ..., name: '', department: '', gender: '' }] })); }
deleteRow(id) { this.model.update(m => ({ people: m.people.filter(p => p.id !== id) })); }
```
We never say "create fields for the new row". The form sees the model changed and builds them. This is the key idea to teach.

**Step 5: loop over the rows with `@for`.**
```html
@for (person of form.people; track person) { <tr> ... </tr> }
```
`form.people` is a list of field objects, one per row.

**Step 6: read the state.** Each field has state signals you call like functions:
- `person.name().touched()` and `person.name().invalid()`: used to show the red border and message after the user has visited the box.
- `form().invalid()`: the whole form. Used to disable **Save all**.

## Say it like this
- "In the old way you build the form, then try to keep your data in sync with it. With Signal Forms you **own the data**, and the form is just a smart cover around it."
- "Adding a row is **not a form operation**, it is a **data operation**. Change the list and the form follows."

## Show it live
1. Open `/people`. Click **+ Add** three times: three rows.
2. Type in a name: look at the black model box change at once.
3. Click in a name box, then click away empty: the red border and "Name is required" appear.
4. Fill everything: **Save all** turns green and clickable. Click it and look at the console.
5. Delete the middle row: the others keep their values.

## Common mistakes
- **Reading a row's value inside `track`.** `track person().value().id` crashes with "Orphan field" when a row is deleted, because the row no longer exists. Use `track person` instead.
- **Binding `[name]` on inputs that have `[formField]`.** Angular refuses it. The form sets the radio group name itself.
- **Changing the form instead of the model** to add rows. Change the model signal.
