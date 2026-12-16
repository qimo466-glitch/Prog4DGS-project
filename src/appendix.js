import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import '@/assets/font/font.css'
import AppendixApp from './AppendixApp.vue'

const app = createApp(AppendixApp)

app.use(ElementPlus)
app.mount('#app')
