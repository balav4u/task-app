import { Component, computed, effect, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { BehaviorSubject, Subject, catchError, debounceTime, distinctUntilChanged, map, of, scan, switchMap } from 'rxjs';
import { Panel } from '../shared/panel';
import { Tips } from './tips';
import { API } from '../core/task.service';

@Component({
  selector: 'app-lab',
  imports: [Panel, Tips],
  templateUrl: './lab.html',
})
export class Lab {
  private http = inject(HttpClient);

  // ---------- 1. SIGNALS: simple values on screen ----------
  count = signal(0);
  double = computed(() => this.count() * 2);

  constructor() {
    // effect(): runs some code every time the signals it reads change (good for logging, saving)
    effect(() => console.log('[effect] count is now', this.count()));
  }

  // ---------- 2. RxJS: a stream of events over time (search while typing) ----------
  // BehaviorSubject = a Subject that remembers its latest value (starts with '')
  private term$ = new BehaviorSubject<string>('');

  // Subject = a plain "announcement channel"; anyone listening hears new messages only
  private clicks$ = new Subject<void>();
  // scan = keeps a running total of how many messages were announced
  clickCount = toSignal(this.clicks$.pipe(scan((total) => total + 1, 0)), { initialValue: 0 });

  results = toSignal(
    this.term$.pipe(
      debounceTime(300), // wait until the user stops typing for 300ms
      distinctUntilChanged(), // ignore if the text did not change
      switchMap((term) =>
        // switchMap: when a NEW search starts, cancel the old one still in flight
        term.length < 2
          ? of([] as string[])
          : this.http.get<{ title: string }[]>(`${API}/todos?q=${term}&_limit=5`).pipe(
              map((list) => list.map((t) => t.title)),
              catchError(() => of(['Search failed'])), // keep the stream alive on error
            ),
      ),
    ),
    { initialValue: [] as string[] },
  );

  search(term: string) {
    this.term$.next(term);
  }

  announce() {
    this.clicks$.next();
  }
}
