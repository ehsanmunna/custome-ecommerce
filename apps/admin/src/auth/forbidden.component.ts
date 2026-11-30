import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-forbidden',
  standalone: true,
  imports: [RouterLink, TranslocoPipe],
  template: `
    <div >
      <div class="page">
        <p >403</p>
        <h1 >
          {{ 'auth.forbiddenTitle' | transloco }}
        </h1>
        <p >
          {{ 'auth.forbiddenMessage' | transloco }}
        </p>
        <div >
          <a
            routerLink="/dashboard"
            
          >
            {{ 'auth.backToDashboard' | transloco }}
          </a>
          <a
            routerLink="/login"
            
          >
            {{ 'auth.returnToSignIn' | transloco }}
          </a>
        </div>
      </div>
    </div>
  `,
})
export class ForbiddenComponent {}
