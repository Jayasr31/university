import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ApiService } from '../../services/api.service';
import { Course, Professor } from '../../models/models';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatTableModule, MatButtonModule,
    MatIconModule, MatInputModule, MatFormFieldModule, MatCardModule,
    MatSelectModule, MatChipsModule, MatSnackBarModule],
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.scss']
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  professors: Professor[] = [];
  displayedColumns = ['title', 'credits', 'professor', 'enrollment', 'actions'];
  form: FormGroup;
  editingId: number | null = null;
  showForm = false;

  constructor(private api: ApiService, private fb: FormBuilder, private snack: MatSnackBar) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      credits: [3, [Validators.required, Validators.min(1), Validators.max(6)]],
      capacity: [30, [Validators.required, Validators.min(1)]],
      professorId: [null, Validators.required]
    });
  }

  ngOnInit() { this.load(); this.api.getProfessors().subscribe(p => this.professors = p); }

  load() { this.api.getCourses().subscribe(d => this.courses = d); }

  openAdd() { this.editingId = null; this.form.reset({ credits: 3, capacity: 30 }); this.showForm = true; }

  openEdit(c: Course) {
    this.editingId = c.courseId!;
    this.form.patchValue(c);
    this.showForm = true;
  }

  save() {
    if (this.form.invalid) return;
    const val = this.form.value as Course;
    if (this.editingId) {
      val.courseId = this.editingId;
      this.api.updateCourse(this.editingId, val).subscribe(() => {
        this.snack.open('Course updated!', 'Close', { duration: 3000 });
        this.load(); this.showForm = false;
      });
    } else {
      this.api.createCourse(val).subscribe(() => {
        this.snack.open('Course added!', 'Close', { duration: 3000 });
        this.load(); this.showForm = false;
      });
    }
  }

  delete(id: number) {
    if (!confirm('Delete this course?')) return;
    this.api.deleteCourse(id).subscribe(() => {
      this.snack.open('Course deleted.', 'Close', { duration: 3000 });
      this.load();
    });
  }

  getCapacityColor(course: Course): string {
    const ratio = (course.enrollmentCount || 0) / course.capacity;
    if (ratio >= 1) return 'warn';
    if (ratio >= 0.8) return 'accent';
    return 'primary';
  }
}
