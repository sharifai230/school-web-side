
import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import type { Course, Student } from '../types';
import { getStudentCourses } from '../services/api';
import { Link } from 'react-router-dom';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      if (user) {
        setLoading(true);
        const studentCourses = await getStudentCourses(user.id);
        setCourses(studentCourses);
        setLoading(false);
      }
    };
    fetchCourses();
  }, [user]);

  if (!user) return null;
  const student = user as Student;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
        Welcome, {student.firstName} {student.lastName}!
      </h1>
      <p className="text-gray-500 dark:text-gray-400 mb-6">Matric No: {student.matricNo}</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-2">Department</h2>
          <p className="text-lg text-primary">{student.department}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-2">Level</h2>
          <p className="text-lg text-primary">{student.level}00</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg flex flex-col justify-center items-center">
            <Link to="/student/payment" className="w-full text-center bg-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-green-600 transition duration-300">
                Pay School Fees
            </Link>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">My Registered Courses</h2>
        {loading ? (
          <p>Loading your courses...</p>
        ) : courses.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Course Code</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Course Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Units</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {courses.map(course => (
                  <tr key={course.id}>
                    <td className="px-6 py-4 whitespace-nowrap">{course.code}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{course.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{course.unit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">You have not registered any courses yet. <Link to="/student/courses" className="text-primary hover:underline">Register Courses</Link></p>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
