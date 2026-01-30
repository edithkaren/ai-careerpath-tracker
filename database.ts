
import { User, Job, Application, UserRole } from './types';
import { INITIAL_JOBS, MOCK_USERS } from './constants';

const STORAGE_KEYS = {
  USERS: 'careerpath_users',
  JOBS: 'careerpath_jobs',
  APPLICATIONS: 'careerpath_applications',
  CURRENT_USER: 'careerpath_current_user'
};

class Database {
  private users: User[] = [];
  private jobs: Job[] = [];
  private applications: Application[] = [];

  constructor() {
    this.init();
  }

  private init() {
    const savedUsers = localStorage.getItem(STORAGE_KEYS.USERS);
    const savedJobs = localStorage.getItem(STORAGE_KEYS.JOBS);
    const savedApps = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);

    this.users = savedUsers ? JSON.parse(savedUsers) : MOCK_USERS;
    this.jobs = savedJobs ? JSON.parse(savedJobs) : INITIAL_JOBS;
    this.applications = savedApps ? JSON.parse(savedApps) : [];

    if (!savedUsers) this.saveUsers();
    if (!savedJobs) this.saveJobs();
  }

  getUsers(): User[] {
    return [...this.users];
  }

  getUserById(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }

  getUserByEmail(email: string): User | undefined {
    return this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  saveUser(user: User): User {
    const index = this.users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      this.users[index] = { ...user };
    } else {
      this.users.push(user);
    }
    this.saveUsers();
    return user;
  }

  deleteUser(id: string) {
    this.users = this.users.filter(u => u.id !== id);
    // Also cleanup their applications
    this.applications = this.applications.filter(a => a.candidateId !== id);
    this.saveUsers();
    this.saveApps();
  }

  private saveUsers() {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(this.users));
  }

  getJobs(): Job[] {
    return [...this.jobs];
  }

  addJob(job: Job): Job {
    this.jobs.unshift(job);
    this.saveJobs();
    return job;
  }

  private saveJobs() {
    localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(this.jobs));
  }

  getApplications(): Application[] {
    return [...this.applications];
  }

  addApplication(app: Application): Application {
    this.applications.unshift(app);
    this.saveApps();
    return app;
  }

  updateApplicationStatus(appId: string, status: any): Application | undefined {
    const app = this.applications.find(a => a.id === appId);
    if (app) {
      app.status = status;
      this.saveApps();
    }
    return app;
  }

  private saveApps() {
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(this.applications));
  }

  getCurrentUser(): User | null {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return saved ? JSON.parse(saved) : null;
  }

  setCurrentUser(user: User | null) {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  }
}

export const db = new Database();
