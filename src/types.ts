export interface SchoolInfo {
  name: string;
  tagline: string;
  affiliationNo: string;
  schoolCode: string;
  establishedYear: number;
  networkEstYear: number;
  trustName: string;
  board: string;
  status: string;
  principal: {
    name: string;
    qualifications: string;
    experience: string;
    message: string;
  };
  address: {
    line1: string;
    landmark: string;
    highway: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
  };
  contact: {
    phoneGeneral: string;
    phoneAdmissions: string;
    emailGeneral: string;
    emailPrincipal: string;
    officeHours: string;
    schoolTimings: {
      prePrimary: string;
      primarySecondary: string;
      seniorSecondary: string;
    };
  };
  socialLinks: {
    facebook?: string;
    youtube?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export interface CurriculumGradeLevel {
  id: string;
  title: string;
  badge: string;
  grades: string;
  ageGroup: string;
  description: string;
  keyPillars: string[];
  subjects: string[];
  features: string[];
  image: string;
}

export interface CampusFacility {
  id: string;
  name: string;
  category: 'academic' | 'tech' | 'sports' | 'safety' | 'early-years';
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  image: string;
  iconName: string;
  equipment?: string[];
}

export interface BusRoute {
  routeNumber: string;
  routeName: string;
  area: 'Ankleshwar' | 'Bharuch' | 'Suburban & Industrial';
  morningPickupTime: string;
  afternoonDropTime: string;
  keyStops: string[];
  driverIncharge: string;
  busSupervisor: string;
  contactNo: string;
}

export interface HouseInfo {
  name: string;
  color: string;
  bgLight: string;
  borderColor: string;
  textColor: string;
  motto: string;
  virtue: string;
  description: string;
  icon: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  date: string;
  category: 'Admissions' | 'Academic' | 'Events' | 'Examinations' | 'Circulars';
  description: string;
  isImportant?: boolean;
  downloadUrl?: string;
}

export interface PublicDisclosureDoc {
  srNo: number;
  documentName: string;
  category: 'Affiliation & Legal' | 'Building & Safety' | 'Academic & Results' | 'Staff & Infrastructure';
  details: string;
  issueAuthority: string;
  validity: string;
  status: 'Verified' | 'Active' | 'Current';
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'Admissions' | 'Academics' | 'Transport' | 'Facilities' | 'CBSE Board';
}

export interface StudentShowcaseItem {
  id: string;
  title: string;
  studentName: string;
  grade: string;
  category: 'Academics' | 'Sports' | 'Cultural' | 'Innovation & STEM';
  badge: string;
  award: string;
  year: string;
  story: string;
  quote?: string;
  image: string;
  featured?: boolean;
  scoreOrMetric?: string;
}

export interface StudentSuccessStory {
  id: string;
  headline: string;
  studentName: string;
  batch: string;
  achievement: string;
  field: string;
  narrative: string;
  mentorQuote: string;
  image: string;
}

export interface DownloadableAdmissionForm {
  id: string;
  title: string;
  category: string;
  fileSize: string;
  format: string;
  description: string;
  requiredFor: string;
}

export interface FeedbackSubmission {
  id: string;
  name: string;
  role: 'Parent' | 'Student' | 'Alumni' | 'Prospective Parent' | 'Visitor';
  category: 'Academics' | 'Infrastructure & Safety' | 'Bus & Transport' | 'Sports & Co-Curriculars' | 'Staff & Administration' | 'General Suggestion';
  rating: number;
  message: string;
  phoneOrEmail?: string;
  timestamp: string;
  status: 'Received' | 'Under Review' | 'Resolved';
  resolutionNotes?: string;
}

export interface AdmissionApplication {
  studentName: string;
  dob: string;
  gradeApplying: string;
  gender: string;
  parentName: string;
  relationship: string;
  phone: string;
  email: string;
  currentSchool?: string;
  address: string;
  city: string;
  requiresTransport: boolean;
  preferredPickupPoint?: string;
  additionalNotes?: string;
}

