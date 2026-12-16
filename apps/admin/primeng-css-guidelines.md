# PrimeNG CSS Guidelines for Admin App

## Overview
This document provides guidelines for maximizing PrimeNG CSS styles and minimizing custom CSS in the admin app, ensuring consistency with the PrimeNG Aura theme. The goal is to maintain a unified visual language while reducing technical debt and avoiding style conflicts.

Recent refactor: Login page migrated from custom flexbox CSS to `p-card`, demonstrating the pattern we want to follow for all admin components.

---

## 1. CSS Styling Guidelines (Priority: PrimeNG CSS over Custom CSS)

### Principle 1: Use PrimeNG Built-in theming first
- Always check if a PrimeNG component provides the desired styling via its `style` or `styleClass` props before writing custom CSS.
- PrimeNG components in version 21.x support CSS custom properties (var--*) that integrate with the Aura theme out-of-the-box.

### Principle 2: Leverage CSS Custom Properties (var--*)
- The admin app defines CSS custom properties in `src/theme/theme.css`:
  ```css
  :root {
    --color-primary: #2563eb;
    --color-primary-light: #dbeafe;
    --color-danger: #dc2626;
    --color-success: #16a34a;
    --color-warning: #ca8a04;
    --color-info: #0891b2;
    --color-surface: #ffffff;
    --color-surface-secondary: #f8fafc;
    --color-text: #0f172a;
    --color-text-secondary: #475569;
    --color-text-muted: #64748b;
    --color-border: #e2e8f0;
    --shadow-default: 0 4px 6px -1px rgb(0 0 0 / 0.1);
    --spacing-xs: 0.25rem;
    --spacing-sm: 0.5rem;
    --spacing-md: 1rem;
    --spacing-lg: 1.5rem;
    --spacing-xl: 2rem;
    --font-size-xs: 0.75rem;
    --font-size-sm: 0.875rem;
    --font-size-base: 1rem;
    --font-size-lg: 1.125rem;
    --font-size-xl: 1.25rem;
    --font-size-2xl: 1.5rem;
    --font-weight-normal: 400;
    --font-weight-medium: 500;
    --font-weight-semibold: 600;
    --font-weight-bold: 700;
    --font-family: 'Inter', 'Hind Siliguri', system-ui, sans-serif;
  }
  ```
- Always use these existing variables instead of introducing new custom properties unless absolutely necessary.
- When custom properties are needed, prefix them with `--` and document them in this guidelines file.

### Principle 3: Avoid redundant custom CSS for component styling
- If a PrimeNG component already applies the desired styling via Aura theme, **do not** override it with custom CSS.
- Example from `login.component.scss`:
  > /* PrimeNG p-card integrates with Aura theme via CSS custom properties */
  > /* No custom card styling needed - p-card uses aura theme */

### Principle 4: Use `styleClass` prop for component customization
- When minor styling adjustments are needed, use the `styleClass` prop on PrimeNG components rather than writing global CSS.
- Example:
  ```html
  <p-card styleClass="my-custom-card">
    ...
  </p-card>
  ```

### Principle 5: Component encapsulation
- Scope CSS to component files (`.component.scss`) to avoid leakage.
- Use `::ng-deep` sparingly and only when targeting PrimeNG internal elements is unavoidable.
- Prefer prop-based theming over global CSS overrides.

### Principle 6: Dark mode support
- Ensure custom CSS respects the `html.dark` selector which overrides CSS custom properties for dark mode.
- Test components in both light and dark modes.
- The `theme.css` already provides dark mode overrides for all color variables.

---

## 2. Checklist: PrimeNG vs Custom CSS

| Situation | Use PrimeNG | Use Custom CSS |
|-----------|-------------|----------------|
| **Layout (grid, flex, spacing)** | `p-grid`, `p-column`, `p-row` with `span` props | Custom flexbox utilities (`.flex`, `.grid`) |
| **Card components** | `p-card`, `p-panel`, `p-dialog` | Custom `.card`, `.login-card` containers |
| **Typography/Color** | PrimeNG text/color props, CSS custom properties (`var--*`) | Redundant color/fonts duplicating Aura vars |
| **Inputs/Forms** | `p-inputtext`, `p-password`, `p-select`, `p-checkbox` with theme props | Custom input styles that replicate PrimeNG borders/radii |
| **Buttons** | `p-button` with `type`, `severity`, `height` props | Custom `.btn` styles |
| **Data display** | `p-table`, `p-data-table`, `p-list`, `p-tree` | Custom table grid layouts |
| **Feedback/messages** | `p-toast`, `p-confirmDialog`, `p-message` | Custom alert/notification styles |
| **Icons** | `primeicons` CSS class | Custom font/icon sets |
| **Responsive design** | `p-responsive` directive | Custom `@media` queries for layout breaks |
| **Spacing/margins** | PrimeNG spacing props (`p-1`, `p-mb-3`) or CSS custom properties (`var(--spacing-md)`) | Custom margin/padding utilities |

