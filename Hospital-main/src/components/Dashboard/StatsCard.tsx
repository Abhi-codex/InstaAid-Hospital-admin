import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: number;
  total?: number;
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'yellow' | 'red';
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

const colorClasses = {
  blue: 'from-blue-50 to-blue-100 border-blue-200 text-blue-600',
  green: 'from-green-50 to-green-100 border-green-200 text-green-600',
  yellow: 'from-yellow-50 to-yellow-100 border-yellow-200 text-yellow-600',
  red: 'from-red-50 to-red-100 border-red-200 text-red-600',
};

const iconColorClasses = {
  blue: 'text-blue-600',
  green: 'text-green-600',
  yellow: 'text-yellow-600',
  red: 'text-red-600',
};

const StatsCard: React.FC<StatsCardProps> = ({ title, value, total, icon, color, trend }) => {
  return (
    <div className={`bg-gradient-to-r ${colorClasses[color]} p-6 rounded-xl border`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm font-medium ${iconColorClasses[color]}`}>{title}</p>
          <div className="mt-2">
            <p className={`text-3xl font-bold ${iconColorClasses[color].replace('600', '800')}`}>
              {value}{total && <span className="text-lg">/{total}</span>}
            </p>
            {trend && (
              <div className="flex items-center mt-1">
                {trend.isPositive ? (
                  <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                )}
                <span className={`text-xs ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {trend.value}% vs last week
                </span>
              </div>
            )}
          </div>
        </div>
        <div className={iconColorClasses[color]}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;