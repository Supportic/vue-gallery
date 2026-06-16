import { createApp } from 'vue';

// import vuetify from '../plugins/vuetify.js';
import { registerPlugins } from '../plugins'

// Components
import App from './App.vue'

// Styles
import 'unfonts.css'
import '@styles/main.scss';

const app = createApp(App)

registerPlugins(app)

app.mount('#app')
