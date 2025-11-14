import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { mockGrades, mockCourses } from '@/data/mockData';
import { TrendingUp, Award } from 'lucide-react';
import { format } from 'date-fns';

export default function GradesPage() {
  const [selectedCourse, setSelectedCourse] = useState<string>('all');

  const filteredGrades = selectedCourse === 'all'
    ? mockGrades
    : mockGrades.filter((g) => g.courseId === selectedCourse);

  const calculateCourseAverage = (courseId: string) => {
    const courseGrades = mockGrades.filter((g) => g.courseId === courseId);
    const avg = courseGrades.reduce((sum, g) => sum + g.percentage, 0) / courseGrades.length;
    return avg.toFixed(1);
  };

  const calculateOverallGPA = () => {
    const gradePoints = { 'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7, 'C+': 2.3, 'C': 2.0 };
    const total = mockGrades.reduce((sum, g) => sum + (gradePoints[g.letterGrade] || 0), 0);
    return (total / mockGrades.length).toFixed(2);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Grades</h1>
        <p className="text-gray-600 mt-1">View your academic performance and GPA</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Overall GPA</CardTitle>
            <Award className="w-4 h-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{calculateOverallGPA()}</div>
            <p className="text-xs text-muted-foreground mt-1">Out of 4.0</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Graded Assignments</CardTitle>
            <TrendingUp className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{mockGrades.length}</div>
            <p className="text-xs text-muted-foreground mt-1">This semester</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Average Score</CardTitle>
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {(mockGrades.reduce((sum, g) => sum + g.percentage, 0) / mockGrades.length).toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">Across all courses</p>
          </CardContent>
        </Card>
      </div>

      {/* Course Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Course Performance</CardTitle>
          <CardDescription>Your average grade in each course</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockCourses.map((course) => {
              const avg = parseFloat(calculateCourseAverage(course.id));
              return (
                <div key={course.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{course.name}</p>
                      <p className="text-sm text-muted-foreground">{course.code}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">{avg}%</p>
                      <Badge variant={avg >= 90 ? 'default' : avg >= 80 ? 'secondary' : 'outline'}>
                        {avg >= 90 ? 'A' : avg >= 80 ? 'B' : 'C'}
                      </Badge>
                    </div>
                  </div>
                  <Progress value={avg} className="h-2" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Grades Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Grade History</CardTitle>
              <CardDescription>Detailed view of all your grades</CardDescription>
            </div>
            <Select value={selectedCourse} onValueChange={setSelectedCourse}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by course" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Courses</SelectItem>
                {mockCourses.map((course) => (
                  <SelectItem key={course.id} value={course.id}>
                    {course.code}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Assignment</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Percentage</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredGrades.map((grade) => (
                <TableRow key={grade.id}>
                  <TableCell className="font-medium">{grade.assignmentName}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{grade.courseCode}</p>
                      <p className="text-xs text-muted-foreground">{grade.courseName}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    {grade.score}/{grade.totalPoints}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={grade.percentage} className="w-16 h-2" />
                      <span className="text-sm font-medium">{grade.percentage}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={grade.percentage >= 90 ? 'default' : 'secondary'}>
                      {grade.letterGrade}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {format(grade.gradedAt, 'MMM d, yyyy')}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
