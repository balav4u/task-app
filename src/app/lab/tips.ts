import { Component } from '@angular/core';

// This component is wrapped in @defer inside lab.html, so its code is only
// downloaded when the user scrolls it into view.
@Component({
  selector: 'app-tips',
  template: `
    <div class="rounded-lg bg-indigo-50 p-4 text-indigo-900">
      <p class="font-medium">Tip: I was loaded lazily!</p>
      <p class="text-sm">Open the Network tab - a new JS file appeared when this box showed up.</p>
    </div>
  `,
})
export class Tips {}
