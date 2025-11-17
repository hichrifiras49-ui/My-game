import { TrackingStatus } from '@/lib/types';

interface StatusBadgeProps {
  status: TrackingStatus;
}

const statusConfig: Record<TrackingStatus, { label: string; color: string; bg: string }> = {
  pending: {
    label: 'Pending',
    color: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.1)'
  },
  picked_up: {
    label: 'Picked Up',
    color: '#3b82f6',
    bg: 'rgba(59, 130, 246, 0.1)'
  },
  in_transit: {
    label: 'In Transit',
    color: '#8b5cf6',
    bg: 'rgba(139, 92, 246, 0.1)'
  },
  out_for_delivery: {
    label: 'Out for Delivery',
    color: '#06b6d4',
    bg: 'rgba(6, 182, 212, 0.1)'
  },
  delivered: {
    label: 'Delivered',
    color: '#10b981',
    bg: 'rgba(16, 185, 129, 0.1)'
  },
  delayed: {
    label: 'Delayed',
    color: '#ef4444',
    bg: 'rgba(239, 68, 68, 0.1)'
  },
  failed: {
    label: 'Failed',
    color: '#dc2626',
    bg: 'rgba(220, 38, 38, 0.1)'
  }
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
      style={{
        color: config.color,
        backgroundColor: config.bg
      }}
    >
      {config.label}
    </span>
  );
}
