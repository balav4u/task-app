import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Task } from '../core/task.model';

// CHILD component: it only shows ONE task. It does not know where the data comes from.
@Component({
  selector: 'app-task-card',
  imports: [RouterLink],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css', // styles that apply to THIS component only
})
export class TaskCard {
  // input(): data coming IN from the parent
  task = input.required<Task>();

  // output(): events going OUT to the parent
  toggled = output<number>();
  removed = output<number>();
}
