export type TrackingStatus = 
  | 'pending'
  | 'picked_up'
  | 'in_transit'
  | 'out_for_delivery'
  | 'delivered'
  | 'delayed'
  | 'failed';

export interface TrackingEvent {
  id: string;
  status: TrackingStatus;
  location: string;
  timestamp: string;
  description: string;
}

export interface Package {
  trackingNumber: string;
  status: TrackingStatus;
  sender: string;
  recipient: string;
  origin: string;
  destination: string;
  estimatedDelivery: string;
  currentLocation: string;
  weight: string;
  events: TrackingEvent[];
}
