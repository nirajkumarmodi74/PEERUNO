export const currentUser = {
  id: 'rahul',
  name: 'Rahul Sharma',
  username: '@rahulsharma',
  teaches: ['Java Development', 'Core Java'],
  learns: ['UI/UX Design', 'Public Speaking'],
  avatar: '/src/assets/rahul.svg',
}

export const people = [
  {
    id: 'priya',
    name: 'Priya Verma',
    username: '@priyaverma',
    avatar: '/src/assets/priya.svg',
    teaches: ['UI/UX Design', 'Figma'],
    learns: ['Java Development'],
    availability: 'Weekends',
    match: 'Reciprocal match',
    title: 'Product Designer',
    bio: 'Product designer focused on clear interfaces, accessible systems and practical design education.',
    location: 'Bengaluru',
    mode: 'Online and in person',
  },
  {
    id: 'aman',
    name: 'Aman Singh',
    username: '@amansingh',
    avatar: '/src/assets/aman.svg',
    teaches: ['Video Editing'],
    learns: ['React'],
    availability: 'Evenings',
    match: 'One-way match',
    title: 'Video Editor',
    bio: 'Video editor sharing practical short-form and documentary workflows.',
    location: 'Pune',
    mode: 'Online',
  },
  {
    id: 'sneha',
    name: 'Sneha Gupta',
    username: '@snehagupta',
    avatar: '/src/assets/sneha.svg',
    teaches: ['Digital Marketing'],
    learns: ['Graphic Design'],
    availability: 'Flexible',
    match: 'One-way match',
    title: 'Digital Marketer',
    bio: 'Digital marketer helping peers understand audience research and growth.',
    location: 'Delhi',
    mode: 'Online',
  },
]

export const requests = [
  { id: 'r1', userId: 'priya', person: people[0], skill: 'UI/UX Design', offeredSkill: 'Java Development', status: 'Pending', direction: 'incoming' },
  { id: 'r2', userId: 'aman', person: people[1], skill: 'React', offeredSkill: null, status: 'Accepted', direction: 'sent' },
  { id: 'r3', userId: 'sneha', person: people[2], skill: 'Digital Marketing', offeredSkill: null, status: 'Pending', direction: 'sent' },
]

export const conversations = [
  { id: 'priya', userId: 'priya', person: people[0], preview: "Sure! Let's review your wireframes on Tuesday.", time: '12m', unread: 2, messages: [
    { id: 'm1', senderId: 'priya', text: 'Hi Rahul! I reviewed the Java topics you shared.', time: '10:20 AM' },
    { id: 'm2', senderId: 'rahul', text: 'Thanks! I can share the wireframes before our next session.', time: '10:24 AM' },
    { id: 'm3', senderId: 'priya', text: "Sure! Let&apos;s review your wireframes on Tuesday at 6:30 PM.", time: '10:26 AM' },
  ] },
  { id: 'aman', userId: 'aman', person: people[1], preview: 'I added the new practice project.', time: '1h', unread: 1, messages: [
    { id: 'm4', senderId: 'aman', text: 'I added the new practice project for us to review.', time: '9:30 AM' },
    { id: 'm5', senderId: 'rahul', text: 'Great. I will test it before the next session.', time: '9:42 AM' },
  ] },
  { id: 'sneha', userId: 'sneha', person: people[2], preview: 'Thanks for the portfolio feedback!', time: 'Yesterday', unread: 0, messages: [
    { id: 'm6', senderId: 'sneha', text: 'Thanks for the portfolio feedback!', time: 'Yesterday' },
  ] },
]

export const sessions = [
  { id: 's1', userId: 'priya', person: people[0], skill: 'UI/UX Design', date: 'Tue, 18 December', time: '6:30 PM – 7:30 PM', mode: 'Online', status: 'Confirmed', description: 'Review portfolio wireframes and discuss interaction states.' },
  { id: 's2', userId: 'aman', person: people[1], skill: 'React', date: 'Thu, 20 December', time: '7:00 PM – 8:00 PM', mode: 'Online', status: 'Proposed', description: 'Walk through component state and routing patterns.' },
  { id: 's3', userId: 'sneha', person: people[2], skill: 'Digital Marketing', date: '10 December', time: '5:00 PM – 6:00 PM', mode: 'In person', status: 'Completed', description: 'Review audience research and campaign structure.' },
]

export const notifications = [
  { id: 'n1', type: 'request', title: 'Priya sent you a learning request', detail: 'UI/UX Design · 12 minutes ago', target: '/requests/r1', unread: true },
  { id: 'n2', type: 'message', title: 'New message from Priya', detail: "Let's review your wireframes · 1 hour ago", target: '/messages/priya', unread: true },
]

export const platformRepository = {
  getProfile: (username) => people.find((person) => person.id === username || person.username === username),
  getConversation: (conversationId) => conversations.find((conversation) => conversation.id === conversationId),
  getSession: (sessionId) => sessions.find((session) => session.id === sessionId),
  getRecipient: (username) => people.find((person) => person.id === username || person.username === username),
  getRequest: (requestId) => requests.find((request) => request.id === requestId),
  getNotifications: () => notifications,
}
