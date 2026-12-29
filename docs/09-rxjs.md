# 9. RxJS (Level 2)

> Teach this in a second session. Everything here is in the **Level 2 lab** page (`src/app/lab/lab.ts`) and in `task.service.ts`.

## What it is
An **Observable** is a **stream of values over time**: a mailbox that can deliver many letters, one after another. `HttpClient` returns Observables.

- You **subscribe** to start listening.
- `pipe()` lets you chain **operators** that change the stream on its way to you.

## The operators used in this app

| Operator | What it does | Where |
|----------|--------------|-------|
| `map` | change each value (server shape -> our `Task`) | `task.service.ts` |
| `catchError` | handle a failure and keep the app alive | `task.service.ts`, `lab.ts` |
| `switchMap` | on a new event, **cancel the old request** and start a new one | search box in `lab.ts` |
| `debounceTime(300)` | wait until the user stops typing | search box |
| `distinctUntilChanged` | ignore the same value twice in a row | search box |
| `scan` | keep a running total | announcement counter |

**Search box in one sentence:** every keystroke goes into a stream, we wait 300ms, and `switchMap` cancels any older search so old answers never overwrite new ones.

## Observable vs Subject vs BehaviorSubject

| Type | Plain meaning | Remembers last value? | In the app |
|------|---------------|-----------------------|-----------|
| Observable | a stream you **listen to** (e.g. an HTTP call) | no | `http.get(...)` |
| Subject | a **loudspeaker**: you can push values into it, listeners hear only new ones | no | `clicks$` |
| BehaviorSubject | a Subject with **a starting value and memory**: late listeners get the latest value immediately | yes | `term$` (starts with `''`) |

## takeUntilDestroyed()
Subscriptions keep running even after a component or service is gone, which leaks memory. `takeUntilDestroyed(destroyRef)` automatically **unsubscribes** when the owner is destroyed. See it in `task.service.ts`. (`toSignal()` in `lab.ts` does this cleanup for you.)

## Signals vs RxJS: when to use which

| Use **signals** for | Use **RxJS** for |
|----------------------|------------------|
| values that **sit on screen** (count, list, loading flag) | things that **happen over time**: typing, clicks, polling, cancelling requests |
| simple derived values (`computed`) | timing tools: `debounceTime`, `switchMap`, retry |
| the default choice for component state | HTTP streams and complex async flows |

They work together: `toSignal()` turns a stream into a signal (the search results in `lab.ts`).

## Say it like this
"A signal is a **whiteboard** (always shows the current value). An Observable is a **conveyor belt** (items arrive over time). Use the whiteboard for what you display, the conveyor belt for events arriving over time."

## Show it live
1. Lab page -> type `et` in the search -> Network tab shows **one** request after you stop typing, not one per key.
2. Click **Announce** several times: the counter goes up (a Subject being listened to).

## Common mistake
Using `subscribe` inside `subscribe`. Use `switchMap` instead.
