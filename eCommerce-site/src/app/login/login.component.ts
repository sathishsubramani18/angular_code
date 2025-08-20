import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule, FormsModule, RouterLink]
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;
  isLoading: boolean = false;
  constructor(private fb: FormBuilder, private router: Router) { }

  ngOnInit(): void {
    console.log("login")
    this.loginForm = this.fb.group({
      username: ['', [
      Validators.required,
      Validators.email
      //Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')
    ]],
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(
            '(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[$@$!%*?&])[A-Za-z\\d$@$!%*?&].{8,}'
          )
        ]
      ]
    });
  }
  isSubmitted = false;
  onSubmit() {
    
    this.isSubmitted = true;
    if (this.loginForm.valid) {
      this.isLoading = true;
      console.log("Login Successful");
      this.router.navigate(['/dashboard']);
      // simulate API call or login process
      setTimeout(() => {
        this.isLoading = false;
        // Handle successful login
      }, 2000);

    }
  }
  passwordVisible: boolean = false;

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }
  get f() {
    return this.loginForm.controls;
  }

}
