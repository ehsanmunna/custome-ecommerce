import { Component, OnInit } from '@angular/core';

const STORAGE_KEY = 'admin_theme';
type ThemeName = 'light' | 'dark' | 'client-branded';

const THEME_LABELS: Record<ThemeName, string> = {
  light: 'Light',
  dark: 'Dark',
  'client-branded': 'Client',
};

export function applyTheme(theme: ThemeName): void {
  document.documentElement.classList.remove('light', 'dark', 'client-branded');
  document.documentElement.classList.add(theme);
  localStorage.setItem(STORAGE_KEY, theme);
}

export function loadTheme(): ThemeName {
  if (typeof window === 'undefined' || !window.localStorage) return 'light';
  const stored = window.localStorage.getItem(STORAGE_KEY) as ThemeName | null;
  if (stored === 'light' || stored === 'dark' || stored === 'client-branded') {
    return stored;
  }
  return 'light';
}

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  imports: [],
  template: `
    <div class="theme-toggle" role="group" aria-label="Theme">
      @for (theme of themes; track theme) {
        <button
          [attr.aria-pressed]="currentTheme === theme"
          (click)="selectTheme(theme)"
          class="theme-btn"
          [class.active]="currentTheme === theme"
        >
          {{ getThemeLabel(theme) }}
        </button>
      }
    </div>
  `,
})
export class ThemeToggleComponent implements OnInit {
  currentTheme: ThemeName = 'light';
  themes: ThemeName[] = ['light', 'dark', 'client-branded'];
  readonly THEME_LABELS = THEME_LABELS;

  ngOnInit(): void {
    this.currentTheme = loadTheme();
    applyTheme(this.currentTheme);
  }

  selectTheme(theme: ThemeName): void {
    this.currentTheme = theme;
    applyTheme(theme);
  }

  getThemeLabel(theme: ThemeName): string {
    return THEME_LABELS[theme];
  }
}
