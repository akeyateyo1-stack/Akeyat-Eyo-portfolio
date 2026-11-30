
import { Briefcase, SealCheck, Clock, type Icon } from '@/components/slab'

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

export type Stat = {
  value: string
  label: string
  Icon: Icon
}

export type Profile = {
  name: string
  firstName: string
  handle: string
  role: string
  avatarSrc: string
  verifiedLabel: string
  email: string
  location: string
  stats: Stat[]
  displayName: { line1: string; line2: string }
  hero: {
    body: string
    portraitSrc: string
    portraitAlt: string
  }
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'Akeyat Eyo',
  firstName: 'Akeyat',
  handle: '@Akeyateyo1',
  role: 'Pharmacist | Medical Virtual Assistant',
  avatarSrc: '/e1ba1d5f-50b9-4448-b65d-06673dc7303e.jpeg',
  verifiedLabel: 'Pharmacist',
  email: 'akeyateyo@gmail.com',
  location: 'Nigeria',

  stats: [
    { value: 'Remote', label: 'Work Preference', Icon: Briefcase },
    { value: 'Admin', label: 'Support Focus', Icon: SealCheck },
    { value: 'WAT', label: 'Time Zone', Icon: Clock },
  ],

  displayName: {
    line1: 'Medical Virtual',
    line2: 'Assistant.',
  },

  hero: {
    body: 'I support healthcare professionals and medical practices with patient communication, appointment scheduling, medical documentation and reliable administrative support.',
    portraitSrc: '/e1ba1d5f-50b9-4448-b65d-06673dc7303e.jpeg',
    portraitAlt: 'Portrait of Akeyat Eyo',
  },

  socials: [
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/share/1cC6bemLh6/?mibextid=wwXIfr',
      iconPath: '/icons/facebook.svg',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/eyo-akeyat',
      iconPath: '/icons/linkedin.svg',
    },
    {
      label: 'Discord',
      href: '#',
      iconPath: '/icons/discord.svg',
    },
  ],
}

