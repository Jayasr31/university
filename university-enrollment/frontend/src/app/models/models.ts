export interface Professor {
  professorId?: number;
  name: string;
  department: string;
  courses?: Course[];
}

export interface Course {
  courseId?: number;
  title: string;
  credits: number;
  capacity: number;
  professorId: number;
  professorName?: string;
  enrollmentCount?: number;
}

export interface Enrollment {
  enrollmentId?: number;
  studentName: string;
  courseId: number;
  courseTitle?: string;
  semester: string;
  enrolledAt?: string;
}

export interface CourseStats {
  courseId: number;
  title: string;
  capacity: number;
  enrolled: number;
  available: number;
  professorName: string;
}
