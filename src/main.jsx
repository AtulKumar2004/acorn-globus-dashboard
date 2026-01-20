import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { FluentProvider, webLightTheme, Text } from '@fluentui/react-components';
import { BrowserRouter } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
  <FluentProvider theme={webLightTheme}>
    <StrictMode>
      <BrowserRouter>
      <App />
      </BrowserRouter>
    </StrictMode>
  </FluentProvider>,
)
