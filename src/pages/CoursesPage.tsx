import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockCourses } from '@/data/mockData';
import { BookOpen, User, Calendar, Download, FileText } from 'lucide-react';

export default function CoursesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Courses</h1>
        <p className="text-gray-600 mt-1">Manage your enrolled courses and access materials</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCourses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <Badge variant="secondary" className="text-sm">{course.code}</Badge>
                <Badge variant={course.enrollmentStatus === 'active' ? 'default' : 'outline'}>
                  {course.enrollmentStatus}
                </Badge>
              </div>
              <CardTitle className="text-xl">{course.name}</CardTitle>
              <CardDescription className="flex items-center gap-2 mt-2">
                <User className="w-4 h-4" />
                {course.instructor}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {course.semester}
                </span>
                <span className="font-medium">{course.credits} Credits</span>
              </div>

              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to={`/courses/${course.id}`}>
                    <BookOpen className="w-4 h-4 mr-2" />
                    View Course Details
                  </Link>
                </Button>
                {course.syllabus && (
                  <Button variant="ghost" className="w-full justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    View Syllabus
                  </Button>
                )}
                {course.materials && course.materials.length > 0 && (
                  <Button variant="ghost" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Course Materials ({course.materials.length})
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
