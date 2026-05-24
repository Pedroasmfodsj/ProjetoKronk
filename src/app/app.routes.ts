import { Routes } from '@angular/router';

import { ProdutosComponent } from './produtos/produtos.component';
import { LoginComponent } from './login/login.component';
import { AdminComponent } from './admin/admin.component';

export const routes: Routes = [

  {
    path: '',
    component: ProdutosComponent
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'admin',
    component: AdminComponent
  }

];