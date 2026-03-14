import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ApiService } from '../../services/api.service';
import { Enrollment, Course } from '../../models/models';

@Component({
  selector: 'app-enrollment-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatTableModule, MatButtonModule,
    MatIconModule, MatInputModule, MatFormFieldModule, MatCardModule,
    MatSelectModule, MatSnackBarModule],
  templateUrl: './enrollment-list.component.html',
  styleUrls: ['./enrollment-list.component.scss']
})
export class EnrollmentListComponent implements OnInit {
  enrollments: Enrollment[] = [];
  courses: Course[] = [];
  displayedColumns = ['studentName', 'courseTitle', 'semester', 'enrolledAt', 'actions'];
  filterForm: FormGroup;
  semesters = ['Fall 2024', 'Spring 2025', 'Summer 2025', 'Fall 2025', 'Spring 2026'];

  constructor(private api: ApiService, private fb: FormBuilder, private snack: MatSnackBar) {
    this.filterForm = this.fb.group({ courseId: [null], semester: [''] });
  }

  ngOnInit() {
    this.api.getCourses().subscribe(c => this.courses = c);
    this.load();
  }

  load() {
    const { courseId, semester } = this.filterForm.value;
    this.api.getEnrollments(courseId || undefined, semester || undefined)
      .subscribe(data => this.enrollments = data);
  }

  delete(id: number) {
    if (!confirm('Remove this enrollment?')) return;
    this.api.deleteEnrollment(id).subscribe(() => {
      this.snack.open('Enrollment removed.', 'Close', { duration: 3000 });
      this.load();
    });
  }

  clearFilters() {
    this.filterForm.reset();
    this.load();
  }
}
