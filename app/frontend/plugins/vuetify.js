// Vuetify

// icons
import '@mdi/font/css/materialdesignicons.css';
import { mdi } from 'vuetify/iconsets/mdi';
import '@fortawesome/fontawesome-free/css/all.css';
import { aliases, fa } from 'vuetify/iconsets/fa';

// for vuetify complex component styles
import 'vuetify/styles';
// import '@/styles/main.scss'
import { createVuetify } from 'vuetify';

const lightTheme = {
  dark: false,
  colors: {
    background: '#FFFFFF',
    surface: '#FFFFFF',
    primary: '#6200EE',
    'primary-darken-1': '#3700B3',
    secondary: '#03DAC6',
    'secondary-darken-1': '#018786',
    error: '#B00020',
    info: '#2196F3',
    success: '#4CAF50',
    warning: '#FB8C00',
  },
}

const vuetify = createVuetify({
  // theme: {
  //   defaultTheme: 'lightTheme',
  //   themes: {
  //     lightTheme,
  //   },
  // },
  theme: {
    defaultTheme: 'system',
  },
  icons: {
    defaultSet: 'fa',
    aliases,
    sets: {
      fa,
      mdi
    },
  },
});

export default vuetify;
