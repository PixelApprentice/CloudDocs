import clsx from 'clsx';
// import { LucideProps } from 'lucide-react'; 
// import React from 'react';

interface StatsCardProps {
    title: string;
    value: string | number;
    change?: string;
    trend?: 'up' | 'down' | 'neutral';
    icon: any;
    color?: string;
}

export default function StatsCard({ title, value, change, trend, icon: Icon, color = 'text-primary-600' }: StatsCardProps) {
    return (
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <div className="mt-1 flex items-baseline">
                        <p className="text-3xl font-semibold text-gray-900">{value}</p>
                    </div>
                </div>
                <div className={clsx("p-3 rounded-lg bg-gray-50", color)}>
                    <Icon className="h-6 w-6" />
                </div>
            </div>
            {change && (
                <div className="mt-4">
                    <div className="flex items-center text-sm">
                        <span className={clsx("font-medium", trend === 'up' ? 'text-green-600' : 'text-red-600')}>
                            {change}
                        </span>
                        <span className="text-gray-500 ml-2">from last week</span>
                    </div>
                </div>
            )}
        </div>
    );
}
