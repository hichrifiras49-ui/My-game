import { Package } from './types';

export const mockPackages: Record<string, Package> = {
  'TRK123456789': {
    trackingNumber: 'TRK123456789',
    status: 'in_transit',
    sender: 'Amazon Warehouse',
    recipient: 'John Doe',
    origin: 'Seattle, WA',
    destination: 'New York, NY',
    estimatedDelivery: '2025-11-20',
    currentLocation: 'Chicago, IL',
    weight: '2.5 kg',
    events: [
      {
        id: '1',
        status: 'pending',
        location: 'Seattle, WA',
        timestamp: '2025-11-15T08:00:00Z',
        description: 'Package information received'
      },
      {
        id: '2',
        status: 'picked_up',
        location: 'Seattle, WA',
        timestamp: '2025-11-15T14:30:00Z',
        description: 'Package picked up by courier'
      },
      {
        id: '3',
        status: 'in_transit',
        location: 'Portland, OR',
        timestamp: '2025-11-16T09:15:00Z',
        description: 'Package in transit'
      },
      {
        id: '4',
        status: 'in_transit',
        location: 'Chicago, IL',
        timestamp: '2025-11-17T11:45:00Z',
        description: 'Arrived at sorting facility'
      }
    ]
  },
  'TRK987654321': {
    trackingNumber: 'TRK987654321',
    status: 'delivered',
    sender: 'Best Buy',
    recipient: 'Jane Smith',
    origin: 'Los Angeles, CA',
    destination: 'San Francisco, CA',
    estimatedDelivery: '2025-11-16',
    currentLocation: 'San Francisco, CA',
    weight: '5.0 kg',
    events: [
      {
        id: '1',
        status: 'pending',
        location: 'Los Angeles, CA',
        timestamp: '2025-11-14T10:00:00Z',
        description: 'Package information received'
      },
      {
        id: '2',
        status: 'picked_up',
        location: 'Los Angeles, CA',
        timestamp: '2025-11-14T15:00:00Z',
        description: 'Package picked up by courier'
      },
      {
        id: '3',
        status: 'in_transit',
        location: 'Bakersfield, CA',
        timestamp: '2025-11-15T08:30:00Z',
        description: 'Package in transit'
      },
      {
        id: '4',
        status: 'out_for_delivery',
        location: 'San Francisco, CA',
        timestamp: '2025-11-16T07:00:00Z',
        description: 'Out for delivery'
      },
      {
        id: '5',
        status: 'delivered',
        location: 'San Francisco, CA',
        timestamp: '2025-11-16T14:22:00Z',
        description: 'Package delivered successfully'
      }
    ]
  },
  'TRK555444333': {
    trackingNumber: 'TRK555444333',
    status: 'delayed',
    sender: 'Walmart',
    recipient: 'Mike Johnson',
    origin: 'Dallas, TX',
    destination: 'Miami, FL',
    estimatedDelivery: '2025-11-19',
    currentLocation: 'Houston, TX',
    weight: '1.2 kg',
    events: [
      {
        id: '1',
        status: 'pending',
        location: 'Dallas, TX',
        timestamp: '2025-11-13T09:00:00Z',
        description: 'Package information received'
      },
      {
        id: '2',
        status: 'picked_up',
        location: 'Dallas, TX',
        timestamp: '2025-11-13T16:00:00Z',
        description: 'Package picked up by courier'
      },
      {
        id: '3',
        status: 'delayed',
        location: 'Houston, TX',
        timestamp: '2025-11-15T12:00:00Z',
        description: 'Package delayed due to weather conditions'
      }
    ]
  },
  'TRK111222333': {
    trackingNumber: 'TRK111222333',
    status: 'out_for_delivery',
    sender: 'Target',
    recipient: 'Sarah Williams',
    origin: 'Boston, MA',
    destination: 'Philadelphia, PA',
    estimatedDelivery: '2025-11-17',
    currentLocation: 'Philadelphia, PA',
    weight: '3.8 kg',
    events: [
      {
        id: '1',
        status: 'pending',
        location: 'Boston, MA',
        timestamp: '2025-11-16T07:00:00Z',
        description: 'Package information received'
      },
      {
        id: '2',
        status: 'picked_up',
        location: 'Boston, MA',
        timestamp: '2025-11-16T12:00:00Z',
        description: 'Package picked up by courier'
      },
      {
        id: '3',
        status: 'in_transit',
        location: 'Hartford, CT',
        timestamp: '2025-11-16T18:30:00Z',
        description: 'Package in transit'
      },
      {
        id: '4',
        status: 'out_for_delivery',
        location: 'Philadelphia, PA',
        timestamp: '2025-11-17T08:00:00Z',
        description: 'Out for delivery'
      }
    ]
  }
};

export function getPackageByTrackingNumber(trackingNumber: string): Package | null {
  return mockPackages[trackingNumber.toUpperCase()] || null;
}
