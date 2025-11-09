
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { UserRole } from '../types';

const DashboardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const CoursesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-9.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0v6" /></svg>;
const PaymentIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>;
const ResultsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;


const Sidebar: React.FC = () => {
    const { user } = useAuth();

    const baseLinkClasses = "flex items-center px-4 py-3 text-gray-600 dark:text-gray-300 hover:bg-primary/20 dark:hover:bg-primary/40 rounded-lg transition-colors duration-200";
    const activeLinkClasses = "bg-primary/20 dark:bg-primary/40 text-primary dark:text-white font-bold";

    const getLinkClass = ({ isActive }: { isActive: boolean }) => 
        isActive ? `${baseLinkClasses} ${activeLinkClasses}` : baseLinkClasses;

    const commonLinks = [
        { to: 'courses', icon: <CoursesIcon />, label: 'Courses' },
        { to: 'results', icon: <ResultsIcon />, label: 'Results' },
    ];

    const studentLinks = [
        { to: 'dashboard', icon: <DashboardIcon />, label: 'Dashboard' },
        ...commonLinks,
        { to: 'payment', icon: <PaymentIcon />, label: 'Fee Payment' },
    ];
    
    const staffLinks = [
        { to: 'dashboard', icon: <DashboardIcon />, label: 'Dashboard' },
        ...commonLinks,
    ];

    const adminLinks = [
        { to: 'dashboard', icon: <DashboardIcon />, label: 'Dashboard' },
        ...commonLinks,
    ];
    
    let links = [];
    let basePath = '';
    if (user?.role === UserRole.STUDENT) {
        links = studentLinks;
        basePath = '/student';
    } else if (user?.role === UserRole.STAFF) {
        links = staffLinks;
        basePath = '/staff';
    } else if (user?.role === UserRole.ADMIN) {
        links = adminLinks;
        basePath = '/admin';
    }

    return (
        <aside className="w-64 bg-white dark:bg-gray-800 shadow-xl flex-shrink-0">
            <div className="p-4">
                <h2 className="text-2xl font-bold text-primary text-center">Gemini Portal</h2>
            </div>
            <nav className="p-4 space-y-2">
                {links.map(link => (
                    <NavLink
                        key={link.to}
                        to={`${basePath}/${link.to}`}
                        className={getLinkClass}
                    >
                        {link.icon}
                        <span className="ml-3">{link.label}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