**Rule of thumb:** If a PrimeNG component exists for the UI pattern you need, use it. Only add custom CSS when PrimeNG lacks the required functionality or when the Aura theme doesn't provide the specific visual design required (document the reason).

---

## 3. PrimeNG Components Replacing Common Custom CSS Patterns

| Custom CSS Pattern | PrimeNG Replacement | Notes |
|-------------------|---------------------|-------|
| `.login-card` / custom card div | `<p-card>` | The login component already uses this. `p-card` fully integrates with Aura theme via CSS custom properties. |
| Custom `.flex` container | `<p-grid>` with `p-col` | `p-grid` handles responsive column layout with `span` prop. |
| Custom `.grid` layout | `<p-row>` + `<p-col>` | Use `span={12}` for full width, `span={6}` for half, etc. |
| `.input-field` / custom input wrapper | `<p-inputtext>`, `<p-password>` | Use `styleClass` for additional classes if needed, but avoid redundant border/radius CSS. |
| `.form-label` custom styling | PrimeNG `label` inside `p-inputtext` or use `floatLabel="true"` | If custom label styling is needed, use `styleClass` on the input. |
| `.button-primary` / custom button | `<p-button severity="primary">` | `severity` prop handles primary/secondary/warning/info styling automatically. |
| `.card-header` / `.card-body` custom classes | `<p-card header>` / `<p-card body>` using `p-header`/`p-template` | `p-card` supports header/body template slots. |
| Custom table `.table` styling | `<p-data-table>` with `metaKeySelection` and column templates | `p-data-table` provides sorted/striped/highlighted row styling via Aura. |
| `.notification` / custom toast | `<p-toast>` / `<p-message>` | Use `life` and `style` props for positioning/size adjustments. |
| `.panel` / accordion custom | `<p-accordion>` / `<p-panel>` | Built-in toggle, header styling, and closure effects. |
| `.dialog` / modal custom | `<p-dialog>` | Full modal implementation with header/body/footer templates and responsive sizing. |
| `.badge` / status color | `<p-badge>` / `<p-statusBadge>` | PrimeNG badge component with `severity` prop for color mapping. |
| Custom `.avatar` styling | `<p-avatar>` | Built-in with initial letter support and size/color props. |

---

## 4. Rules for When to Add Custom CSS vs Use PrimeNG Built-in Styling

### ✅ ADD Custom CSS When:
1. **Unique business design requirements** - The Aura theme doesn't provide the specific visual design required for a feature, and there's no `styleClass` or prop workaround.
2. **Component extension** - Extending a PrimeNG component's default behavior (e.g., custom animation, additional template slot).
3. **Cross-cutting concern** - Styles that apply globally outside of PrimeNG components (layout, base typography, etc. - these are already in `theme.css`).
4. **Third-party integration** - Non-PrimeNG UI elements that need styling to match the app.
5. **Bug fix in PrimeNG** - A PrimeNG component has a styling bug that has been reported and not yet fixed; add a targeted override with documentation.

### ❌ AVOID Custom CSS When:
1. **Redundant border/radius/color** - The Aura theme already provides these via CSS custom properties (e.g., `var(--color-border)`, `var(--radius-md)`).
2. **Layout only** - Use `p-grid`, `p-row`, `p-col`, or Flexbox utilities that don't override PrimeNG styles.
3. **Simple theming** - Changing `background-color`, `color`, or `border` to an Aura-compatible value using `var(--*)`.
4. **State styling** - `:focus`, `:hover`, `:active`, `:invalid` states on inputs/buttons - PrimeNG already provides these via Aura.
5. **Responsive behavior** - Use `p-responsive` directive or PrimeNG responsive props.

### 📋 Decision Process:
1. Check if a PrimeNG component exists for the UI pattern.
2. Check if the component's `styleClass` prop or CSS props can achieve the desired look.
3. Check if CSS custom properties from `theme.css` can be used.
4. Only after steps 1-3, add minimal, well-documented custom CSS.
5. Add an entry to the checklist table in this document documenting the exception.

---

## 5. Current State: Login Component Reference

