export const stats = [
  { label: 'Total Calls Today', value: '1,284', change: '+12.5%', status: 'up' },
  { label: 'Successful Calls', value: '1,120', change: '+14.2%', status: 'up' },
  { label: 'Failed Calls', value: '164', change: '-2.4%', status: 'down' },
];

export const recentCalls = [
  { id: '1', caller: '+1 (555) 000-1111', booking: 'BK-7721', people: 4, outside: 'Yes', time: '2 mins ago', status: 'Completed' },
  { id: '2', caller: '+1 (555) 222-3333', booking: 'BK-7722', people: 2, outside: 'No', time: '15 mins ago', status: 'Completed' },
  { id: '3', caller: '+1 (555) 444-5555', booking: 'BK-7723', people: 6, outside: 'Yes', time: '45 mins ago', status: 'Failed' },
  { id: '4', caller: '+1 (555) 666-7777', booking: 'BK-7724', people: 1, outside: 'No', time: '1 hour ago', status: 'Completed' },
  { id: '5', caller: '+1 (555) 888-9999', booking: 'BK-7725', people: 3, outside: 'Yes', time: '2 hours ago', status: 'Completed' },
];

export const callLogs = [
  ...recentCalls,
  { id: '6', caller: '+1 (555) 111-2222', booking: 'BK-7726', people: 2, outside: 'No', time: '3 hours ago', status: 'Completed' },
  { id: '7', caller: '+1 (555) 333-4444', booking: 'BK-7727', people: 4, outside: 'Yes', time: '4 hours ago', status: 'Completed' },
  { id: '8', caller: '+1 (555) 555-6666', booking: 'BK-7728', people: 2, outside: 'No', time: '5 hours ago', status: 'Failed' },
  { id: '9', caller: '+1 (555) 777-8888', booking: 'BK-7729', people: 5, outside: 'Yes', time: '6 hours ago', status: 'Completed' },
  { id: '10', caller: '+1 (555) 999-0000', booking: 'BK-7730', people: 3, outside: 'No', time: '7 hours ago', status: 'Completed' },
];

export const messages = [
  { id: '1', content: 'Your booking BK-7721 is confirmed for 7:00 PM.', time: '2 mins ago', status: 'delivered' },
  { id: '2', content: 'Our valet is waiting for you at the entrance.', time: '15 mins ago', status: 'sent' },
  { id: '3', content: 'Sorry, we are fully booked for tonight.', time: '45 mins ago', status: 'delivered' },
  { id: '4', content: 'Your car is ready for pickup.', time: '1 hour ago', status: 'delivered' },
  { id: '5', content: 'Welcome to our parking service!', time: '2 hours ago', status: 'delivered' },
];

export const settings = {
  destinationPhoneNumber: '+1 (555) 123-4567',
  language: 'English',
  questions: [
    'How many people are in your party?',
    'Would you like to sit outside?',
    'What is your booking reference?',
  ],
};

export const aiScript = `You are a helpful AI call assistant for a premium valet and restaurant service.
Your goal is to assist customers with their bookings and inquiries.

Tone: Professional, polite, and efficient.
Language: English or French (depending on user preference).

Key instructions:
1. Always greet the customer warmly.
2. Ask for the number of people and seating preference.
3. Confirm the booking number at the end of the call.
4. If they ask about parking, explain our valet service.`;
