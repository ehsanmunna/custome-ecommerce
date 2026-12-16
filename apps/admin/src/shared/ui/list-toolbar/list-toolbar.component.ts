import { Component } from '@angular/core';

@Component({
  selector: 'app-list-toolbar',
  standalone: true,
  template: `
    <div class="list-toolbar">
      <ng-content />
    </div>
  `,
})
export class ListToolbarComponent {}
