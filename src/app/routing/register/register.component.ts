import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { StudentService } from '../../student.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService
  ) {
    this.registerForm = this.fb.group({
      id: ['', Validators.required],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      course: ['', Validators.required],
      fees: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {

      this.studentService.register(this.registerForm.value).subscribe({
        next: (res: any) => {
          alert('Data Inserted Successfully');
        },
        error: (err: any) => {
          console.error(err);
          alert('Error while inserting');
        }
      });

    } else {
      alert('Please fill all fields correctly');
    }
  }
}