import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ApiService } from '../../services/api.service';
import { Course } from '../../models/models';

@Component({
  selector: 'app-enrollment-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatIconModule,
    MatInputModule, MatFormFieldModule, MatCardModule, MatSelectModule, MatSnackBarModule],
  templateUrl: './enrollment-form.component.html',
  styleUrls: ['./enrollment-form.component.scss']
})
export class EnrollmentFormComponent implements OnInit {
  courses: Course[] = [];
  filteredCourses: Course[] = [];
  form: FormGroup;
  success = false;
  errorMsg = '';
  semesters = ['Fall 2024', 'Spring 2025', 'Summer 2025', 'Fall 2025', 'Spring 2026'];

  constructor(private api: ApiService, private fb: FormBuilder, private snack: MatSnackBar) {
    this.form = this.fb.group({
      studentName: ['', [Validators.required, Validators.minLength(2)]],
      semester: ['', Validators.required],
      courseId: [null, Validators.required]
    });
  }

  ngOnInit() {
    this.api.getCourses().subscribe(c => {
      this.courses = c;
      this.filteredCourses = c;
    });

    this.form.get('semester')?.valueChanges.subscribe(sem => {
      this.filteredCourses = this.courses;
      this.form.get('courseId')?.reset();
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.errorMsg = '';
    this.api.createEnrollment(this.form.value).subscribe({
      next: () => {
        this.success = true;
        this.snack.open('✅ Enrolled successfully! SMS notification sent.', 'Close', { duration: 4000 });
        this.form.reset();
        setTimeout(() => this.success = false, 3000);
      },
      error: (err) => {
        this.errorMsg = err.error?.message || 'Enrollment failed. Please try again.';
      }
    });
  }

  getAvailableSeats(course: Course): string {
    const available = course.capacity - (course.enrollmentCount || 0);
    if (available <= 0) return '(Full)';
    return `(${available} seats left)`;
  }

  isFull(course: Course): boolean {
    return (course.enrollmentCount || 0) >= course.capacity;
  }
}
