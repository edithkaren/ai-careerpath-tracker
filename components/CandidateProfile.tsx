
import React, { useState, useRef } from 'react';
import { User, Education, Experience, Certification, SocialLink } from '../types';

interface CandidateProfileProps {
  user: User;
  onUpdate: (updatedUser: User) => void;
  onDeleteAccount: () => void;
}

const PLATFORMS = [
  'LinkedIn', 'GitHub', 'LeetCode', 'CodeChef', 'HackerRank', 'Vercel', 'Behance', 'Portfolio', 'X/Twitter', 'Instagram', 'Medium', 'Stack Overflow'
];

const CandidateProfile: React.FC<CandidateProfileProps> = ({ user, onUpdate, onDeleteAccount }) => {
  const [profile, setProfile] = useState<User>(user);
  const [activeTab, setActiveTab] = useState<'about' | 'experience' | 'education' | 'certifications' | 'socials' | 'settings'>('about');
  const [isUploading, setIsUploading] = useState(false);
  const resumeInputRef = useRef<HTMLInputElement>(null);

  // Form States for adding new items
  const [newEdu, setNewEdu] = useState<Education>({ school: '', degree: '', year: '' });
  const [newExp, setNewExp] = useState<Experience>({ company: '', role: '', duration: '', description: '' });
  const [newCert, setNewCert] = useState<Certification>({ name: '', issuer: '', link: '', date: '' });
  const [newSocial, setNewSocial] = useState<SocialLink>({ platform: 'GitHub', url: '' });

  // Security states
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwError, setPwError] = useState('');
  const [pwSuccess, setPwSuccess] = useState('');

  const handleSave = () => {
    onUpdate(profile);
    const btn = document.getElementById('save-profile-btn');
    if (btn) {
      const originalText = (btn as HTMLButtonElement).innerText;
      (btn as HTMLButtonElement).innerText = 'Saved!';
      btn.classList.add('bg-emerald-500', 'text-white');
      btn.classList.remove('bg-white', 'text-blue-900');
      setTimeout(() => {
        (btn as HTMLButtonElement).innerText = originalText;
        btn.classList.remove('bg-emerald-500', 'text-white');
        btn.classList.add('bg-white', 'text-blue-900');
      }, 2000);
    }
  };

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file only.');
      return;
    }
    setIsUploading(true);
    setTimeout(() => {
      setProfile({ ...profile, resumeFileName: file.name });
      setIsUploading(false);
    }, 1500);
  };

  const addItem = (type: 'education' | 'experience' | 'certifications' | 'socialLinks') => {
    if (type === 'education') {
      if (!newEdu.school || !newEdu.degree) return;
      setProfile({ ...profile, education: [...(profile.education || []), newEdu] });
      setNewEdu({ school: '', degree: '', year: '' });
    } else if (type === 'experience') {
      if (!newExp.company || !newExp.role) return;
      setProfile({ ...profile, experience: [...(profile.experience || []), newExp] });
      setNewExp({ company: '', role: '', duration: '', description: '' });
    } else if (type === 'certifications') {
      if (!newCert.name || !newCert.issuer) return;
      setProfile({ ...profile, certifications: [...(profile.certifications || []), newCert] });
      setNewCert({ name: '', issuer: '', link: '', date: '' });
    } else if (type === 'socialLinks') {
      if (!newSocial.url) return;
      setProfile({ ...profile, socialLinks: [...(profile.socialLinks || []), newSocial] });
      setNewSocial({ platform: 'GitHub', url: '' });
    }
  };

  const removeItem = (type: 'education' | 'experience' | 'certifications' | 'socialLinks', index: number) => {
    const list = [...(profile[type] as any[])];
    list.splice(index, 1);
    setProfile({ ...profile, [type]: list });
  };

  const handlePasswordReset = (e: React.FormEvent) => {
    e.preventDefault();
    setPwError('');
    setPwSuccess('');
    if (newPassword.length < 6) {
      setPwError('Password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError('Passwords do not match.');
      return;
    }
    setProfile({ ...profile, password: newPassword });
    setPwSuccess('Password updated successfully!');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you absolutely sure? This will delete your profile and all application history forever.')) {
      onDeleteAccount();
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50 overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-12 text-white relative overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
            <div className="flex items-center gap-8">
              <div className="w-28 h-28 bg-white/10 backdrop-blur-xl rounded-[2rem] flex items-center justify-center text-5xl font-black border border-white/20 shadow-2xl">
                {profile.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-5xl font-black tracking-tight mb-2">{profile.name}</h1>
                <div className="flex flex-wrap gap-4 items-center">
                  <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold border border-white/10 flex items-center gap-2">
                    {profile.location || 'Location Not Set'}
                  </span>
                  <span className="bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold border border-white/10 flex items-center gap-2">
                    {profile.email}
                  </span>
                </div>
              </div>
            </div>
            <button id="save-profile-btn" onClick={handleSave} className="bg-white text-blue-900 px-10 py-4 rounded-2xl font-black hover:scale-105 transition-all shadow-2xl active:scale-95">
              Save Profile
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto border-b border-slate-100 bg-white sticky top-0 z-20 px-6 no-scrollbar">
          {(['about', 'experience', 'education', 'certifications', 'socials', 'settings'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-6 text-[11px] font-black uppercase tracking-[0.2em] whitespace-nowrap transition-all relative group ${
                activeTab === tab ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab}
              <div className={`absolute bottom-0 left-0 right-0 h-1.5 bg-blue-600 rounded-t-full transition-all duration-300 ${activeTab === tab ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50 opacity-30'}`}></div>
            </button>
          ))}
        </div>

        <div className="p-12">
          {activeTab === 'about' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 animate-in fade-in duration-500">
              <div className="lg:col-span-2 space-y-10">
                <div className="space-y-6">
                  <h3 className="text-xl font-black text-slate-800 tracking-tight">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                      <input className="w-full px-6 py-4 border-2 border-slate-100 rounded-2xl font-semibold text-slate-700 outline-none focus:border-blue-500" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Location</label>
                      <input className="w-full px-6 py-4 border-2 border-slate-100 rounded-2xl font-semibold text-slate-700 outline-none focus:border-blue-500" value={profile.location || ''} onChange={e => setProfile({...profile, location: e.target.value})} placeholder="City, Country" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone</label>
                      <input className="w-full px-6 py-4 border-2 border-slate-100 rounded-2xl font-semibold text-slate-700 outline-none focus:border-blue-500" value={profile.phone || ''} onChange={e => setProfile({...profile, phone: e.target.value})} placeholder="+91 ..." />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email (Read Only)</label>
                      <input disabled className="w-full px-6 py-4 border-2 border-slate-100 rounded-2xl bg-slate-50 text-slate-400 font-semibold cursor-not-allowed" value={profile.email} />
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <h3 className="text-xl font-black text-slate-800 tracking-tight">Professional Bio</h3>
                  <textarea className="w-full h-48 px-8 py-6 border-2 border-slate-100 rounded-3xl font-medium text-slate-600 leading-relaxed resize-none focus:border-indigo-500 outline-none" value={profile.bio || ''} onChange={e => setProfile({...profile, bio: e.target.value})} placeholder="Tell your professional story..." />
                </div>
              </div>
              <div className="space-y-8">
                <h3 className="text-xl font-black text-slate-800 tracking-tight">Resume (PDF)</h3>
                <div onClick={() => resumeInputRef.current?.click()} className="border-4 border-dashed rounded-[2rem] p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:bg-blue-50">
                  <input type="file" ref={resumeInputRef} className="hidden" accept="application/pdf" onChange={handleResumeUpload} />
                  {isUploading ? <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div> : (
                    <>
                      <p className="text-slate-800 font-bold">{profile.resumeFileName || 'Click to Upload'}</p>
                      <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">Max 5MB • PDF Only</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'experience' && (
            <div className="space-y-12">
              <div className="bg-blue-50/50 p-10 rounded-[2.5rem] border border-blue-100 space-y-6">
                <h3 className="text-xl font-black text-slate-800 tracking-tight">Add Work Experience</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <input className="px-6 py-4 rounded-2xl border-2 border-white bg-white/80 outline-none focus:border-blue-500 font-semibold" placeholder="Role" value={newExp.role} onChange={e => setNewExp({...newExp, role: e.target.value})} />
                  <input className="px-6 py-4 rounded-2xl border-2 border-white bg-white/80 outline-none focus:border-blue-500 font-semibold" placeholder="Company" value={newExp.company} onChange={e => setNewExp({...newExp, company: e.target.value})} />
                  <input className="px-6 py-4 rounded-2xl border-2 border-white bg-white/80 outline-none focus:border-blue-500 font-semibold" placeholder="Period" value={newExp.duration} onChange={e => setNewExp({...newExp, duration: e.target.value})} />
                  <button onClick={() => addItem('experience')} className="bg-blue-600 text-white font-black py-4 rounded-2xl hover:bg-blue-700 transition-all">Add to Profile</button>
                </div>
              </div>
              <div className="space-y-4">
                {(profile.experience || []).map((exp, idx) => (
                  <div key={idx} className="p-8 bg-white border-2 border-slate-50 rounded-[2rem] flex justify-between items-center group">
                    <div>
                      <h4 className="text-2xl font-black text-slate-800">{exp.role}</h4>
                      <p className="text-blue-600 font-bold">{exp.company}</p>
                      <p className="text-xs text-slate-400 font-bold uppercase mt-1">{exp.duration}</p>
                    </div>
                    <button onClick={() => removeItem('experience', idx)} className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">Remove</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'education' && (
            <div className="space-y-12">
              <div className="bg-indigo-50/50 p-10 rounded-[2.5rem] border border-indigo-100 space-y-6">
                <h3 className="text-xl font-black text-slate-800 tracking-tight">Add Education</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <input className="px-6 py-4 rounded-2xl border-2 border-white bg-white/80 outline-none focus:border-indigo-500 font-semibold" placeholder="University" value={newEdu.school} onChange={e => setNewEdu({...newEdu, school: e.target.value})} />
                  <input className="px-6 py-4 rounded-2xl border-2 border-white bg-white/80 outline-none focus:border-indigo-500 font-semibold" placeholder="Degree" value={newEdu.degree} onChange={e => setNewEdu({...newEdu, degree: e.target.value})} />
                  <input className="px-6 py-4 rounded-2xl border-2 border-white bg-white/80 outline-none focus:border-indigo-500 font-semibold" placeholder="Graduation Year" value={newEdu.year} onChange={e => setNewEdu({...newEdu, year: e.target.value})} />
                  <button onClick={() => addItem('education')} className="bg-indigo-600 text-white font-black py-4 rounded-2xl hover:bg-indigo-700 transition-all">Add to Profile</button>
                </div>
              </div>
              <div className="space-y-4">
                {(profile.education || []).map((edu, idx) => (
                  <div key={idx} className="p-8 bg-white border-2 border-slate-50 rounded-[2rem] flex justify-between items-center group">
                    <div>
                      <h4 className="text-2xl font-black text-slate-800">{edu.degree}</h4>
                      <p className="text-indigo-600 font-bold">{edu.school}</p>
                      <p className="text-xs text-slate-400 font-bold uppercase mt-1">Graduated {edu.year}</p>
                    </div>
                    <button onClick={() => removeItem('education', idx)} className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">Remove</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'socials' && (
            <div className="space-y-12">
              <div className="bg-slate-900 rounded-[2.5rem] p-12 text-white space-y-8">
                <div className="text-center space-y-2">
                  <h3 className="text-3xl font-black">Digital Presence</h3>
                  <p className="text-slate-400">Add your coding profiles, portfolios, and social accounts.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Platform</label>
                    <select className="w-full px-6 py-4 bg-white/10 border-2 border-white/10 rounded-2xl outline-none focus:border-blue-500 text-white font-bold" value={newSocial.platform} onChange={e => setNewSocial({...newSocial, platform: e.target.value})}>
                      {PLATFORMS.map(p => <option key={p} value={p} className="text-black">{p}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">URL</label>
                    <input className="w-full px-6 py-4 bg-white/10 border-2 border-white/10 rounded-2xl outline-none focus:border-blue-500 text-white" placeholder="https://..." value={newSocial.url} onChange={e => setNewSocial({...newSocial, url: e.target.value})} />
                  </div>
                  <button onClick={() => addItem('socialLinks')} className="bg-white text-slate-900 font-black py-4 rounded-2xl hover:bg-blue-50 transition-all">Add Link</button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {(profile.socialLinks || []).map((link, idx) => (
                  <div key={idx} className="p-6 bg-white border-2 border-slate-50 rounded-2xl flex justify-between items-center group shadow-sm hover:border-blue-200 transition-all">
                    <div>
                      <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">{link.platform}</p>
                      <a href={link.url} target="_blank" rel="noreferrer" className="text-slate-800 font-bold truncate max-w-[150px] block hover:underline">
                        {link.url.replace('https://', '')}
                      </a>
                    </div>
                    <button onClick={() => removeItem('socialLinks', idx)} className="text-slate-300 hover:text-red-500 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-12 animate-in fade-in duration-500">
              <div className="space-y-6">
                <h3 className="text-xl font-black text-slate-800 tracking-tight">Security Settings</h3>
                <form onSubmit={handlePasswordReset} className="space-y-6">
                  {pwError && <p className="text-red-500 font-bold text-sm bg-red-50 p-4 rounded-xl">{pwError}</p>}
                  {pwSuccess && <p className="text-emerald-500 font-bold text-sm bg-emerald-50 p-4 rounded-xl">{pwSuccess}</p>}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">New Password</label>
                    <input type="password" required className="w-full px-6 py-4 border-2 border-slate-100 rounded-2xl outline-none focus:border-blue-500 font-semibold" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Confirm New Password</label>
                    <input type="password" required className="w-full px-6 py-4 border-2 border-slate-100 rounded-2xl outline-none focus:border-blue-500 font-semibold" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                  </div>
                  <button type="submit" className="bg-slate-900 text-white font-black px-10 py-4 rounded-2xl hover:bg-black transition-all shadow-xl shadow-slate-200">Reset Password</button>
                </form>
              </div>

              <div className="pt-12 border-t border-slate-100">
                <h3 className="text-xl font-black text-red-600 tracking-tight mb-2">Danger Zone</h3>
                <p className="text-slate-500 mb-6 font-medium">Permanently delete your account and all associated data.</p>
                <button onClick={handleDeleteAccount} className="bg-red-50 text-red-600 border border-red-200 font-black px-10 py-4 rounded-2xl hover:bg-red-600 hover:text-white transition-all active:scale-95">
                  Delete My Account Forever
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateProfile;
