// src/app/login/login.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RegistrationComponent } from './registration.component';

@NgModule({
  declarations: [RegistrationComponent],  // Declare LoginComponent here
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  exports: [RegistrationComponent]  // Export if you want to use it outside this module
})

export class RegistrationModule { }
