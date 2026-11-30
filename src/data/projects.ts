
export type AppStat = { value: string; label: string }

export type AppProject = {
  name: string
  tagline: string
  description: string
  imageSrc?: string
  imagePosition?: string
  accentColor: string
  stats: AppStat[]
  badge: string
}

/** @deprecated use AppProject */
export type MobileApp = AppProject

const STATS: AppStat[] = [
  { value: '01', label: 'Workflow' },
  { value: '100%', label: 'Organized' },
  { value: 'VA', label: 'Support' },
]

const DESC = 'A portfolio demonstration of healthcare virtual assistance skills, showcasing organized workflows, accurate documentation, confidentiality awareness, and efficient administrative support. This is a sample project, not a real client engagement.'

export const mobileApps: MobileApp[] = [
  {
    name: 'Patient Appointment Management',
    tagline: 'Keeping healthcare appointments organized.',
    description: 'A sample appointment management workflow demonstrating patient scheduling, appointment confirmations, reminders, calendar coordination, and rescheduling support.',
    accentColor: '#2563EB',
    stats: STATS,
    badge: 'Medical Administration',
  },
  {
    name: 'Patient Follow-up Coordination',
    tagline: 'Supporting continuity of patient care.',
    description: 'A sample follow-up tracking system demonstrating how a medical virtual assistant can organize follow-up schedules, track pending appointments, prepare reminders, and maintain communication records.',
    accentColor: '#7C3AED',
    stats: STATS,
    badge: 'Patient Coordination',
  },
  {
    name: 'Healthcare Records Organization',
    tagline: 'Maintaining organized healthcare documentation.',
    description: 'A sample medical records workflow demonstrating structured documentation, file organization, data entry, and careful handling of confidential patient information.',
    accentColor: '#16A34A',
    stats: STATS,
    badge: 'Medical Records',
  },
]

export const webApps: AppProject[] = [
  {
    name: 'Pharmacy Administrative Support',
    tagline: 'Organized support for pharmacy operations.',
    description: 'A sample pharmacy administrative workflow demonstrating prescription documentation, medication record organization, inventory tracking, and administrative coordination.',
    accentColor: '#0EA5E9',
    stats: STATS,
    badge: 'Pharmacy Support',
  },
  {
    name: 'Clinical Documentation Support',
    tagline: 'Supporting accurate clinical documentation.',
    description: 'A sample clinical documentation workflow showcasing medical terminology knowledge, clinical information organization, patient case documentation, and accurate data entry.',
    accentColor: '#EF4444',
    stats: STATS,
    badge: 'Clinical Support',
  },
  {
    name: 'Healthcare Email Management',
    tagline: 'Keeping healthcare communication organized.',
    description: 'A sample inbox management workflow demonstrating professional email organization, message prioritization, appointment correspondence, and follow-up tracking.',
    accentColor: '#0891B2',
    stats: STATS,
    badge: 'Communication',
  },
  {
    name: 'Healthcare Data Entry',
    tagline: 'Accurate and structured healthcare information.',
    description: 'A sample data entry workflow demonstrating attention to detail, structured information entry, document organization, and quality checking.',
    accentColor: '#F59E0B',
    stats: STATS,
    badge: 'Data Management',
  },
]

