import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ProfessorListComponent } from './components/professor-list/professor-list.component';
import { CourseListComponent } from './components/course-list/course-list.component';
import { EnrollmentFormComponent } from './components/enrollment-form/enrollment-form.component';
import { EnrollmentListComponent } from './components/enrollment-list/enrollment-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'professors', component: ProfessorListComponent },
  { path: 'courses', component: CourseListComponent },
  { path: 'enroll', component: EnrollmentFormComponent },
  { path: 'enrollments', component: EnrollmentListComponent },
  { path: '**', redirectTo: 'dashboard' }
];
