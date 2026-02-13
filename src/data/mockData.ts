import type { User, Chat, Team, ActivityItem, CalendarEvent, RecentCall, RecentFile } from '../types';

export const currentUser: User = {
  id: 'u0',
  name: 'Mustafa Kosker',
  status: 'available',
  title: 'Software Engineer',
};

export const users: User[] = [
  { id: 'u1', name: 'Alex Johnson', status: 'available', title: 'Product Manager' },
  { id: 'u2', name: 'Sarah Chen', status: 'busy', title: 'Designer' },
  { id: 'u3', name: 'Marcus Williams', status: 'away', title: 'Backend Engineer' },
  { id: 'u4', name: 'Emily Rodriguez', status: 'available', title: 'Frontend Engineer' },
  { id: 'u5', name: 'David Kim', status: 'offline', title: 'DevOps Engineer' },
  { id: 'u6', name: 'Lisa Thompson', status: 'dnd', title: 'Engineering Manager' },
  { id: 'u7', name: 'James Anderson', status: 'available', title: 'QA Engineer' },
  { id: 'u8', name: 'Priya Patel', status: 'available', title: 'Data Scientist' },
];

export const chats: Chat[] = [
  {
    id: 'c1',
    type: 'oneOnOne',
    participants: [users[0]],
    messages: [
      { id: 'm1', senderId: 'u1', content: 'Hey! Did you get a chance to review the PR?', timestamp: '2026-02-13T09:15:00' },
      { id: 'm2', senderId: 'u0', content: 'Yes, looks good overall. Left a few comments on the auth flow.', timestamp: '2026-02-13T09:18:00' },
      { id: 'm3', senderId: 'u1', content: 'Great, I\'ll address those this morning. The product spec changed slightly for the notification feature.', timestamp: '2026-02-13T09:20:00' },
      { id: 'm4', senderId: 'u0', content: 'Oh really? What changed?', timestamp: '2026-02-13T09:21:00' },
      { id: 'm5', senderId: 'u1', content: 'We\'re now supporting push notifications on mobile in addition to email. I\'ll send you the updated doc.', timestamp: '2026-02-13T09:22:00' },
      { id: 'm6', senderId: 'u1', content: 'Here\'s the link to the updated spec: teams-spec-v2.pdf', timestamp: '2026-02-13T09:23:00' },
      { id: 'm7', senderId: 'u0', content: 'Perfect, thanks! I\'ll take a look after standup.', timestamp: '2026-02-13T09:25:00' },
      { id: 'm8', senderId: 'u1', content: 'Sounds good. Also, are we still on for the architecture review at 2pm?', timestamp: '2026-02-13T09:30:00', reactions: [{ emoji: '👍', count: 1 }] },
      { id: 'm9', senderId: 'u0', content: 'Yes! I\'ve prepared some diagrams. Should be a productive session.', timestamp: '2026-02-13T09:32:00' },
    ],
    unreadCount: 2,
    lastActivity: '2026-02-13T09:32:00',
  },
  {
    id: 'c2',
    type: 'oneOnOne',
    participants: [users[1]],
    messages: [
      { id: 'm10', senderId: 'u2', content: 'The new design system components are ready for review.', timestamp: '2026-02-13T08:45:00' },
      { id: 'm11', senderId: 'u0', content: 'Awesome! I\'ll check the Figma file.', timestamp: '2026-02-13T08:50:00' },
      { id: 'm12', senderId: 'u2', content: 'Pay special attention to the dark mode tokens. I think we need to adjust a few contrast ratios.', timestamp: '2026-02-13T08:52:00' },
      { id: 'm13', senderId: 'u0', content: 'Will do. I noticed the button hover states might need tweaking too.', timestamp: '2026-02-13T08:55:00' },
      { id: 'm14', senderId: 'u2', content: 'Good catch. Let\'s sync after you review 👀', timestamp: '2026-02-13T08:56:00' },
    ],
    unreadCount: 0,
    lastActivity: '2026-02-13T08:56:00',
  },
  {
    id: 'c3',
    type: 'group',
    participants: [users[2], users[3], users[4]],
    name: 'Platform Team',
    messages: [
      { id: 'm15', senderId: 'u3', content: 'Deploying the new API gateway in staging now.', timestamp: '2026-02-12T16:30:00' },
      { id: 'm16', senderId: 'u4', content: 'Great, the frontend is ready to test against it.', timestamp: '2026-02-12T16:35:00' },
      { id: 'm17', senderId: 'u5', content: 'Monitoring dashboards are set up. Let me know if you see any anomalies.', timestamp: '2026-02-12T16:40:00' },
      { id: 'm18', senderId: 'u0', content: 'I\'ll run the integration tests once staging is up.', timestamp: '2026-02-12T16:45:00' },
      { id: 'm19', senderId: 'u3', content: 'Staging is live now. All services healthy.', timestamp: '2026-02-12T17:00:00', reactions: [{ emoji: '🎉', count: 3 }] },
    ],
    unreadCount: 1,
    lastActivity: '2026-02-12T17:00:00',
  },
  {
    id: 'c4',
    type: 'oneOnOne',
    participants: [users[5]],
    messages: [
      { id: 'm20', senderId: 'u6', content: 'Can we move the 1:1 to Thursday this week?', timestamp: '2026-02-12T14:00:00' },
      { id: 'm21', senderId: 'u0', content: 'Thursday works for me. Same time?', timestamp: '2026-02-12T14:05:00' },
      { id: 'm22', senderId: 'u6', content: 'Yes, 10am. I want to discuss the Q2 roadmap priorities.', timestamp: '2026-02-12T14:10:00' },
    ],
    unreadCount: 0,
    lastActivity: '2026-02-12T14:10:00',
  },
  {
    id: 'c5',
    type: 'oneOnOne',
    participants: [users[6]],
    messages: [
      { id: 'm23', senderId: 'u7', content: 'Found a regression in the login flow. Creating a bug ticket now.', timestamp: '2026-02-12T11:30:00' },
      { id: 'm24', senderId: 'u0', content: 'Which browser?', timestamp: '2026-02-12T11:32:00' },
      { id: 'm25', senderId: 'u7', content: 'Safari on macOS. The OAuth redirect fails silently.', timestamp: '2026-02-12T11:33:00' },
      { id: 'm26', senderId: 'u0', content: 'Interesting. I\'ll look into the redirect URI handling today.', timestamp: '2026-02-12T11:35:00' },
    ],
    unreadCount: 0,
    lastActivity: '2026-02-12T11:35:00',
  },
  {
    id: 'c6',
    type: 'group',
    participants: [users[0], users[1], users[7]],
    name: 'Project Phoenix',
    messages: [
      { id: 'm27', senderId: 'u1', content: 'Sprint planning notes are in the shared doc.', timestamp: '2026-02-11T15:00:00' },
      { id: 'm28', senderId: 'u8', content: 'The ML model accuracy improved to 94.2% with the new training data.', timestamp: '2026-02-11T15:15:00', reactions: [{ emoji: '🔥', count: 2 }] },
      { id: 'm29', senderId: 'u2', content: 'Nice! The dashboard mockups incorporate the new metrics.', timestamp: '2026-02-11T15:20:00' },
      { id: 'm30', senderId: 'u0', content: 'Impressive results, Priya! Let\'s discuss integration in tomorrow\'s standup.', timestamp: '2026-02-11T15:25:00' },
    ],
    unreadCount: 3,
    lastActivity: '2026-02-11T15:25:00',
  },
];

