import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, map, of } from 'rxjs';
import { ApiTodo, Task } from './task.model';

export const API = 'https://jsonplaceholder.typicode.com';

// SERVICE = one shared place for data + logic. Every component that injects it sees the SAME tasks.
@Injectable({ providedIn: 'root' })
export class TaskService {
  private http = inject(HttpClient); // inject() = ask Angular for a ready-made helper
  private destroyRef = inject(DestroyRef);

  // SIGNALS: values that tell the screen to update when they change
  readonly tasks = signal<Task[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  // COMPUTED: a value worked out from other signals. Recalculates by itself.
  readonly remaining = computed(() => this.tasks().filter((t) => !t.done).length);
  readonly total = computed(() => this.tasks().length);

  // GET with HttpClient (returns an Observable, so we use pipe + map + catchError)
  load() {
    this.loading.set(true);
    this.error.set(null);

    this.http
      .get<ApiTodo[]>(`${API}/todos?_limit=6`)
      .pipe(
        map((todos) => todos.map((t): Task => ({ id: t.id, title: t.title, done: t.completed }))),
        catchError(() => {
          this.error.set('Could not load tasks. Check your internet and try again.');
          return of([] as Task[]); // return an empty list so the stream does not crash
        }),
        takeUntilDestroyed(this.destroyRef), // stop listening if the service is destroyed
      )
      .subscribe((tasks) => {
        this.tasks.set(tasks);
        this.loading.set(false);
      });
  }

  // POST with HttpClient: send a new task to the server
  add(title: string) {
    this.http
      .post<ApiTodo>(`${API}/todos`, { title, completed: false })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          // The fake server always replies with id 201, so we make our own unique id
          const nextId = Math.max(0, ...this.tasks().map((t) => t.id)) + 1;
          this.tasks.update((list) => [...list, { id: nextId, title, done: false }]);
        },
        error: () => this.error.set('Could not save the task.'),
      });
  }

  toggle(id: number) {
    this.tasks.update((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  remove(id: number) {
    this.tasks.update((list) => list.filter((t) => t.id !== id));
  }
}
