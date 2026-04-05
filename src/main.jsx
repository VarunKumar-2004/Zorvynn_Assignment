import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';
import { CustomThemeProvider } from './theme/ThemeContext.jsx';
import { AppProvider } from './context/AppContext.jsx';

window.addEventListener('error', (e) => {
  const errDiv = document.createElement('div');
  errDiv.style = 'position:fixed;top:100px;left:300px;background:red;color:white;z-index:9999;padding:20px;';
  errDiv.innerText = e.message + '\n' + (e.error?.stack || '');
  document.body.appendChild(errDiv);
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CustomThemeProvider>
      <AppProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AppProvider>
    </CustomThemeProvider>
  </React.StrictMode>
);
