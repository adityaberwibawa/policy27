/* Copyright (c) 2026 Tim Pengembang Policy27. All Rights Reserved. */
import { mount } from 'svelte';
import './app.css';
import App from './App.svelte';

const target = document.getElementById('app');

if (!target) {
  throw new Error('Elemen #app tidak ditemukan.');
}

const app = mount(App, { target });

export default app;
