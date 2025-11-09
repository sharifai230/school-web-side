
import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import type { Result } from '../types';
import { getStudentResults, getAllCourses, uploadResult } from '../services/api';
import { UserRole } from '../types';

const StudentResultsView: React.FC<{ studentId: string }> = ({ studentId }) => {
    const [results, setResults] = useState<Result[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            setLoading(true);
            const studentResults = await getStudentResults(studentId);
            setResults(studentResults);
            setLoading(false);
        };
        fetchResults();
    }, [studentId]);

    if (loading) return <p>Loading results...</p>;

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">My Results</h2>
            {results.length > 0 ? (
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="th-style">Course ID</th>
                                <th className="th-style">Score</th>
                                <th className="th-style">Grade</th>
                                <th className="th-style">Session</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {results.map(res => (
                                <tr key={res.id}>
                                    <td className="td-style">{res.courseId}</td>
                                    <td className="td-style">{res.score}</td>
                                    <td className="td-style font-bold">{res.grade}</td>
                                    <td className="td-style">{res.session}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : <p>No results found.</p>}
        </div>
    );
};

const StaffResultsView: React.FC = () => {
    const [courses, setCourses] = useState<Awaited<ReturnType<typeof getAllCourses>>>([]);
    
    useEffect(() => {
        getAllCourses().then(setCourses);
    }, []);
    
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());
        try {
            await uploadResult(data);
            alert('Result uploaded successfully!');
            e.currentTarget.reset();
        } catch (error) {
            alert('Failed to upload result.');
        }
    };
    
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Upload Student Result</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                 <style>{`.input-style { all: unset; box-sizing: border-box; width: 100%; margin-top: 0.25rem; padding: 0.5rem 0.75rem; background-color: rgb(255 255 255); border: 1px solid rgb(209 213 219); border-radius: 0.375rem; box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05); } .dark .input-style { background-color: rgb(55 65 81); border-color: rgb(75 85 99); color: white; }`}</style>
                <div>
                    <label>Student Matric No</label>
                    <input name="matricNo" required className="mt-1 block w-full input-style" />
                </div>
                <div>
                    <label>Course</label>
                    <select name="courseId" required className="mt-1 block w-full input-style">
                        {courses.map(c => <option key={c.id} value={c.code}>{c.code} - {c.title}</option>)}
                    </select>
                </div>
                <div>
                    <label>Score</label>
                    <input name="score" type="number" min="0" max="100" required className="mt-1 block w-full input-style" />
                </div>
                <div>
                    <label>Session</label>
                    <input name="session" placeholder="e.g., 2023/2024" required className="mt-1 block w-full input-style" />
                </div>
                <button type="submit" className="w-full bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 transition duration-300">Upload Result</button>
            </form>
        </div>
    );
};

const ResultsPage: React.FC = () => {
    const { user } = useAuth();

    return (
        <div>
            <style>{`.th-style { padding: 0.75rem 1.5rem; text-align: left; font-size: 0.75rem; font-weight: 500; color: rgb(107 114 128); text-transform: uppercase; letter-spacing: 0.05em; } .dark .th-style { color: rgb(209 213 219); } .td-style { padding: 1rem 1.5rem; white-space: nowrap; }`}</style>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Results</h1>
            {user?.role === UserRole.STUDENT && <StudentResultsView studentId={user.id} />}
            {(user?.role === UserRole.STAFF || user?.role === UserRole.ADMIN) && <StaffResultsView />}
        </div>
    );
};

export default ResultsPage;