### `login.component.ts`
```typescript
import { Component, DestroyRef, inject, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { AuthService } from '../auth.service';
import { CardModule } from 'primeng/card';
import { finalize } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NotificationService } from '../../core/notifications/notification.service';
import { isGlobalHttpError, extractErrorMessage } from '../../core/notifications/notification-messages';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, TranslocoPipe, CardModule],
  template: `
    <div class="p-page">
      <p-card>
        <ng-template p-header>
          <h2>{{ 'auth.loginTitle' | transloco }}</h2>
        </ng-template>

        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="email" class="form-label">
              {{ 'auth.email' | transloco }}
            </label>
            <input ... />
            ...
          </div>
          <div class="form-group">
            <label for="password" class="form-label">
              {{ 'auth.password' | transloco }}
            </label>
            <input ... />
            ...
          </div>
          <button type="submit" class="login-button">
            ...
          </button>
        </form>

        <ng-template p-footer>
          <p>{{ 'auth.forgotPassword' | transloco }}</p>
        </ng-template>
      </p-card>
    </div>
  `,
})
export class LoginComponent { ... }
```

### `login.component.scss`
```scss
/* Login page - PrimeNG p-card layout */
@use "@primeuix/themes/aura" as aura;

/* Form structure */
.form-group { margin-bottom: 1.25rem; }
.form-label { display: block; margin-bottom: 0.5rem; font-size: 0.875rem; font-weight: 500; color: var(--color-on-surface-variant, #6b7280); }

/* Input fields - themed with CSS custom properties from Aura */
input[type='email'],
input[type='password'] {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 1px solid var(--color-border, #d1d5db);
  border-radius: var(--radius-md, 6px);
  background: var(--color-background, #ffffff);
  color: var(--color-on-surface, #111827);
  transition: border-color 0.2s, box-shadow 0.2s;
}

input[type='email']:focus,
input[type='password']:focus {
  outline: none;
  border-color: var(--color-primary, #3b82f6);
  box-shadow: 0 0 0 3px var(--color-primary-light, #eff6ff);
}

input[type='email']:invalid:focus,
input[type='password']:invalid:focus {
  border-color: var(--color-danger, #ef4444);
}

/* Error text */
.error-text { margin-top: 0.25rem; font-size: 0.75rem; color: var(--color-danger, #ef4444); }

/* PrimeNG p-card integrates with Aura theme via CSS custom properties */
/* No custom card styling needed - p-card uses aura theme */
```

### Key Observations:
1. **✅ Good**: The SCSS already uses CSS custom properties from the Aura theme (`var(--color-border)`, `var(--color-primary)`, etc.)
2. **✅ Good**: No custom card styling - `p-card` uses aura theme
3. **⚠️ Note**: `.form-group`, `.form-label`, and `.error-text` classes are custom. Consider whether these could be replaced by PrimeNG form components (`p-inputtext`, `p-message`) or if they're acceptable as form layout helpers.
4. **⚠️ Note**: `.login-button` class on the button element - consider replacing with `<p-button>` component.
5. **✅ Good**: The `@use "@primeuix/themes/aura" as aura;` at the top shows proper integration with the Aura theme.

### Recommended Login Component Improvements:
1. Replace `input[type='email']` and `input[type='password']` with `<p-inputtext>` and `<p-password>` components
2. Replace `.login-button` with `<p-button>` component
3. Replace `.form-label` and `.form-group` classes with PrimeNG form labeling
4. Keep minimal custom CSS that uses `var(--*)` variables (already done correctly)

---

## 6. Migration Checklist for Existing Components

When reviewing or refactoring existing components, use this checklist:

- [ ] Check if a PrimeNG component exists for the UI pattern
- [ ] Verify the component integrates with Aura theme via CSS custom properties
- [ ] Use `styleClass` prop for any needed adjustments instead of global CSS
- [ ] Replace custom layout divs (`div.flex`, `div.grid`) with `p-grid`/`p-row`/`p-col`
- [ ] Replace custom card/panel divs with `p-card`/`p-panel`
- [ ] Replace custom inputs with `p-inputtext`, `p-password`, `p-select`, etc.
- [ ] Replace custom buttons with `p-button` using `severity` prop
- [ ] Replace custom tables with `p-data-table`
- [ ] Replace custom modals/dialogs with `p-dialog`
- [ ] Replace custom toasts/messages with `p-toast`/`p-message`
- [ ] Replace custom badges with `p-badge` using `severity` prop
- [ ] Replace custom avatars with `p-avatar`
- [ ] Use CSS custom properties (`var(--*)`) from `theme.css` instead of hardcoded values
- [ ] Test in both light and dark modes (`html.dark` overrides)
- [ ] Document any remaining custom CSS with a comment explaining why PrimeNG wasn't used

---
*Last reviewed: 2026-12-16*
*Maintainer: Admin App Team*
*Related: `src/theme/theme.css`, `apps/admin/src/auth/login/login.component.*`