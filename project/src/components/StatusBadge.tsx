import React from 'react';
import { CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: 'Pending' | 'Approved' | 'Rejected' | 'Under Review';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'Approved':
        return {
          icon: CheckCircle,
          className: 'bg-green-100 text-green-800',
          text: 'Approved',
        };
      case 'Rejected':
        return {
          icon: XCircle,
          className: 'bg-red-100 text-red-800',
          text: 'Rejected',
        };
      case 'Under Review':
        return {
          icon: AlertCircle,
          className: 'bg-blue-100 text-blue-800',
          text: 'Under Review',
        };
      default:
        return {
          icon: Clock,
          className: 'bg-amber-100 text-amber-800',
          text: 'Pending',
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
      <Icon className="w-3 h-3 mr-1" />
      {config.text}
    </span>
  );
};