import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

import { ModuleRegistry } from 'ag-grid-community'
import { AllEnterpriseModule } from 'ag-grid-enterprise'

const app = createApp(App)

app.use(createPinia())

ModuleRegistry.registerModules([AllEnterpriseModule])

app.mount('#app')
