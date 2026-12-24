import './style.css'

const app = document.querySelector<HTMLDivElement>('#app')
if (!app) throw new Error('#app element not found')

app.innerHTML = '<h1>NoteME</h1>'