import { Component, input, output } from '@angular/core';

import { TranslocoPipe } from '@jsverse/transloco';

export interface DataTableColumn {
  key: string;
  label: string;
  format?: (value: unknown) => string;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [TranslocoPipe],
  template: `
    <div >
      @if (status() === 'loading') {
        <div >
          <div
            class="page"
          ></div>
          <p >
            {{ 'common.loading' | transloco }}
          </p>
        </div>
      } @else if (status() === 'empty') {
        <div >
          <p >{{ emptyMessage | transloco }}</p>
        </div>
      } @else if (status() === 'error') {
        <div >
          <p >
            {{ 'dashboard.widgetError' | transloco }}
          </p>
          <button
            (click)="retry.emit()"
            
          >
            {{ 'dashboard.widgetRetry' | transloco }}
          </button>
        </div>
      } @else {
        <table >
          <thead>
            <tr>
              @for (column of columns(); track column.key) {
                <th
                  
                >
                  {{ column.label | transloco }}
                </th>
              }
            </tr>
          </thead>
          <tbody >
            @for (row of data(); track row.id) {
              <tr >
                @for (column of columns(); track column.key) {
                  <td >
                    {{ formatValue(column, row) }}
                  </td>
                }
              </tr>
            }
          </tbody>
        </table>
      }
    </div>
  `,
})
export class DataTableComponent<T = unknown> {
  readonly columns = input.required<DataTableColumn[]>();
  readonly data = input.required<T[]>();
  readonly status = input<'loading' | 'ready' | 'empty' | 'error'>('ready');
  readonly emptyMessage = input<string>('common.table.empty');

  readonly retry = output<void>();

  formatValue(column: DataTableColumn, row: T): string {
    const value = (row as Record<string, unknown>)[column.key];
    if (column.format) {
      return column.format(value);
    }
    return String(value ?? '');
  }
}
