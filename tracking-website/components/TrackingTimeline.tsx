'use client';

import { TrackingEvent } from '@/lib/types';

interface TrackingTimelineProps {
  events: TrackingEvent[];
}

const statusColors: Record<string, string> = {
  pending: '#f59e0b',
  picked_up: '#3b82f6',
  in_transit: '#8b5cf6',
  out_for_delivery: '#06b6d4',
  delivered: '#10b981',
  delayed: '#ef4444',
  failed: '#dc2626'
};

export default function TrackingTimeline({ events }: TrackingTimelineProps) {
  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="relative">
      {events.map((event, index) => {
        const isLast = index === events.length - 1;
        const color = statusColors[event.status] || '#6b7280';

        return (
          <div key={event.id} className="relative pb-8">
            {!isLast && (
              <div
                className="absolute left-4 top-4 -ml-px h-full w-0.5"
                style={{ backgroundColor: 'rgba(107, 114, 128, 0.2)' }}
              />
            )}
            <div className="relative flex items-start group">
              <div className="flex items-center">
                <div
                  className="h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white dark:ring-gray-900"
                  style={{ backgroundColor: color }}
                >
                  <div className="h-3 w-3 rounded-full bg-white" />
                </div>
              </div>
              <div className="ml-4 flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {event.description}
                  </p>
                  <span className="text-xs text-gray-500 dark:text-gray-400 ml-2 whitespace-nowrap">
                    {formatDate(event.timestamp)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  {event.location}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
