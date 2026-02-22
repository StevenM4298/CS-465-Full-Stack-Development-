import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from "@angular/forms";
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';
import { User } from '../models/user';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  public formError: string = '';
  submitted = false;
  credentials = {
    name: '',
    email: '',
    password: ''
  }

  constructor(
    private router: Router,
    private authenticationService: Authentication
    ) { }
    ngOnInit(): void {
  }


  public onLoginSubmit(): void {
    this.formError = '';
    if (!this.credentials.email || !this.credentials.password || !this.credentials.name){
      this.formError = 'All fields are required, please try again';
    } else {
      this.doLogin();
    }
}

  private doLogin(): void {
    let newUser = {
      name: this.credentials.name,
      email: this.credentials.email
    } as User;
// console.log('LoginComponent::doLogin');
// console.log(this.credentials);
  this.authenticationService.login(newUser,
    this.credentials.password);
  
    const checkInterval = setInterval(() => {
    if (this.authenticationService.isLoggedIn()) {
      console.log('Login successful');
      clearInterval(checkInterval); 
      this.router.navigate(['']);    
    }
  }, 200);

  
// console.log('Router::Direct');
  setTimeout(() => {
    clearInterval(checkInterval);
    if (!this.authenticationService.isLoggedIn()) {
      this.formError = 'Failed login';
    }
  }, 5000);
  }
}
