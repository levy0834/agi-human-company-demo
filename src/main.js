import { mountApp } from './ui/app.js';

const root = document.querySelector('#app');

if (!root) {
  throw new Error('App root not found');
}

mountApp(root);
