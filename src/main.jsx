import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

import { Auth0Provider } from "@auth0/auth0-react"

ReactDOM.createRoot(document.getElementById('root')).render(
  <Auth0Provider
    domain="dev-4oon0nq07qt6764w.us.auth0.com"
    clientId="5lx9Tm7dXMnGLoJrwZRA6KpuLjYtZnlV"
    authorizationParams={{
      redirect_uri: window.location.origin + "/home"
    }}
  >
    <App />
  </Auth0Provider>
)
