import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { mockMessages } from '@/data/mockData';
import { Mail, Send, Inbox, Search } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/components/ui/use-toast';

export default function MessagesPage() {
  const [selectedMessage, setSelectedMessage] = useState<typeof mockMessages[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();

  const unreadMessages = mockMessages.filter((m) => !m.read);
  const readMessages = mockMessages.filter((m) => m.read);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Message sent!',
      description: 'Your message has been sent successfully.',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-600 mt-1">Communicate with faculty and classmates</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Send className="w-4 h-4 mr-2" />
              New Message
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Compose Message</DialogTitle>
              <DialogDescription>Send a message to faculty or classmates</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSendMessage} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="to">To</Label>
                <Input id="to" placeholder="Recipient email" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="Message subject" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Type your message here..." rows={6} required />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline">Cancel</Button>
                <Button type="submit">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search messages..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <Tabs defaultValue="inbox" className="w-full">
        <TabsList>
          <TabsTrigger value="inbox" className="flex items-center gap-2">
            <Inbox className="w-4 h-4" />
            Inbox
            {unreadMessages.length > 0 && (
              <Badge variant="destructive" className="ml-1">{unreadMessages.length}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="sent">
            <Mail className="w-4 h-4 mr-2" />
            Sent
          </TabsTrigger>
        </TabsList>

        <TabsContent value="inbox" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Message List */}
            <div className="lg:col-span-1 space-y-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Unread ({unreadMessages.length})</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  {unreadMessages.map((message) => (
                    <button
                      key={message.id}
                      onClick={() => setSelectedMessage(message)}
                      className={`w-full text-left p-4 border-b hover:bg-gray-50 transition-colors ${
                        selectedMessage?.id === message.id ? 'bg-blue-50' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between mb-1">
                        <p className="font-semibold text-sm">{message.from}</p>
                        {!message.read && <Badge variant="destructive" className="text-xs">New</Badge>}
                      </div>
                      <p className="text-sm font-medium mb-1">{message.subject}</p>
                      <p className="text-xs text-muted-foreground">
                        {format(message.sentAt, 'MMM d, h:mm a')}
                      </p>
                    </button>
                  ))}
                </CardContent>
              </Card>

              {readMessages.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Read</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    {readMessages.map((message) => (
                      <button
                        key={message.id}
                        onClick={() => setSelectedMessage(message)}
                        className={`w-full text-left p-4 border-b hover:bg-gray-50 transition-colors ${
                          selectedMessage?.id === message.id ? 'bg-blue-50' : ''
                        }`}
                      >
                        <p className="font-medium text-sm mb-1">{message.from}</p>
                        <p className="text-sm text-muted-foreground mb-1">{message.subject}</p>
                        <p className="text-xs text-muted-foreground">
                          {format(message.sentAt, 'MMM d, h:mm a')}
                        </p>
                      </button>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Message Detail */}
            <div className="lg:col-span-2">
              {selectedMessage ? (
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle>{selectedMessage.subject}</CardTitle>
                        <CardDescription className="mt-2">
                          From: {selectedMessage.from}
                        </CardDescription>
                        <p className="text-xs text-muted-foreground mt-1">
                          {format(selectedMessage.sentAt, 'MMMM d, yyyy at h:mm a')}
                        </p>
                      </div>
                      {!selectedMessage.read && (
                        <Badge variant="destructive">Unread</Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="prose prose-sm max-w-none">
                      <p>{selectedMessage.body}</p>
                    </div>
                    <div className="flex gap-2 pt-4 border-t">
                      <Button>
                        <Send className="w-4 h-4 mr-2" />
                        Reply
                      </Button>
                      <Button variant="outline">Forward</Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="h-full flex items-center justify-center">
                  <CardContent className="text-center py-12">
                    <Mail className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Select a message to read</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="sent" className="mt-6">
          <Card>
            <CardContent className="py-12 text-center">
              <Mail className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No sent messages</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
