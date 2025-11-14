import { User, Course, Assignment, Grade, Message, Announcement } from '@/types';

// Mock current user
export const mockUser: User = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex.johnson@university.edu',
  role: 'student',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
};

// Mock courses
export const mockCourses: Course[] = [
  {
    id: '1',
    code: 'CS 301',
    name: 'Data Structures & Algorithms',
    instructor: 'Dr. Sarah Mitchell',
    semester: 'Fall 2024',
    credits: 4,
    enrollmentStatus: 'active',
    syllabus: 'Course syllabus content...',
    materials: [
      { id: '1', name: 'Lecture 1 - Introduction.pdf', type: 'pdf', url: '#', uploadedAt: new Date('2024-01-15') },
      { id: '2', name: 'Assignment Guidelines.pdf', type: 'pdf', url: '#', uploadedAt: new Date('2024-01-16') }
    ]
  },
  {
    id: '2',
    code: 'MATH 205',
    name: 'Linear Algebra',
    instructor: 'Prof. James Chen',
    semester: 'Fall 2024',
    credits: 3,
    enrollmentStatus: 'active',
    materials: []
  },
  {
    id: '3',
    code: 'ENG 102',
    name: 'Technical Writing',
    instructor: 'Dr. Emily Rodriguez',
    semester: 'Fall 2024',
    credits: 3,
    enrollmentStatus: 'active',
    materials: []
  },
  {
    id: '4',
    code: 'PHYS 201',
    name: 'Physics II',
    instructor: 'Dr. Michael Brown',
    semester: 'Fall 2024',
    credits: 4,
    enrollmentStatus: 'active',
    materials: []
  }
];

// Mock assignments
export const mockAssignments: Assignment[] = [
  {
    id: '1',
    courseId: '1',
    courseName: 'Data Structures & Algorithms',
    title: 'Binary Search Tree Implementation',
    description: 'Implement a balanced binary search tree with insert, delete, and search operations.',
    dueDate: new Date('2024-02-15'),
    totalPoints: 100,
    status: 'pending'
  },
  {
    id: '2',
    courseId: '2',
    courseName: 'Linear Algebra',
    title: 'Matrix Operations Problem Set',
    description: 'Complete problems 1-20 from Chapter 3.',
    dueDate: new Date('2024-02-10'),
    totalPoints: 50,
    status: 'submitted',
    submission: {
      id: 's1',
      assignmentId: '2',
      studentId: '1',
      submittedAt: new Date('2024-02-08'),
      files: [{ id: 'f1', name: 'homework.pdf', size: 245000, url: '#' }]
    }
  },
  {
    id: '3',
    courseId: '3',
    courseName: 'Technical Writing',
    title: 'Research Paper Draft',
    description: 'Submit first draft of your research paper (minimum 2000 words).',
    dueDate: new Date('2024-02-20'),
    totalPoints: 150,
    status: 'pending'
  },
  {
    id: '4',
    courseId: '1',
    courseName: 'Data Structures & Algorithms',
    title: 'Algorithm Analysis Quiz',
    description: 'Online quiz covering Big O notation and complexity analysis.',
    dueDate: new Date('2024-02-05'),
    totalPoints: 50,
    status: 'graded',
    grade: 45
  }
];

// Mock grades
export const mockGrades: Grade[] = [
  {
    id: '1',
    courseId: '1',
    courseName: 'Data Structures & Algorithms',
    courseCode: 'CS 301',
    assignmentName: 'Midterm Exam',
    score: 88,
    totalPoints: 100,
    percentage: 88,
    letterGrade: 'B+',
    submittedAt: new Date('2024-01-25'),
    gradedAt: new Date('2024-01-28')
  },
  {
    id: '2',
    courseId: '2',
    courseName: 'Linear Algebra',
    courseCode: 'MATH 205',
    assignmentName: 'Quiz 1',
    score: 18,
    totalPoints: 20,
    percentage: 90,
    letterGrade: 'A-',
    submittedAt: new Date('2024-01-20'),
    gradedAt: new Date('2024-01-22')
  },
  {
    id: '3',
    courseId: '3',
    courseName: 'Technical Writing',
    courseCode: 'ENG 102',
    assignmentName: 'Essay 1',
    score: 92,
    totalPoints: 100,
    percentage: 92,
    letterGrade: 'A',
    submittedAt: new Date('2024-01-18'),
    gradedAt: new Date('2024-01-23')
  },
  {
    id: '4',
    courseId: '4',
    courseName: 'Physics II',
    courseCode: 'PHYS 201',
    assignmentName: 'Lab Report 1',
    score: 85,
    totalPoints: 100,
    percentage: 85,
    letterGrade: 'B',
    submittedAt: new Date('2024-01-22'),
    gradedAt: new Date('2024-01-26')
  }
];

// Mock messages
export const mockMessages: Message[] = [
  {
    id: '1',
    from: 'Dr. Sarah Mitchell',
    fromId: 'f1',
    to: 'Alex Johnson',
    toId: '1',
    subject: 'Office Hours This Week',
    body: 'Hi Alex, just a reminder that I have office hours on Thursday 2-4pm. Feel free to stop by if you have questions about the upcoming assignment.',
    sentAt: new Date('2024-02-01'),
    read: false
  },
  {
    id: '2',
    from: 'Prof. James Chen',
    fromId: 'f2',
    to: 'Alex Johnson',
    toId: '1',
    subject: 'Great work on Quiz 1',
    body: 'Excellent performance on the first quiz! Keep up the good work.',
    sentAt: new Date('2024-01-22'),
    read: true
  }
];

// Mock announcements
export const mockAnnouncements: Announcement[] = [
  {
    id: '1',
    courseId: '1',
    courseName: 'Data Structures & Algorithms',
    title: 'Midterm Exam Schedule',
    content: 'The midterm exam will be held on February 28th in Room 301. Please arrive 10 minutes early.',
    author: 'Dr. Sarah Mitchell',
    postedAt: new Date('2024-02-01'),
    read: false,
    priority: 'high'
  },
  {
    id: '2',
    title: 'Campus Closure - Weather Alert',
    content: 'Due to severe weather conditions, the campus will be closed tomorrow. All classes are cancelled.',
    author: 'University Administration',
    postedAt: new Date('2024-01-30'),
    read: true,
    priority: 'high'
  },
  {
    id: '3',
    courseId: '3',
    courseName: 'Technical Writing',
    title: 'Guest Speaker Next Week',
    content: 'We will have a guest speaker from Tech Corp discussing technical documentation best practices.',
    author: 'Dr. Emily Rodriguez',
    postedAt: new Date('2024-01-28'),
    read: true,
    priority: 'medium'
  }
];
