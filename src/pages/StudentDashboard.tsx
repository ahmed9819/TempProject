import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { mockCourses, mockAssignments, mockGrades, mockAnnouncements } from '@/data/mockData';
import { BookOpen, Calendar, TrendingUp, Bell, ArrowRight, Clock } from 'lucide-react';
import { format, formatDistanceToNow, isPast, isFuture } from 'date-fns';

export default function StudentDashboard() {
  const upcomingAssignments = mockAssignments
    .filter((a) => a.status === 'pending' && isFuture(a.dueDate))
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())
    .slice(0, 3);

  const recentGrades = mockGrades.slice(0, 3);
  const unreadAnnouncements = mockAnnouncements.filter((a) => !a.read).slice(0, 3);

  const calculateGPA = () => {
    const gradePoints = { 'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7, 'C+': 2.3, 'C': 2.0 };
    const total = recentGrades.reduce((sum, g) => sum + (gradePoints[g.letterGrade] || 0), 0);
    return (total / recentGrades.length).toFixed(2);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your courses.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Active Courses</CardTitle>
            <BookOpen className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{mockCourses.length}</div>
            <p className="text-xs text-muted-foreground mt-1">This semester</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pending Assignments</CardTitle>
            <Calendar className="w-4 h-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{upcomingAssignments.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Due this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Current GPA</CardTitle>
            <TrendingUp className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{calculateGPA()}</div>
            <p className="text-xs text-muted-foreground mt-1">Out of 4.0</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Announcements</CardTitle>
            <Bell className="w-4 h-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{unreadAnnouncements.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Unread</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Courses */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>My Courses</CardTitle>
                  <CardDescription>Your enrolled courses this semester</CardDescription>
                </div>
                <Button variant="outline" asChild>
                  <Link to="/courses">View All</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockCourses.slice(0, 4).map((course) => (
                  <Card key={course.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <Badge variant="secondary" className="mb-2">{course.code}</Badge>
                          <CardTitle className="text-base">{course.name}</CardTitle>
                        </div>
                      </div>
                      <CardDescription className="text-sm">{course.instructor}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{course.credits} credits</span>
                        <Button variant="ghost" size="sm" asChild>
                          <Link to={`/courses/${course.id}`}>
                            View <ArrowRight className="w-3 h-3 ml-1" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Assignments */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Upcoming Assignments</CardTitle>
                  <CardDescription>Assignments due soon</CardDescription>
                </div>
                <Button variant="outline" asChild>
                  <Link to="/assignments">View All</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingAssignments.map((assignment) => (
                  <div key={assignment.id} className="flex items-start gap-4 p-4 rounded-lg border hover:bg-gray-50 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{assignment.title}</h4>
                        <Badge variant={isPast(assignment.dueDate) ? 'destructive' : 'default'} className="text-xs">
                          {assignment.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{assignment.courseName}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Due {format(assignment.dueDate, 'MMM d, yyyy')}
                        </span>
                        <span>{assignment.totalPoints} points</span>
                      </div>
                    </div>
                    <Button size="sm" asChild>
                      <Link to={`/assignments/${assignment.id}`}>Submit</Link>
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Grades */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Grades</CardTitle>
              <CardDescription>Your latest graded work</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentGrades.map((grade) => (
                  <div key={grade.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium">{grade.assignmentName}</p>
                        <p className="text-xs text-muted-foreground">{grade.courseCode}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold">{grade.letterGrade}</p>
                        <p className="text-xs text-muted-foreground">{grade.percentage}%</p>
                      </div>
                    </div>
                    <Progress value={grade.percentage} className="h-2" />
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4" asChild>
                <Link to="/grades">View All Grades</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Announcements */}
          <Card>
            <CardHeader>
              <CardTitle>Announcements</CardTitle>
              <CardDescription>Latest updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {unreadAnnouncements.map((announcement) => (
                  <div key={announcement.id} className="space-y-1 pb-4 border-b last:border-0 last:pb-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold">{announcement.title}</h4>
                      {announcement.priority === 'high' && (
                        <Badge variant="destructive" className="text-xs">High</Badge>
                      )}
                    </div>
                    {announcement.courseName && (
                      <p className="text-xs text-muted-foreground">{announcement.courseName}</p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(announcement.postedAt, { addSuffix: true })}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
