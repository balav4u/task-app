import { Component, input } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { API } from '../core/task.service';
import { ApiTodo } from '../core/task.model';
import { Panel } from '../shared/panel';

@Component({
  selector: 'app-task-detail',
  imports: [Panel, RouterLink],
  templateUrl: './task-detail.html',
})
export class TaskDetail {
  // ROUTE PARAMETER: the :id from the URL (/tasks/3) arrives here as an input.
  // This works because we used withComponentInputBinding() in app.config.ts
  id = input.required<string>();

  // httpResource: a GET request that re-runs by itself whenever id() changes.
  // It gives us ready-made signals: value(), isLoading(), error()
  todo = httpResource<ApiTodo>(() => `${API}/todos/${this.id()}`);
}
