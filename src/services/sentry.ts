import * as Sentry from '@sentry/react'
import { ExtraErrorData as ExtraErrorDataIntegration } from '@sentry/integrations'
import { getVersion, isProduction } from '../utils'

try {
  Sentry.init({
    dsn: import.meta.env.VITE_SENTRY_DSN,
    debug: false,
    release: getVersion(),
    integrations: [new ExtraErrorDataIntegration({ depth: 3 })],
    sampleRate: 1.0,
  })
} catch (e) {
  console.debug('Sentry init skipped', e)
}

export { Sentry }
