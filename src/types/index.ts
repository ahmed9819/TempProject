export type UserRole = 'student' | 'faculty';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  instructor: string;
  semester: string;
  credits: number;
  enrollmentStatus: 'active' | 'completed' | 'dropped';
  syllabus?: string;
  materials?: CourseMaterial[];
}

export interface CourseMaterial {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'video' | 'link';
  url: string;
  uploadedAt: Date;
}

export interface Assignment {
  id: string;
  courseId: string;
  courseName: string;
  title: string;
  description: string;
  dueDate: Date;
  totalPoints: number;
  status: 'pending' | 'submitted' | 'graded' | 'overdue';
  submission?: Submission;
  grade?: number;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  submittedAt: Date;
  files: SubmissionFile[];
  feedback?: string;
  grade?: number;
}

export interface SubmissionFile {
  id: string;
  name: string;
  size: number;
  url: string;
}

export interface Grade {
  id: string;
  courseId: string;
  courseName: string;
  courseCode: string;
  assignmentName: string;
  score: number;
  totalPoints: number;
  percentage: number;
  letterGrade: string;
  submittedAt: Date;
  gradedAt: Date;
}

export interface Message {
  id: string;
  from: string;
  fromId: string;
  to: string;
  toId: string;
  subject: string;
  body: string;
  sentAt: Date;
  read: boolean;
}

export interface Announcement {
  id: string;
  courseId?: string;
  courseName?: string;
  title: string;
  content: string;
  author: string;
  postedAt: Date;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
}
