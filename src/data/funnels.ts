
export type FunnelTag = 'Lead Capture' | 'Booking' | 'Checkout' | 'Website'

export type Funnel = {
  file: string
  label: string
  tag: FunnelTag
  desc: string
  dir?: 'funnels' | 'samples'
}

const funnel = (
  file: string,
  label: string,
  tag: FunnelTag,
  desc: string,
): Funnel => ({
  file,
  label,
  tag,
  desc,
})

const site = (
  file: string,
  label: string,
  desc: string,
): Funnel => ({
  file,
  label,
  tag: 'Website',
  desc,
  dir: 'samples',
})

export const gymFunnel: Funnel[] = [
  funnel(
    'placeholder-funnel-01.html',
    'Patient Inquiry Workflow',
    'Lead Capture',
    'A sample workflow demonstrating how healthcare inquiries can be received, organized and directed for appropriate follow-up.',
  ),
  funnel(
    'placeholder-funnel-02.html',
    'Appointment Booking Workflow',
    'Booking',
    'A sample patient appointment workflow showing booking requests, appointment confirmations and scheduling coordination.',
  ),
  funnel(
    'placeholder-funnel-03.html',
    'Patient Follow-up Workflow',
    'Lead Capture',
    'A sample follow-up workflow demonstrating how pending appointments and patient communication can be tracked.',
  ),
]

export const bookingFunnel: Funnel[] = [
  funnel(
    'placeholder-funnel-04.html',
    'Consultation Scheduling',
    'Booking',
    'A sample scheduling process for organizing consultation requests and appointment calendars.',
  ),
  funnel(
    'placeholder-funnel-05.html',
    'Appointment Confirmation',
    'Booking',
    'A sample process for appointment confirmations, reminders and rescheduling requests.',
  ),
  funnel(
    'placeholder-funnel-06.html',
    'Healthcare Service Inquiry',
    'Lead Capture',
    'A sample inquiry management workflow for receiving and organizing healthcare service requests.',
  ),
]

export const websiteFunnel: Funnel[] = [
  site(
    'placeholder-site-01.html',
    'Medical Virtual Assistant Website',
    'A sample professional website introducing medical virtual assistant services, skills and contact information.',
  ),
  site(
    'placeholder-site-02.html',
    'Healthcare Practice Website',
    'A sample healthcare practice website presenting services, contact information and appointment inquiry options.',
  ),
  site(
    'placeholder-site-03.html',
    'Pharmacy Support Website',
    'A sample pharmacy-focused website presenting pharmacy services and administrative support information.',
  ),
  site(
    'placeholder-site-04.html',
    'Patient Information Website',
    'A sample informational website organizing healthcare resources and patient education materials.',
  ),
  site(
    'placeholder-site-05.html',
    'Healthcare Appointment Website',
    'A sample website concept demonstrating appointment inquiry and scheduling information.',
  ),
  site(
    'placeholder-site-06.html',
    'Healthcare Administration Portfolio',
    'A sample portfolio website presenting healthcare administration and virtual assistance capabilities.',
  ),
]

export const tagColors: Record<FunnelTag, string> = {
  'Lead Capture': '#8b5cf6',
  Booking: '#ec4899',
  Checkout: '#f59e0b',
  Website: '#FF7A1A',
}
