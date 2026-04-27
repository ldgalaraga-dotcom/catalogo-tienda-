import { createVuetify } from 'vuetify'
import { md3 } from 'vuetify/blueprints'
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

export default defineNuxtPlugin((app) => {
  const vuetify = createVuetify({
    blueprint: md3,
    theme: {
      defaultTheme: 'aureaVolt',
      themes: {
        aureaVolt: {
          dark: false,
          colors: {
            // Azul oscuro principal
            primary:        '#0B1F3A',
            'primary-light': '#132B52',
            'primary-dark':  '#060F1D',
            // Dorado
            secondary:      '#C9A84C',
            'secondary-light': '#E2C26C',
            'secondary-dark':  '#9A7530',
            // Acento dorado vivo
            accent:         '#D4AF37',
            // Estados
            success:        '#2E7D32',
            warning:        '#C9A84C',
            error:          '#C62828',
            info:           '#1565C0',
            // Superficies
            background:     '#F4F2EE',
            surface:        '#FFFFFF',
            'surface-variant': '#EDE9E0',
            'on-primary':   '#D4AF37',
            'on-secondary': '#0B1F3A',
          },
        },
      },
    },
    icons: {
      defaultSet: 'mdi',
    },
  })
  app.vueApp.use(vuetify)
})
