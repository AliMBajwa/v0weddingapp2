
export type Conversation = {
  id: string;
  vendorId: string;
  vendorName: string;
  customerId: string;
  customerName: string;
  lastMessage: string;
  timestamp: string;
  avatar: string;
};

export type Message = {
  id: string;
  conversationId: string;
  sender: 'user' | 'vendor';
  text: string;
  timestamp: string;
};

export const conversations: Conversation[] = [
  {
    id: '1',
    vendorId: '1',
    vendorName: 'Elegant Exposures',
    customerId: 'user-123',
    customerName: 'John Doe',
    lastMessage: 'That sounds great! Can you tell me more about your packages?',
    timestamp: '2025-08-25T10:05:00Z',
    avatar: '/avatars/john-doe.jpg',
  },
  {
    id: '2',
    vendorId: '2',
    vendorName: 'Gourmet Gatherings',
    customerId: 'user-456',
    customerName: 'Jane Smith',
    lastMessage: 'Yes, we can accommodate dietary restrictions.',
    timestamp: '2025-08-24T15:30:00Z',
    avatar: '/avatars/jane-smith.jpg',
  },
];

export const messages: Message[] = [
  {
    id: '1',
    conversationId: '1',
    sender: 'vendor',
    text: "Hi there! We'd be delighted to be your wedding photographer.",
    timestamp: '2025-08-25T10:00:00Z',
  },
  {
    id: '2',
    conversationId: '1',
    sender: 'user',
    text: 'That sounds great! Can you tell me more about your packages?',
    timestamp: '2025-08-25T10:05:00Z',
  },
  {
    id: '3',
    conversationId: '2',
    sender: 'user',
    text: 'Hi, I have a question about your catering menu.',
    timestamp: '2025-08-24T15:25:00Z',
  },
  {
    id: '4',
    conversationId: '2',
    sender: 'vendor',
    text: 'Yes, we can accommodate dietary restrictions.',
    timestamp: '2025-08-24T15:30:00Z',
  },
];
