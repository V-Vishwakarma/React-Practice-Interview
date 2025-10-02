import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


import { Provider } from 'react-redux'
import { store } from './redux/Store.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* we use provider so that entire application can use the redux toolkit */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
