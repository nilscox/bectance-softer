import { RouterProvider, createRouter } from '@tanstack/react-router';
import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';

import { configureSofterStore } from '@softer-components/redux-adapter';

import { routeTree } from './route-tree.gen';

import { Provider } from 'react-redux';
import './styles.css';

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

const store = configureSofterStore({});

const router = createRouter({
  routeTree,
  context: {
    store,
  },
});

const rootElement = document.getElementById('root')!;
const root = ReactDOM.createRoot(rootElement);

root.render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
