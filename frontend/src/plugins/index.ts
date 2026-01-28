/**
 * plugins/index.ts
 *
 * Automatically included in `./src/main.ts`
 */

// Plugins
import vuetify from './vuetify'
// import websocket from './websocket'
import router from '../router'
// import gvtApi from './gvtApi'

// Types
import type { App } from 'vue'
// import { settings } from '@/providers/settingProvider'

export function registerPlugins (app: App) {
  app
    .use(vuetify)
    // .use(websocket, { url: `ws://${settings.value.server}/ws`})
    .use(router)
    // .use(gvtApi)
}
