
import React from 'react';

interface ActivityItem {
    id: string;
    description: string;
    detail: string;
    time: string;
}

interface RecentActivityProps {
    title: string;
    items: ActivityItem[];
}

const RecentActivity: React.FC<RecentActivityProps> = ({ title, items }) => {
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-100">{title}</h3>
            <ul className="space-y-4">
                {items.map(item => (
                    <li key={item.id} className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-700 dark:text-gray-200">{item.description}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{item.detail}</p>
                        </div>
                        <span className="text-sm text-gray-400 dark:text-gray-500">{item.time}</span>
                    </li>
                ))}
                 {items.length === 0 && <p className="text-gray-500 dark:text-gray-400">No recent activity.</p>}
            </ul>
        </div>
    );
};

export default RecentActivity;
