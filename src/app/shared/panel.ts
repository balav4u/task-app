import { Component } from '@angular/core';

// CONTENT PROJECTION: this box has "holes" (<ng-content>). Whoever uses <app-panel>
// decides what goes inside. Like a picture frame: the frame stays, the picture changes.
@Component({
  selector: 'app-panel',
  template: `
    <section class="rounded-xl border border-slate-2  00 bg-white shadow-sm">
      <header class="flex items-center justify-between border-b border-slate-100 px-5 py-3">
        <!-- only elements marked with panel-title land here -->
        <ng-content select="[panel-title]" />
        <!-- only elements marked with panel-actions land here -->
        <ng-content select="[panel-actions]" />
      </header>
      <div class="p-5">
        <!-- everything else lands here -->
        <ng-content />
      </div>
    </section>
  `,
})
export class Panel { }
