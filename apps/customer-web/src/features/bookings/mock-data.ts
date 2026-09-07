export type BookingStatus =
  | 'Pending'
  | 'Accepted'
  | 'Expert On The Way'
  | 'Arrived'
  | 'Work Started'
  | 'Material Approval Pending'
  | 'Work Completed'
  | 'Customer Confirmation'
  | 'Completed'
  | 'Cancelled';
export type Booking = {
  id: string;
  service: string;
  serviceSlug: string;
  expert: string;
  expertId: string;
  expertPhone: string;
  date: string;
  time: string;
  status: BookingStatus;
  eta?: string;
  address: string;
  issue: string;
  price: number;
  emergency?: boolean;
  images: string[];
  beforePhotos?: string[];
  afterPhotos?: string[];
  workSummary?: string;
  material?: { item: string; quantity: string; reason: string; cost: number; billName: string };
  timeline: { title: BookingStatus; time: string; detail: string }[];
};
export const bookings: Booking[] = [
  {
    id: 'BR-48291',
    service: 'AC service & inspection',
    serviceSlug: 'ac-service',
    expert: 'Ankit Shah',
    expertId: 'ankit-shah',
    expertPhone: '+91 98765 10482',
    date: '29 July 2026',
    time: '10:00 AM',
    status: 'Accepted',
    eta: '30 minutes',
    address: '12, Palm Grove Road, Indiranagar, Bengaluru',
    issue:
      'The AC is cooling slowly and making a light rattling sound after it runs for a few minutes.',
    price: 499,
    images: ['from-cyan-100 to-blue-200', 'from-slate-200 to-slate-300'],
    material: {
      item: 'AC capacitor, 35 µF',
      quantity: '1 unit',
      reason: 'The existing capacitor is weak and prevents consistent cooling.',
      cost: 850,
      billName: 'Ankit_Shah_material_bill.pdf',
    },
    timeline: [
      { title: 'Pending', time: '27 Jul, 9:12 AM', detail: 'Booking request received.' },
      {
        title: 'Accepted',
        time: '27 Jul, 9:25 AM',
        detail: 'Ankit accepted your request and shared an ETA.',
      },
    ],
  },
  {
    id: 'BR-47180',
    service: 'Leak repair',
    serviceSlug: 'leak-repair',
    expert: 'Priya Nair',
    expertId: 'priya-nair',
    expertPhone: '+91 98765 23812',
    date: '25 July 2026',
    time: '3:30 PM',
    status: 'Completed',
    address: '12, Palm Grove Road, Indiranagar, Bengaluru',
    issue: 'Kitchen sink tap leaking from the base.',
    price: 199,
    images: ['from-sky-100 to-cyan-200'],
    beforePhotos: ['from-sky-100 to-cyan-200', 'from-slate-100 to-slate-300'],
    afterPhotos: ['from-emerald-100 to-teal-200', 'from-blue-100 to-sky-200'],
    workSummary:
      'Replaced the worn washer, reseated the tap base, and tested the sink for leaks. Water flow is now smooth and stable.',
    material: {
      item: 'Tap washer kit',
      quantity: '1 kit',
      reason: 'The existing washer was worn and could not seal the tap correctly.',
      cost: 120,
      billName: 'Priya_Nair_material_bill.pdf',
    },
    timeline: [
      { title: 'Pending', time: '24 Jul, 4:10 PM', detail: 'Booking request received.' },
      { title: 'Accepted', time: '24 Jul, 4:25 PM', detail: 'Priya accepted your request.' },
      { title: 'Expert On The Way', time: '25 Jul, 3:05 PM', detail: 'Expert is on the way.' },
      { title: 'Arrived', time: '25 Jul, 3:27 PM', detail: 'Expert arrived at your address.' },
      { title: 'Work Started', time: '25 Jul, 3:35 PM', detail: 'Repair work started.' },
      {
        title: 'Material Approval Pending',
        time: '25 Jul, 3:45 PM',
        detail: 'Material replacement approved by customer.',
      },
      { title: 'Work Completed', time: '25 Jul, 4:10 PM', detail: 'Work marked as complete.' },
      {
        title: 'Completed',
        time: '25 Jul, 4:18 PM',
        detail: 'You confirmed the completed service.',
      },
    ],
  },
  {
    id: 'BR-46832',
    service: 'Electrician visit',
    serviceSlug: 'electrician-visit',
    expert: 'Rohan Mehta',
    expertId: 'rohan-mehta',
    expertPhone: '+91 98765 19340',
    date: '18 July 2026',
    time: '11:00 AM',
    status: 'Cancelled',
    address: '12, Palm Grove Road, Indiranagar, Bengaluru',
    issue: 'Two switches in the living room have stopped working.',
    price: 249,
    images: [],
    timeline: [
      { title: 'Pending', time: '17 Jul, 7:45 PM', detail: 'Booking request received.' },
      { title: 'Cancelled', time: '18 Jul, 8:15 AM', detail: 'Booking cancelled by customer.' },
    ],
  },
];
export const getBooking = (id: string) =>
  bookings.find((booking) => booking.id === id) ?? bookings[0];
export const bookingTabs = ['Upcoming', 'Active', 'Completed', 'Cancelled'] as const;
