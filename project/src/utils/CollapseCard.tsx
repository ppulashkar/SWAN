import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface CollapseCardProps {
  title: string;
  icon: React.ReactNode;
  status: any;
  children: React.ReactNode;
  isLoading?: boolean;
  defaultExpanded?: boolean;
}

const CollapseCard: React.FC<CollapseCardProps> = ({
  title,
  icon,
  status,
  children,
  isLoading = false,
  defaultExpanded = false,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);

  useEffect(() => {
    if (defaultExpanded) {
      setExpanded(true);
    }
  }, [defaultExpanded]);

  const toggle = () => {
    if (!isLoading) setExpanded(!expanded);
  };

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={toggle}
        className={`w-full px-4 py-3 flex items-center justify-between text-left transition-colors ${status?.bgLightColor} ${isLoading
          ? 'cursor-not-allowed opacity-60'
          : 'hover:bg-gray-50 cursor-pointer'
          }`}
      >
        <div className="flex items-center gap-3">
          {icon}
          <div>
            <h3 className="font-medium text-gray-900">{title}</h3>
            <p className="text-sm text-gray-500">
              {isLoading && (
                'Waiting for completion...'
              )}

              {!expanded && !isLoading && (
                <span className="text-green-800 font-medium animate-pulse">
                  Expand to see details...
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`px-2 py-1 text-xs font-medium rounded-full ${status?.textDeepColor}`}
          >
            {status?.statusText?.toUpperCase()}
          </span>
          {!isLoading && (
            <div className="text-gray-400">
              {expanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </div>
          )}
        </div>
      </button>
      {expanded && !isLoading && (
        <div className="px-4 pb-4 border-t border-gray-100 bg-gray-50">
          <div className="pt-3">{children}</div>
        </div>
      )}
    </div>
  );
};

export default CollapseCard;

