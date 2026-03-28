import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; // ✅ IMPORTANT
import { StudentService } from '../../student.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './login.component.html'
})
export class LoginComponent {

  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router
  ) {

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      id: ['', [Validators.required]]
    });
  }

  onLogin() {

    if (this.loginForm.valid) {

      let email = this.loginForm.value.email;
      let id = this.loginForm.value.id;

      this.studentService.login(email, id).subscribe((res: any) => {

        if (res === "Login Successful") {
          alert("Login Successful");
          this.router.navigate(['/']);
        } else {
          alert("Invalid Email or ID");
        }

      }, (err: any) => {
        console.error(err);
        alert("Error during login");
      });
    } else {
      alert("Please fill all fields correctly");
    }
  }
}