
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';

type RegisterType = 'STUDENT' | 'STAFF';

const RegisterPage: React.FC = () => {
    const [registerType, setRegisterType] = useState<RegisterType>('STUDENT');
    const [formData, setFormData] = useState({});
    const [error, setError] = useState('');
    const { register, loading } = useAuth();
    const navigate = useNavigate();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            const user = await register(formData, registerType);
            if (user) {
                navigate('/');
            } else {
                setError('Registration failed. Please check your details.');
            }
        } catch (err) {
            setError('An error occurred during registration.');
        }
    };
    
    const commonFields = (
      <>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
              <input type="email" name="email" onChange={handleInputChange} required className="mt-1 block w-full input-style" />
          </div>
          <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
              <input type="password" name="password" onChange={handleInputChange} required className="mt-1 block w-full input-style" />
          </div>
        </div>
      </>
    );

    const studentFields = (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">First Name</label>
                    <input type="text" name="firstName" onChange={handleInputChange} required className="mt-1 block w-full input-style" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</label>
                    <input type="text" name="lastName" onChange={handleInputChange} required className="mt-1 block w-full input-style" />
                </div>
            </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Department</label>
                    <input type="text" name="department" onChange={handleInputChange} required className="mt-1 block w-full input-style" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Level</label>
                    <input type="number" name="level" onChange={handleInputChange} required className="mt-1 block w-full input-style" />
                </div>
            </div>
            {commonFields}
        </>
    );

    const staffFields = (
        <>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                <input type="text" name="name" onChange={handleInputChange} required className="mt-1 block w-full input-style" />
            </div>
            {commonFields}
        </>
    );

    return (
        <div className="min-h-screen flex items-center justify-center bg-light dark:bg-dark p-4">
            <div className="max-w-2xl w-full bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl">
                <h2 className="text-3xl font-bold text-center text-primary dark:text-indigo-400 mb-6">Create Account</h2>
                
                <div className="flex justify-center border-b border-gray-200 dark:border-gray-700 mb-6">
                    <button onClick={() => setRegisterType('STUDENT')} className={`px-6 py-2 font-medium text-sm ${registerType === 'STUDENT' ? 'border-b-2 border-primary text-primary' : 'text-gray-500'}`}>Student</button>
                    <button onClick={() => setRegisterType('STAFF')} className={`px-6 py-2 font-medium text-sm ${registerType === 'STAFF' ? 'border-b-2 border-primary text-primary' : 'text-gray-500'}`}>Staff</button>
                </div>
                
                {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-center">{error}</p>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <style>{`.input-style { all: unset; box-sizing: border-box; width: 100%; margin-top: 0.25rem; padding: 0.5rem 0.75rem; background-color: rgb(255 255 255); border: 1px solid rgb(209 213 219); border-radius: 0.375rem; box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05); } .dark .input-style { background-color: rgb(55 65 81); border-color: rgb(75 85 99); color: white; }`}</style>
                    {registerType === 'STUDENT' ? studentFields : staffFields}
                    <button type="submit" disabled={loading} className="w-full mt-6 flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:bg-indigo-300">
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </form>
                <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-primary hover:text-indigo-500">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
