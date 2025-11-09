
import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import type { Course } from '../types';
import { getAllCourses, enrollCourse, dropCourse } from '../services/api';
import CourseCard from '../components/CourseCard';
import { UserRole } from '../types';

const CoursesPage: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const allCourses = await getAllCourses();
      setCourses(allCourses);
      // In a real app, you'd fetch the student's actual enrolled courses
      if (user?.role === UserRole.STUDENT) {
        // Mocking enrolled courses
        const initialEnrolled = new Set<string>();
        if(allCourses.length > 0) initialEnrolled.add(allCourses[0].id);
        setEnrolledCourseIds(initialEnrolled);
      }
      setLoading(false);
    };
    fetchData();
  }, [user]);

  const handleEnroll = async (courseId: string) => {
    if (!user) return;
    await enrollCourse(user.id, courseId);
    setEnrolledCourseIds(prev => new Set(prev).add(courseId));
    alert(`Enrolled in course ${courseId}`);
  };

  const handleDrop = async (courseId: string) => {
    if (!user) return;
    await dropCourse(user.id, courseId);
    setEnrolledCourseIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(courseId);
        return newSet;
    });
    alert(`Dropped course ${courseId}`);
  };
  
  const handleManage = (course: Course) => {
    alert(`Managing course: ${course.title}`);
  };
  
  if (loading) return <div className="text-center p-10">Loading courses...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Available Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <CourseCard 
            key={course.id}
            course={course}
            onEnroll={handleEnroll}
            onDrop={handleDrop}
            onManage={handleManage}
            isEnrolled={enrolledCourseIds.has(course.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default CoursesPage;
