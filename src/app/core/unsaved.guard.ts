import { CanDeactivateFn } from '@angular/router';

// Any page that wants this protection just has to say "do I have unsaved changes?"
export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

// GUARD: a function the router asks before leaving a page. Return false = stay on the page.
export const unsavedGuard: CanDeactivateFn<HasUnsavedChanges> = (page) => {
  if (page.hasUnsavedChanges()) {
    return confirm('You have unsaved text. Leave this page anyway?');
  }
  return true;
};
