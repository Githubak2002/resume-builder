export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bulletPoints: string[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  graduationDate: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
}

export interface ResumeData {
  id?: string;
  userId?: string;
  title: string;
  template: string;
  personalInfo: PersonalInfo;
  professionalSummary: string;
  workExperience: WorkExperience[];
  education: Education[];
  skills: string[];
  projects: Project[];
}
