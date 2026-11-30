import { inject, provideAppInitializer, type EnvironmentProviders } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ClientConfigService } from '../config/client-config.service';
import { buildPalette } from './palette';

/**
 * Applies the client-specific primary color after configuration loads.
 */
export function provideClientTheme(): EnvironmentProviders {
  return provideAppInitializer(async () => {
    const clientConfig = inject(ClientConfigService);
    const document = inject(DOCUMENT);
    const config = await clientConfig.load();
    const palette = buildPalette(config.primaryColor);
    document.documentElement.style.setProperty('--color-primary', palette[500]);
  });
}
