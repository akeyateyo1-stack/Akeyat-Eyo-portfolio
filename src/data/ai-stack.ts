
import {
  Sparkle,
  Coffee,
  Robot,
  Article,
  FilmSlate,
  UsersThree,
  Database,
  SlackLogo,
  MagnifyingGlass,
  ChatCircleDots,
  FlowArrow,
  PhoneCall,
  Browser,
  Broadcast,
  Timer,
} from '@/components/slab'
import type { Icon } from '@/components/slab'
import { profile } from '@/data/profile'

export type StackStatus = 'Live' | 'Internal' | 'Beta'

export type StackLogo = { src: string; name: string }

export type StackNode = {
  id: string
  name: string
  what: string
  stack?: string
  status?: StackStatus
  Icon: Icon
  logos?: StackLogo[]
  children?: StackNode[]
}

const WHAT = 'A tool for supporting organized, accurate and efficient virtual assistance.'
const STACK = 'Professional productivity and healthcare support'

export const aiStack: StackNode = {
  id: 'root',
  Icon: Sparkle,
  name: profile.name,
  what: 'I combine pharmacy knowledge, healthcare administration and digital productivity tools to support healthcare professionals and busy teams remotely.',
  stack: 'Medical Virtual Assistance',
  children: [
    {
      id: 'project-a',
      Icon: Coffee,
      name: 'Microsoft Office',
      what: 'Creating professional documents, organizing records, managing spreadsheets and preparing reports.',
      stack: 'Microsoft Word, Excel, PowerPoint',
      status: 'Internal',
    },
    {
      id: 'category-one',
      Icon: Robot,
      name: 'Healthcare Administration',
      what: 'Tools and workflows for organizing healthcare administrative tasks.',
      children: [
        {
          id: 'project-b',
          Icon: Article,
          name: 'Medical Documentation',
          what: 'Preparing, organizing and formatting healthcare documents and clinical records.',
          stack: 'Microsoft Word, Google Docs',
          status: 'Internal',
        },
        {
          id: 'project-c',
          Icon: FilmSlate,
          name: 'Reports and Presentations',
          what: 'Creating structured reports, educational materials and professional presentations.',
          stack: 'PowerPoint, Canva',
          status: 'Internal',
        },
        {
          id: 'project-d',
          Icon: UsersThree,
          name: 'Patient Coordination',
          what: 'Supporting appointment coordination, patient communication and follow-up organization.',
          stack: 'Calendar and communication tools',
          status: 'Beta',
        },
      ],
    },
    {
      id: 'category-two',
      Icon: Database,
      name: 'Research and Information Management',
      what: 'Tools for organizing information and supporting healthcare research.',
      children: [
        {
          id: 'project-e',
          Icon: SlackLogo,
          name: 'Google Workspace',
          what: 'Managing documents, spreadsheets, email and shared files.',
          stack: 'Google Docs, Sheets, Drive',
          status: 'Internal',
        },
        {
          id: 'project-f',
          Icon: MagnifyingGlass,
          name: 'Medical Research',
          what: 'Finding and reviewing reliable medical information to support clinical learning and research.',
          stack: 'PubMed, Google Scholar',
          status: 'Internal',
        },
      ],
    },
    {
      id: 'category-three',
      Icon: ChatCircleDots,
      name: 'Communication and Remote Support',
      what: 'Digital tools for professional communication and remote collaboration.',
      children: [
        {
          id: 'project-g',
          Icon: FlowArrow,
          name: 'Task Management',
          what: 'Organizing daily responsibilities, tracking tasks and managing deadlines.',
          stack: 'Digital task management tools',
          status: 'Beta',
        },
        {
          id: 'project-h',
          Icon: PhoneCall,
          name: 'Virtual Communication',
          what: 'Supporting remote meetings, professional communication and coordination.',
          stack: 'Zoom, Google Meet',
          status: 'Internal',
        },
        {
          id: 'project-i',
          Icon: Browser,
          name: 'Email Management',
          what: 'Organizing inboxes, drafting professional responses and tracking follow-ups.',
          stack: 'Gmail, Outlook',
          status: 'Internal',
        },
      ],
    },
    {
      id: 'project-j',
      Icon: Broadcast,
      name: 'AI-Assisted Productivity',
      what: 'Using AI tools to support writing, research, brainstorming and administrative productivity, with human review.',
      stack: 'AI productivity tools',
      status: 'Beta',
      children: [
        {
          id: 'project-k',
          Icon: Timer,
          name: 'Scheduling and Time Management',
          what: 'Organizing calendars, managing schedules and keeping track of deadlines.',
          stack: 'Google Calendar, Microsoft Outlook',
          status: 'Internal',
        },
      ],
    },
  ],
}

