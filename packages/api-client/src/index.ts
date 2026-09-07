export type ApiClientOptions = { baseUrl: string; getAccessToken: () => string | null };

export type AdminOverview = {
  customers: number;
  providers: number;
  activeBookings: number;
  completedBookings: number;
  pendingProviders: number;
  revenue: number;
  dailyBookings: Array<{ label: string; value: number }>;
};
export type Page<T> = { items: T[]; total: number; page: number; limit: number };
export type AdminUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  role: 'CUSTOMER' | 'PROVIDER' | 'ADMIN';
  suspendedAt: string | null;
  providerProfile: { status: string; experienceYears: number; skills: string[] } | null;
};
export type AdminBooking = {
  id: string;
  status: string;
  scheduledAt: string;
  total: string;
  customer: { id: string; firstName: string; lastName: string };
  provider: { id: string; firstName: string; lastName: string } | null;
  service: { name: string };
};
export type AdminPayment = {
  id: string;
  amount: string;
  currency: string;
  status: string;
  createdAt: string;
  booking: { id: string; service: { name: string } };
  refunds: Array<{ id: string; amount: string; status: string }>;
};
export type AdminReview = {
  id: string;
  rating: number;
  body: string;
  reportedAt: string | null;
  createdAt: string;
  providerId: string;
  customerId: string;
};
export type AnalyticsOverview = {
  range: { from: string; to: string };
  kpis: {
    totalBookings: number;
    completedBookings: number;
    activeBookings: number;
    pendingBookings: number;
    cancelledBookings: number;
    completionRate: number;
    cancellationRate: number;
    revenue: number;
    paidPayments: number;
    discounts: number;
    platformFees: number;
    customers: number;
    providers: number;
    customerGrowth: number;
    providerGrowth: number;
    disputedPayments: number;
    reportedReviews: number;
  };
  paymentMetrics: Array<{ status: string; count: number; amount: number }>;
  bookingTrends: Array<{ date: string; bookings: number; revenue: number }>;
  servicePerformance: Array<{
    serviceId: string;
    name: string;
    category: string;
    bookings: number;
    revenue: number;
  }>;
  categoryPerformance: Array<{ name: string; bookings: number; revenue: number }>;
  providerPerformance: Array<{
    providerId: string;
    name: string;
    verificationStatus: string;
    bookings: number;
    completed: number;
    revenue: number;
    completionRate: number;
  }>;
};

export function createApiClient(options: ApiClientOptions) {
  const request = async <T>(path: string, init: RequestInit = {}): Promise<T> => {
    const token = options.getAccessToken();
    const response = await fetch(`${options.baseUrl}${path}`, {
      ...init,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...init.headers,
      },
    });
    if (!response.ok) {
      const body: unknown = await response.json().catch(() => null);
      const message =
        typeof body === 'object' &&
        body !== null &&
        'message' in body &&
        typeof body.message === 'string'
          ? body.message
          : 'Request failed. Please try again.';
      throw new Error(message);
    }
    return response.json() as Promise<T>;
  };
  return {
    get: <T>(path: string) => request<T>(path),
    patch: <T>(path: string, body: unknown) =>
      request<T>(path, { method: 'PATCH', body: JSON.stringify(body) }),
  };
}
