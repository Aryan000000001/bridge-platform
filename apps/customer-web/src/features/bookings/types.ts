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
