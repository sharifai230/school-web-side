
import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import type { Staff, Course } from '../types';
import { getStaffCourses } from '../services/api';

const StaffDashboard: React.FC = () => {
    const { user } = useAuth();
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourses = async () => {
            if(user) {
                setLoading(true);
                const staffCourses = await getStaffCourses(user.id);
                setCourses(staffCourses);
                setLoading(false);
            }
        };
        fetchCourses();
    }, [user]);

    if (!user) return null;
    const staff = user as Staff;
    
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Staff Dashboard</h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">Welcome, {staff.name} ({staff.staffRole})</p>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-4">My Assigned Courses</h2>
                {loading ? <p>Loading courses...</p> : 
                courses.length > 0 ? (
                    <ul className="space-y-3">
                        {courses.map(course => (
                            <li key={course.id} className="p-4 bg-light dark:bg-gray-700 rounded-lg flex justify-between items-center">
                                <div>
                                    <span className="font-bold text-primary">{course.code}</span> - <span className="text-gray-700 dark:text-gray-200">{course.title}</span>
                                </div>
                                <span className="text-sm text-gray-500">{course.unit} Units</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-gray-500">You are not assigned to any courses.</p>
                )}
            </div>
        </div>
    );
};

export default StaffDashboard;
