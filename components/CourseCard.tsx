
import React from 'react';
import type { Course } from '../types';
import { useAuth } from '../hooks/useAuth';
import { UserRole } from '../types';

interface CourseCardProps {
    course: Course;
    onEnroll: (courseId: string) => void;
    onDrop: (courseId: string) => void;
    onManage: (course: Course) => void;
    isEnrolled: boolean;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onEnroll, onDrop, onManage, isEnrolled }) => {
    const { user } = useAuth();
    
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 flex flex-col justify-between transition-shadow hover:shadow-xl">
            <div>
                <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-primary dark:text-indigo-400">{course.title}</h3>
                    <span className="bg-secondary/20 text-secondary dark:bg-secondary/30 dark:text-green-300 text-xs font-semibold px-2.5 py-0.5 rounded-full">{course.code}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mt-2">Department: {course.department}</p>
                <p className="text-gray-500 dark:text-gray-400">Units: {course.unit}</p>
            </div>
            <div className="mt-6">
                {user?.role === UserRole.STUDENT && (
                    isEnrolled ? (
                        <button 
                            onClick={() => onDrop(course.id)}
                            className="w-full bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition duration-300"
                        >
                            Drop Course
                        </button>
                    ) : (
                        <button 
                            onClick={() => onEnroll(course.id)}
                            className="w-full bg-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition duration-300"
                        >
                            Enroll
                        </button>
                    )
                )}
                {user?.role === UserRole.ADMIN && (
                    <button 
                        onClick={() => onManage(course)}
                        className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-300"
                    >
                        Manage
                    </button>
                )}
            </div>
        </div>
    );
};

export default CourseCard;
