import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockAnnouncements } from '@/data/mockData';
import { Bell, AlertCircle, Info, CheckCircle } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState(mockAnnouncements);

  const markAsRead = (id: string) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, read: true } : a))
    );
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'medium':
        return <Info className="w-5 h-5 text-yellow-600" />;
      default:
        return <CheckCircle className="w-5 h-5 text-blue-600" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'destructive';
      case 'medium':
        return 'default';
      default:
        return 'secondary';
    }
  };

  const unreadCount = announcements.filter((a) => !a.read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Announcements</h1>
          <p className="text-gray-600 mt-1">
            Stay updated with important news and updates
          </p>
        </div>
        {unreadCount > 0 && (
          <Badge variant="destructive" className="text-base px-4 py-2">
            {unreadCount} Unread
          </Badge>
        )}
      </div>

      <div className="space-y-4">
        {announcements.map((announcement) => (
          <Card
            key={announcement.id}
            className={`hover:shadow-md transition-shadow ${
              !announcement.read ? 'border-l-4 border-l-blue-600' : ''
            }`}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  {getPriorityIcon(announcement.priority)}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-xl">{announcement.title}</CardTitle>
                      {!announcement.read && (
                        <Badge variant="destructive" className="text-xs">
                          New
                        </Badge>
                      )}
                      <Badge variant={getPriorityColor(announcement.priority)} className="text-xs">
                        {announcement.priority}
                      </Badge>
                    </div>
                    <CardDescription className="text-base">
                      {announcement.courseName && (
                        <span className="font-medium">{announcement.courseName} • </span>
                      )}
                      Posted by {announcement.author}
                    </CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">{announcement.content}</p>
              <div className="flex items-center justify-between pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  {formatDistanceToNow(announcement.postedAt, { addSuffix: true })} •{' '}
                  {format(announcement.postedAt, 'MMM d, yyyy')}
                </p>
                {!announcement.read && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => markAsRead(announcement.id)}
                  >
                    Mark as Read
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
