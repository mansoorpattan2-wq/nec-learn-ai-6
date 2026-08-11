export type UserRole = 'student' | 'faculty' | 'admin';

export type BranchCode = 'CSE' | 'ECE' | 'EEE' | 'MECH' | 'CIVIL' | 'IT' | 'AI_DS';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  rollNo?: string;
  facultyId?: string;
  branch: BranchCode;
  semester: number;
  avatarUrl: string;
  streakDays: number;
  xpPoints: number;
  coins: number;
  level: number;
  badges: Badge[];
  savedNoteIds: string[];
  downloadedResourceIds: string[];
  collegeName: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  isUnlocked: boolean;
}

export interface Unit {
  unitNumber: number;
  title: string;
  description: string;
  topics: string[];
  resourceCount: number;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  branch: BranchCode;
  semester: number;
  credits: number;
  description: string;
  iconName: string;
  units: Unit[];
}

export type ResourceType =
  | 'note'
  | 'pdf'
  | 'video'
  | 'assignment'
  | 'previous_paper'
  | 'lab_manual'
  | 'mcq'
  | 'flashcard';

export interface Resource {
  id: string;
  subjectId: string;
  subjectCode: string;
  unitNumber: number;
  title: string;
  type: ResourceType;
  description: string;
  fileSize?: string;
  duration?: string;
  author: string;
  date: string;
  contentUrl?: string;
  textContent?: string;
  pdfBase64?: string;
  downloadsCount: number;
  isAiGenerated?: boolean;
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'boolean' | 'fill' | 'coding';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  codeSnippet?: string;
  starterCode?: string;
  points: number;
}

export interface Quiz {
  id: string;
  subjectId?: string;
  title: string;
  topic: string;
  questions: QuizQuestion[];
  timeLimitMinutes: number;
  totalPoints: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface Flashcard {
  id: string;
  subjectId?: string;
  front: string;
  back: string;
  tag: string;
  masteryLevel?: 'learning' | 'review' | 'mastered';
}

export interface AttendanceRecord {
  id: string;
  subjectId: string;
  subjectName: string;
  subjectCode: string;
  totalClasses: number;
  attendedClasses: number;
  targetPercentage: number;
}

export interface CGPACourse {
  id: string;
  subjectName: string;
  credits: number;
  grade: 'O' | 'S' | 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';
  semester: number;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  authorName: string;
  authorRole: string;
  branch: BranchCode | 'ALL';
  semester: number | 0;
  date: string;
  tag: 'Exam' | 'Assignment' | 'Circular' | 'Event' | 'Placement';
  isUrgent?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  citations?: { page: number; text: string }[];
  codeLanguage?: string;
  audioBase64?: string;
  mode?: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  rollNo: string;
  branch: BranchCode;
  semester: number;
  xpPoints: number;
  streakDays: number;
  avatarUrl: string;
}

export interface FacultyUpload {
  id: string;
  title: string;
  type: ResourceType;
  subjectCode: string;
  branch: BranchCode;
  semester: number;
  unitNumber: number;
  uploadedBy: string;
  date: string;
  status: 'Approved' | 'Pending Review' | 'Draft';
  downloads: number;
}

export interface AdminStats {
  totalStudents: number;
  totalFaculty: number;
  activeSubjects: number;
  totalNotesPDFs: number;
  aiQueriesToday: number;
  storageUsedGB: number;
  storageLimitGB: number;
  systemHealthPercent: number;
}

// ==========================================
// 🪪 NEC SKILL PASSPORT TYPES
// ==========================================

export type SkillCategory =
  | 'Programming'
  | 'Databases'
  | 'Systems & OS'
  | 'Algorithms'
  | 'Data Science'
  | 'Web & Cloud'
  | 'Core Engineering';

export type EvidenceSource =
  | 'Assessment'
  | 'Skill Challenge'
  | 'Project'
  | 'Practice'
  | 'Lab Experiment'
  | 'Coursework';

export interface PassportEvidence {
  id: string;
  skillId: string;
  skillName: string;
  title: string;
  source: EvidenceSource;
  scoreOrMetric: string;
  date: string;
  verificationStatus: 'Demonstrated & Verified' | 'Platform Validated';
  verifier: string;
  details: string;
  artifactSnippet?: string;
}

export interface DemonstratedSkill {
  id: string;
  name: string;
  category: SkillCategory;
  level: number; // 1 to 5
  levelLabel: string; // e.g. "Strong / Level 3"
  capabilityScore: number; // 0 - 100%
  evidenceStrength: 'Very High' | 'High' | 'Moderate' | 'Emerging';
  evidenceSummary: string[];
  nextLevelRequirements: string[];
  evidenceCount: number;
  lastVerified: string;
  iconName?: string;
}

export interface SkillChallenge {
  id: string;
  title: string;
  skillId: string;
  skillName: string;
  category: SkillCategory;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  points: number;
  problemStatement: string;
  skillsTested: string[];
  starterCode: string;
  expectedOutputSnippet?: string;
  testCases: { input: string; expected: string; description: string }[];
  isCompleted: boolean;
  completedAt?: string;
  earnedEvidenceId?: string;
}

export interface CareerTwinAlignment {
  id: string;
  title: string;
  role: string;
  alignmentPct: number; // 0 - 100
  matchTier: 'Strong Alignment' | 'Moderate Alignment' | 'Emerging Alignment';
  description: string;
  skillsYouHave: { skill: string; evidence: string; level: string }[];
  skillsToDevelop: { skill: string; reason: string; priority: 'High' | 'Medium' | 'Foundational' }[];
  pathwaySteps: {
    stepNumber: number;
    title: string;
    type: 'Learning' | 'Practice' | 'Challenge' | 'Project' | 'Evidence';
    description: string;
    status: 'completed' | 'in-progress' | 'pending';
  }[];
  salaryInsight?: string;
  industryDemand?: string;
}

export interface GrowthRoadmapStep {
  id: string;
  stepNumber: number;
  title: string;
  category: 'Foundation' | 'Practice' | 'Project' | 'Challenge' | 'Verification';
  description: string;
  actionUrlOrTab?: string;
  actionLabel?: string;
  estimatedHours: number;
  isCompleted: boolean;
  evidenceEarned?: string;
}

export interface GrowthRoadmap {
  id: string;
  targetRole: string;
  currentCapabilityPct: number;
  projectedCapabilityPct: number;
  targetTimelineWeeks: number;
  summary: string;
  steps: GrowthRoadmapStep[];
}

export interface AcademicVsCapabilityProfile {
  academic: {
    cgpa: number;
    sgpaCurrent: number;
    attendancePct: number;
    creditsEarned: number;
    totalCredits: number;
    backlogs: number;
  };
  capability: {
    academicMastery: number; // 84%
    technicalSkills: number; // 82%
    problemSolving: number; // 79%
    projectCapability: number; // 86%
    communication: number; // 71%
    innovation: number; // 76%
    industryReadiness: number; // 80%
  };
  totalVerifiedEvidence: number;
  demonstratedSkillsCount: number;
  challengesCompletedCount: number;
  topCareerAlignment: string;
}

export interface ClassSkillHealth {
  subjectCode: string;
  subjectName: string;
  totalStudents: number;
  overallMasteryPct: number;
  topicsMastery: {
    topic: string;
    masteryLevel: 'High' | 'Medium' | 'Low';
    studentsNeedingHelp: number;
    commonMisconception: string;
    recommendedIntervention: string;
  }[];
}