export const teams: Team[] = [
  {
    id: 't1',
    name: 'Engineering',
    color: '#6264A7',
    channels: [
      { id: 'ch1', name: 'General' },
      { id: 'ch2', name: 'Frontend' },
      { id: 'ch3', name: 'Backend' },
      { id: 'ch4', name: 'DevOps' },
      { id: 'ch5', name: 'Code Reviews' },
    ],
  },
  {
    id: 't2',
    name: 'Design',
    color: '#E74856',
    channels: [
      { id: 'ch6', name: 'General' },
      { id: 'ch7', name: 'UI Components' },
      { id: 'ch8', name: 'Brand Assets' },
    ],
  },
  {
    id: 't3',
    name: 'Product',
    color: '#0078D4',
    channels: [
      { id: 'ch9', name: 'General' },
      { id: 'ch10', name: 'Roadmap' },
      { id: 'ch11', name: 'Customer Feedback' },
      { id: 'ch12', name: 'Analytics' },
    ],
  },
  {
    id: 't4',
    name: 'Project Phoenix',
    color: '#00B294',
    channels: [
      { id: 'ch13', name: 'General' },
      { id: 'ch14', name: 'Sprint Planning' },
      { id: 'ch15', name: 'Releases' },
    ],
  },
];

export const activityItems: ActivityItem[] = [
  { id: 'a1', type: 'mention', actor: users[0], summary: 'mentioned you in Engineering > Code Reviews', timestamp: '2026-02-13T09:10:00', isRead: false },
  { id: 'a2', type: 'reply', actor: users[1], summary: 'replied to your message in Design > UI Components', timestamp: '2026-02-13T08:30:00', isRead: false },
  { id: 'a3', type: 'reaction', actor: users[2], summary: 'reacted 👍 to your message in Platform Team', timestamp: '2026-02-12T17:05:00', isRead: true },
  { id: 'a4', type: 'mention', actor: users[5], summary: 'mentioned you in Engineering > General', timestamp: '2026-02-12T15:00:00', isRead: true },
  { id: 'a5', type: 'reply', actor: users[7], summary: 'replied to your message in Project Phoenix', timestamp: '2026-02-12T14:20:00', isRead: true },
  { id: 'a6', type: 'mention', actor: users[3], summary: 'mentioned you in Engineering > Frontend', timestamp: '2026-02-12T11:00:00', isRead: true },
  { id: 'a7', type: 'reaction', actor: users[6], summary: 'reacted 🎉 to your message in Engineering > General', timestamp: '2026-02-11T16:45:00', isRead: true },
  { id: 'a8', type: 'reply', actor: users[4], summary: 'replied to your message in Engineering > Backend', timestamp: '2026-02-11T13:30:00', isRead: true },
];

