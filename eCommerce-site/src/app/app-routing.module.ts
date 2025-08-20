// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegistrationComponent } from './registration/registration.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RegisterProductComponent } from './register-product/register-product.component';


const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' }, // Default route
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then(m => m.LoginModule)
  },
  {
    path: 'registration', component:RegistrationComponent,
    //loadChildren: () => import('./registration/registration.module').then(m => m.RegistrationModule)
  },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'register-product', component: RegisterProductComponent },
  // Add more routes as needed
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule] // Export RouterModule so it can be used in other modules
})
export class AppRoutingModule { }
