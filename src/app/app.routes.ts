import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  {
    path: 'courses',
    loadChildren: () => import('./courses/courses-module').then((m) => m.CoursesModule),
  },
  { path: '**', component: NotFound }
];


// {
//   path: 'courses',
//   loadChildren: () =>
//     import('./courses/courses-routing.module').then(m => m.CoursesRoutingModule),
//   canActivate: [authGuard]
// }