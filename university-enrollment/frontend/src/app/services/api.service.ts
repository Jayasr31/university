import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Professor, Course, Enrollment, CourseStats } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  // Professors
  getProfessors(): Observable<Professor[]> {
    return this.http.get<Professor[]>(`${this.baseUrl}/professors`);
  }
  createProfessor(p: Professor): Observable<Professor> {
    return this.http.post<Professor>(`${this.baseUrl}/professors`, p);
  }
  updateProfessor(id: number, p: Professor): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/professors/${id}`, p);
  }
  deleteProfessor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/professors/${id}`);
  }

  // Courses
  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(`${this.baseUrl}/courses`);
  }
  createCourse(c: Course): Observable<Course> {
    return this.http.post<Course>(`${this.baseUrl}/courses`, c);
  }
  updateCourse(id: number, c: Course): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/courses/${id}`, c);
  }
  deleteCourse(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/courses/${id}`);
  }

  // Enrollments
  getEnrollments(courseId?: number, semester?: string): Observable<Enrollment[]> {
    let params = new HttpParams();
    if (courseId) params = params.set('courseId', courseId);
    if (semester) params = params.set('semester', semester);
    return this.http.get<Enrollment[]>(`${this.baseUrl}/enrollments`, { params });
  }
  createEnrollment(e: Enrollment): Observable<Enrollment> {
    return this.http.post<Enrollment>(`${this.baseUrl}/enrollments`, e);
  }
  deleteEnrollment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/enrollments/${id}`);
  }
  getStats(): Observable<CourseStats[]> {
    return this.http.get<CourseStats[]>(`${this.baseUrl}/enrollments/stats`);
  }
}
