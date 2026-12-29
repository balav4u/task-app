import { Component, signal } from '@angular/core';
import { applyEach, form, FormField, required } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';
import { Panel } from '../shared/panel';

interface Person {
  id: number;
  name: string;
  department: string;
  gender: string;
}

// SIGNAL FORMS (experimental in Angular 21).
// The big idea: your DATA is a normal signal, and form() wraps it to give you
// validation + state (touched, valid...) for every field automatically.
@Component({
  selector: 'app-people-table',
  imports: [Panel, FormField, JsonPipe],
  templateUrl: './people-table.html',
})
export class PeopleTable {
  departments = ['Engineering', 'HR', 'Finance', 'Sales'];
  genders = ['Male', 'Female', 'Other'];

  private nextId = 1;
  saved = signal(false);

  // 1. THE MODEL: a plain signal holding all the form's data. This is the single source of truth.
  model = signal<{ people: Person[] }>({ people: [] });

  // 2. THE FORM: wraps the model. The second argument is the "rules" (schema).
  //    applyEach = "apply these rules to EVERY row", even rows added later.
  form = form(this.model, (root) => {
    applyEach(root.people, (person) => {
      required(person.name, { message: 'Name is required' });
      required(person.department, { message: 'Pick a department' });
      required(person.gender, { message: 'Pick one' });
    });
  });

  // ADD A ROW: we do NOT touch the form. We just update the model signal.
  // The form notices and creates the fields for the new row by itself.
  addRow() {
    this.saved.set(false);
    this.model.update((m) => ({
      people: [...m.people, { id: this.nextId++, name: '', department: '', gender: '' }],
    }));
  }

  // DELETE A ROW: same idea, just remove it from the model.
  deleteRow(id: number) {
    this.saved.set(false);
    this.model.update((m) => ({ people: m.people.filter((p) => p.id !== id) }));
  }

  save() {
    console.log('Saved people:', this.model().people);
    this.saved.set(true);
  }
}
