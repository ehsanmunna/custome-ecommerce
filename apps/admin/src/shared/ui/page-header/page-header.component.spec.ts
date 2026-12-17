// @vitest-environment jsdom
import '@angular/compiler';
import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';
import { provideRouter } from '@angular/router';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { PageHeaderComponent } from './page-header.component';

TestBed.initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());

@Component({
  standalone: true,
  imports: [PageHeaderComponent],
  template: `
    <app-page-header title="Roles">
      <button type="button" class="projected-action">New role</button>
    </app-page-header>
  `,
})
class HostComponent {
}

describe('PageHeaderComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    });
  });

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('renders the title and projects actions in the header row', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;
    const row = element.querySelector('.page-header-row') as HTMLElement;
    const title = row.querySelector('h1') as HTMLElement;
    const actions = row.querySelector('.page-header-actions') as HTMLElement;

    expect(title.textContent?.trim()).toBe('Roles');
    expect(actions.querySelector('.projected-action')?.textContent?.trim()).toBe('New role');
  });
});
