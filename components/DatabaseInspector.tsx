
import React, { useState } from 'react';
import { User, Job, Application } from '../types';

interface DatabaseInspectorProps {
  users: User[];
  jobs: Job[];
  applications: Application[];
}

const DatabaseInspector: React.FC<DatabaseInspectorProps> = ({ users, jobs, applications }) => {
  const [activeTable, setActiveTable] = useState<'users' | 'jobs' | 'applications'>('users');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-black text-slate-800">Database Inspector</h1>
        <p className="text-slate-500">View all raw data currently stored in the system.</p>
      </header>

      <div className="flex gap-4 border-b border-slate-200">
        <button 
          onClick={() => setActiveTable('users')}
          className={`pb-4 px-2 text-sm font-bold uppercase tracking-widest transition-all relative ${activeTable === 'users' ? 'text-blue-600' : 'text-slate-400'}`}
        >
          Users ({users.length})
          {activeTable === 'users' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full"></div>}
        </button>
        <button 
          onClick={() => setActiveTable('jobs')}
          className={`pb-4 px-2 text-sm font-bold uppercase tracking-widest transition-all relative ${activeTable === 'jobs' ? 'text-blue-600' : 'text-slate-400'}`}
        >
          Jobs ({jobs.length})
          {activeTable === 'jobs' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full"></div>}
        </button>
        <button 
          onClick={() => setActiveTable('applications')}
          className={`pb-4 px-2 text-sm font-bold uppercase tracking-widest transition-all relative ${activeTable === 'applications' ? 'text-blue-600' : 'text-slate-400'}`}
        >
          Applications ({applications.length})
          {activeTable === 'applications' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full"></div>}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          {activeTable === 'users' && (
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">ID</th>
                  <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">Name</th>
                  <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">Email</th>
                  <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">Role</th>
                  <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">Location</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4 font-mono text-[10px] text-slate-400">{u.id}</td>
                    <td className="px-6 py-4 font-bold text-slate-700">{u.name}</td>
                    <td className="px-6 py-4 text-slate-500">{u.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-black uppercase ${u.role === 'RECRUITER' ? 'bg-indigo-50 text-indigo-600' : 'bg-blue-50 text-blue-600'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{u.location || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTable === 'jobs' && (
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">Title</th>
                  <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">Company</th>
                  <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">Location</th>
                  <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">Salary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {jobs.map(j => (
                  <tr key={j.id} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4 font-bold text-slate-700">{j.title}</td>
                    <td className="px-6 py-4 text-blue-600 font-medium">{j.company}</td>
                    <td className="px-6 py-4 text-slate-500">{j.location}</td>
                    <td className="px-6 py-4 text-slate-500">{j.salary || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTable === 'applications' && (
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">Date</th>
                  <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">Job ID</th>
                  <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">Candidate ID</th>
                  <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">AI Score</th>
                  <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase">Status</th>
                </tr>              
              </thead>
              <tbody className="divide-y divide-slate-50">
                {applications.map(a => (
                  <tr key={a.id} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4 text-slate-500">{a.appliedDate}</td>
                    <td className="px-6 py-4 font-mono text-[10px] text-slate-400">{a.jobId}</td>
                    <td className="px-6 py-4 font-mono text-[10px] text-slate-400">{a.candidateId}</td>
                    <td className="px-6 py-4 font-black text-blue-600">{a.aiScore}%</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold text-slate-600">
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default DatabaseInspector;
