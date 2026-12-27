import { Routes } from '@angular/router';

import { Erro } from './pages/erro/erro';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', title: 'Link In Bio - Messias Lima', component: Home },
  { path: 'erro', title: 'Em construção — Messias Lima', component: Erro },
];
