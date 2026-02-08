import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App' 
import { Provider } from 'react-redux'
import store from "./redux/store"
import { Auth0Provider } from "@auth0/auth0-react";


const root = ReactDOM.createRoot(document.getElementById('root'))

 const domain = import.meta.env.VITE_REACT_APP_AUTH0_DOMAIN
const clientId = import.meta.env.VITE_REACT_APP_AUTH0_CLIENT_ID


root.render(
  <Provider store ={store}>    
    <React.StrictMode>
      <Auth0Provider domain={domain} clientId={clientId} authorizationParams={{
        redirect_uri: window.location.origin,
      }}
      >
        <App /> 
      </Auth0Provider>    
    </React.StrictMode>
  </Provider>
);
