import * as React from 'react';
import axios from 'axios';
import { createRoot } from "react-dom/client";
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@emotion/react';
import theme from './assets/styles/theme.js';
import { CssBaseline } from '@mui/material';

// components
import App from './App.jsx';
import './index.css';

// redux
import { Provider } from 'react-redux';
import store from './redux/store';
import { getOptionsData } from './redux/birds/actions/fetchOptions.js';
import { saveOptions } from './redux/birds/slices/FilterSlice.js';
import { getOptionsDataP } from './redux/paisaje/actionsP/fetchOptionsLand.js';
import { saveOptionsP } from './redux/paisaje/slicesP/LandscapeSlice.js';
import { getAllCustomizes } from './redux/settings/actions/Custom.js';
import { getOptionsDataM } from './redux/mamiferos/actions/fetchOptions.js';
import { saveOptionsM } from './redux/mamiferos/slices/FilterSlice.js';
import { getOptionsDataR } from './redux/reptiles/actions/fetchOptions.js';
import { saveOptionsR } from './redux/reptiles/slices/FilterSlice.js';
import { getOptionsDataI } from './redux/insectos/actions/fetchOptions.js';
import { saveOptionsI } from './redux/insectos/slices/FilterSlice.js';
import { getOptionsDataPe } from './redux/peces/actions/fetchOptions.js';
import { saveOptionsPe } from './redux/peces/slices/FilterSlice.js';

import { checkForNewVersion } from './utils/versionChecker.js';


// =====================================================
// COMPROBAR SI EXISTE UNA NUEVA VERSIÓN
// =====================================================

const checkVersion = async () => {
  const hasNewVersion = await checkForNewVersion();

  if (hasNewVersion) {
    window.location.reload();
  }
};

checkVersion();

// Comprobar nuevamente cada 5 minutos
const versionInterval = setInterval(checkVersion, 5 * 60 * 1000);


// =====================================================
// CONFIGURACIÓN AXIOS
// =====================================================

// const api = 'https://api.lasavesquepasaronpormisojos.com/';
const api = 'http://localhost:3001/';
axios.defaults.baseURL = api;


// =====================================================
// CARGA INICIAL DE REDUX
// =====================================================

store.dispatch(getOptionsData());
store.dispatch(saveOptions());
store.dispatch(getAllCustomizes());

store.dispatch(getOptionsDataP());
store.dispatch(saveOptionsP());

store.dispatch(getOptionsDataM());
store.dispatch(saveOptionsM());

store.dispatch(getOptionsDataR());
store.dispatch(saveOptionsR());

store.dispatch(getOptionsDataI());
store.dispatch(saveOptionsI());

store.dispatch(getOptionsDataPe());
store.dispatch(saveOptionsPe());


// =====================================================
// MONTAR REACT
// =====================================================

const root = createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    </ThemeProvider>
  </React.StrictMode>
);