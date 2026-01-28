/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Composables
import { createVuetify } from 'vuetify'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'dark',
  },
  // display: {
  //   thresholds: {
  //     xs: 0,
  //     sm: 600,
  //     md: 960,
  //     lg: 1200,  // Custom LG
  //     xl: 1500,   // Custom XL
  //     xxl: 1920
  //   }
  // }
})
