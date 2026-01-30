
import React, { useState, useEffect } from 'react';
import { User, UserRole, Job, Application, ApplicationStatus } from './types';
import { db } from './database';
import Navbar from './components/Navbar';
import AuthView from './components/AuthView';
import Dashboard from './components/Dashboard';
import JobList from './components/JobList';
import ApplicationTracker from './components/ApplicationTracker';
import RecruiterDashboard from './components/RecruiterDashboard';
import JobAlerts from './components/JobAlerts';
import CandidateProfile from './components/CandidateProfile';
import DatabaseInspector from './components/DatabaseInspector';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [view, setView] = useState<'auth' | 'jobs' | 'applications' | 'dashboard' | 'alerts' | 'profile' | 'database'>('auth');

  useEffect(() => {
    const loadedUser = db.getCurrentUser();
    if (loadedUser) {
      setCurrentUser(loadedUser);
      setView('dashboard');
    }
    refreshData();
  }, []);

  const refreshData = () => {
    setAllUsers(db.getUsers());
    setJobs(db.getJobs());
    setApplications(db.getApplications());
  };

  const handleLogin = (user: User) => {
    db.setCurrentUser(user);
    setCurrentUser(user);
    setView('dashboard');
    refreshData();
  };

  const handleRegister = (newUser: User) => {
    db.saveUser(newUser);
    refreshData();
  };

  const handleLogout = () => {
    db.setCurrentUser(null);
    setCurrentUser(null);
    setView('auth');
  };

  const handleAccountDeletion = () => {
    if (currentUser) {
      db.deleteUser(currentUser.id);
      handleLogout();
    }
  };

  const handleApply = (newApp: Application) => {
    db.addApplication(newApp);
    refreshData();
  };

  const handlePostJob = (newJob: Job) => {
    db.addJob(newJob);
    refreshData();
  };

  const handleUpdateStatus = (appId: string, newStatus: ApplicationStatus) => {
    db.updateApplicationStatus(appId, newStatus);
    refreshData();
  };

  const handleUpdateUser = (updatedUser: User) => {
    db.saveUser(updatedUser);
    db.setCurrentUser(updatedUser);
    setCurrentUser(updatedUser);
    refreshData();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {currentUser && (
        <Navbar 
          user={currentUser} 
          onLogout={handleLogout} 
          activeView={view} 
          setView={setView} 
        />
      )}

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {(!currentUser || view === 'auth') && (
          <AuthView 
            onLogin={handleLogin} 
            onRegister={handleRegister}
            existingUsers={allUsers} 
          />
        )}

        {currentUser && view === 'database' && (
          <DatabaseInspector 
            users={allUsers} 
            jobs={jobs} 
            applications={applications} 
          />
        )}

        {currentUser?.role === UserRole.CANDIDATE && view !== 'auth' && view !== 'database' && (
          <>
            {view === 'dashboard' && (
              <Dashboard 
                user={currentUser} 
                applications={applications.filter(a => a.candidateId === currentUser.id)}
                jobs={jobs}
              />
            )}
            {view === 'jobs' && (
              <JobList 
                user={currentUser} 
                jobs={jobs} 
                applications={applications.filter(a => a.candidateId === currentUser.id)} 
                onApply={handleApply} 
              />
            )}
            {view === 'applications' && (
              <ApplicationTracker 
                applications={applications.filter(a => a.candidateId === currentUser.id)} 
                jobs={jobs}
              />
            )}
            {view === 'alerts' && (
              <JobAlerts 
                user={currentUser} 
                onUpdateUser={handleUpdateUser} 
              />
            )}
            {view === 'profile' && (
              <CandidateProfile 
                user={currentUser}
                onUpdate={handleUpdateUser}
                onDeleteAccount={handleAccountDeletion}
              />
            )}
          </>
        )}

        {currentUser?.role === UserRole.RECRUITER && view !== 'auth' && view !== 'database' && (
          <RecruiterDashboard 
            user={currentUser}
            jobs={jobs.filter(j => j.recruiterId === currentUser.id)}
            applications={applications}
            onPostJob={handlePostJob}
            onUpdateStatus={handleUpdateStatus}
            onDeleteAccount={handleAccountDeletion}
          />
        )}
      </main>
    </div>
  );
};

export default App;
