import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../core/task.service';
import { Panel } from '../shared/panel';
import { TaskCard } from './task-card';

// PARENT component: owns the list and talks to the service.
// It COMPOSES (uses) the child components TaskCard and Panel.
@Component({
  selector: 'app-task-list',
  imports: [TaskCard, Panel, RouterLink],
  templateUrl: './task-list.html',
})
export class TaskList implements OnInit, OnDestroy {
  // inject() gives us the shared service. Same instance everywhere.
  service = inject(TaskService);

  // LIFECYCLE: Angular calls these methods at certain moments in a component's life
  ngOnInit() {
    console.log('[lifecycle] TaskList created -> ngOnInit');
    // Only load once, so coming back to this page does not refetch
    if (this.service.total() === 0) {
      this.service.load();
    }
  }

  ngOnDestroy() {
    console.log('[lifecycle] TaskList removed from screen -> ngOnDestroy');
  }
}
