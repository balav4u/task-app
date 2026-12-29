# 10. Guards, interceptors, @defer (Level 2)

## Guards

**What it is:** a function the router runs before it lets you in (`canActivate`) or out (`canDeactivate`) of a page. Return `true` to allow, `false` to block.

**In this app:** `src/app/core/unsaved.guard.ts`, attached in `app.routes.ts` with `canDeactivate: [unsavedGuard]` on `/add`.
**Show it live:** type something on **Add**, then click **Tasks** without saving. A confirm box asks "Leave anyway?". Save first and it lets you leave quietly.
**Say it like this:** "A guard is a **bouncer at the door**."

## Functional interceptors

**What it is:** a function that sees **every** HTTP request and response. Good for adding headers, logging, auth tokens and global error handling, written once instead of in every call.

**In this app:** `src/app/core/logging.interceptor.ts`, switched on in `app.config.ts` with `provideHttpClient(withInterceptors([loggingInterceptor]))`. It adds an `X-Training-App` header and prints the status and time to the console.
**Show it live:** open the console, reload `/tasks`, and read `[HTTP] GET ... -> 200 (892ms)`. Network tab -> the request -> Headers shows `X-Training-App`.
**Say it like this:** "An interceptor is a **post office stamp** put on every letter that leaves the building."

## @defer

**What it is:** load a **part of a page** only when it is needed (visible, clicked, idle...). It is different from route lazy loading: routes lazy load **whole pages**, `@defer` lazy loads **a block inside a page**.

**In this app:** the bottom of `src/app/lab/lab.html`:
```html
@defer (on viewport) { <app-tips /> }
@placeholder { ...grey box... }
@loading { Loading... }
```
`Tips` is its own file (`tips.ts`) and becomes its own JS chunk.
**Show it live:** Network tab, open `/lab` (no `tips` chunk yet), then scroll so the grey box is visible: the chunk downloads and the tip appears.
**Say it like this:** "`@defer` is **'don't unpack the guest room until the guests arrive'**."

| | `loadComponent` / `loadChildren` | `@defer` |
|---|---|---|
| Lazy loads | a whole page / group of pages | a block inside a page |
| Triggered by | visiting a URL | viewport, click, idle, timer... |

## Signal Forms

Has its own guide with a working demo (a table with dynamic rows): see [11-signal-forms.md](11-signal-forms.md). It is still experimental in Angular, so check the current docs before presenting it.

## Common mistakes
- A guard that returns nothing: always return `true` or `false`.
- Mixing up `@defer` and route lazy loading. Ask: "is it a **page** or a **piece of a page**?"
