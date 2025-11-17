import { Package } from '@/lib/types';
import StatusBadge from './StatusBadge';

interface PackageCardProps {
  package: Package;
}

export default function PackageCard({ package: pkg }: PackageCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
            Tracking Number
          </h3>
          <p className="text-2xl font-mono font-semibold text-blue-600 dark:text-blue-400">
            {pkg.trackingNumber}
          </p>
        </div>
        <StatusBadge status={pkg.status} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="space-y-3">
          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              From
            </p>
            <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">
              {pkg.sender}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300">{pkg.origin}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              To
            </p>
            <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">
              {pkg.recipient}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300">{pkg.destination}</p>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Current Location
            </p>
            <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">
              {pkg.currentLocation}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Estimated Delivery
            </p>
            <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">
              {formatDate(pkg.estimatedDelivery)}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Weight
            </p>
            <p className="text-sm font-semibold text-gray-900 dark:text-white mt-1">
              {pkg.weight}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