export const calendarEvents: CalendarEvent[] = [
  { id: 'e1', title: 'Daily Standup', startTime: '09:00', endTime: '09:15', organizer: users[5], isOnline: true },
  { id: 'e2', title: 'Sprint Planning', startTime: '10:00', endTime: '11:00', organizer: users[0], isOnline: true },
  { id: 'e3', title: 'Design Review', startTime: '13:00', endTime: '13:30', organizer: users[1], isOnline: true },
  { id: 'e4', title: 'Architecture Review', startTime: '14:00', endTime: '15:00', organizer: users[0], isOnline: true },
  { id: 'e5', title: 'Team Retro', startTime: '16:00', endTime: '16:45', organizer: users[5], isOnline: true },
];

export const recentCalls: RecentCall[] = [
  { id: 'r1', contact: users[0], direction: 'outgoing', timestamp: '2026-02-13T08:00:00', duration: '12:34' },
  { id: 'r2', contact: users[5], direction: 'incoming', timestamp: '2026-02-12T16:00:00', duration: '25:10' },
  { id: 'r3', contact: users[2], direction: 'missed', timestamp: '2026-02-12T14:30:00' },
  { id: 'r4', contact: users[1], direction: 'outgoing', timestamp: '2026-02-12T10:00:00', duration: '8:45' },
  { id: 'r5', contact: users[7], direction: 'incoming', timestamp: '2026-02-11T15:30:00', duration: '18:22' },
  { id: 'r6', contact: users[3], direction: 'missed', timestamp: '2026-02-11T11:00:00' },
];

export const recentFiles: RecentFile[] = [
  { id: 'f1', name: 'Sprint Planning Notes.docx', type: 'docx', modifiedBy: users[0], modifiedAt: '2026-02-13T09:00:00', location: 'Project Phoenix' },
  { id: 'f2', name: 'Q2 Roadmap.pptx', type: 'pptx', modifiedBy: users[5], modifiedAt: '2026-02-12T16:00:00', location: 'Product > Roadmap' },
  { id: 'f3', name: 'API Metrics Dashboard.xlsx', type: 'xlsx', modifiedBy: users[7], modifiedAt: '2026-02-12T14:00:00', location: 'Engineering > Backend' },
  { id: 'f4', name: 'Design System v3.pdf', type: 'pdf', modifiedBy: users[1], modifiedAt: '2026-02-12T10:00:00', location: 'Design > UI Components' },
  { id: 'f5', name: 'Architecture Diagram.png', type: 'image', modifiedBy: users[2], modifiedAt: '2026-02-11T15:00:00', location: 'Engineering > DevOps' },
  { id: 'f6', name: 'Test Coverage Report.xlsx', type: 'xlsx', modifiedBy: users[6], modifiedAt: '2026-02-11T12:00:00', location: 'Engineering > Frontend' },
];

export function getUserById(id: string): User | undefined {
  if (id === currentUser.id) return currentUser;
  return users.find(u => u.id === id);
}

export function getChatDisplayName(chat: Chat): string {
  if (chat.name) return chat.name;
  return chat.participants.map(p => p.name.split(' ')[0]).join(', ');
}

export function getLastMessage(chat: Chat): string {
  const last = chat.messages[chat.messages.length - 1];
  if (!last) return '';
  const sender = getUserById(last.senderId);
  const name = last.senderId === currentUser.id ? 'You' : sender?.name.split(' ')[0] ?? '';
  return `${name}: ${last.content}`;
}

export function formatTime(timestamp: string): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  if (diffDays === 1) return 'Yesterday';
  return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

export function formatMessageTime(timestamp: string): string {
  return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
