import { Routes } from '@angular/router';
import { authguardGuard } from './auth/authguard-guard';

export const routes: Routes = [
    {path: '', redirectTo: '/login', pathMatch: 'full'},
    {path: 'login', loadChildren: () => import('./auth/auth-module').then(x => x.AuthModule)},
    {path: 'products', loadChildren: () => import('./products/products-module').then(x => x.ProductsModule), canActivate: [authguardGuard]}
];
