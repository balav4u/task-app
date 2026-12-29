import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../core/task.service';
import { HasUnsavedChanges } from '../core/unsaved.guard';
import { Panel } from '../shared/panel';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule, Panel],
  templateUrl: './task-form.html',
})
export class TaskForm implements HasUnsavedChanges {
  private service = inject(TaskService);
  private router = inject(Router);

  title = signal(''); // what the user is typing
  canSave = computed(() => this.title().trim().length >= 3);
  private saved = false;

  save() {
    if (!this.canSave()) return;
    this.service.add(this.title().trim());
    this.saved = true;
    this.router.navigateByUrl('/tasks'); // go to the list page from code
  }

  // The guard calls this before letting the user leave the page
  hasUnsavedChanges() {
    return !this.saved && this.title().trim().length > 0;
  }
}
