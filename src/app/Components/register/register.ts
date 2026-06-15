import { Component } from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { passwordMatchValidator } from '../../Validators/password-match.validator';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  registerForm = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.minLength(5)]),
    email: new FormControl('', [Validators.required, Validators.email, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/)]),
    mobiles: new FormArray([
      new FormControl('', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)])
    ]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl('', [Validators.required])
  }, { validators: passwordMatchValidator }); 


  get fullName() { return this.registerForm.get('fullName'); }
  get email() { return this.registerForm.get('email'); }
  get password() { return this.registerForm.get('password'); }
  get confirmPassword() { return this.registerForm.get('confirmPassword'); }
  get mobiles() { return this.registerForm.get('mobiles') as FormArray; }

  addMobile() {
    this.mobiles.push(new FormControl('', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]));
  }

  removeMobile(index: number) {
    this.mobiles.removeAt(index);
  }

  register() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    
    console.log(this.registerForm.value);
    alert('Registered Successfully');
    this.resetForm();
  }

  resetForm() {
    this.registerForm.reset();
    this.mobiles.clear();
    this.addMobile();
  }
}