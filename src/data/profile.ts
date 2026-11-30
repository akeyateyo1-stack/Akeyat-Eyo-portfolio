/**
 * YOUR IDENTITY - start here.
 *
 * Everything that says who you are lives in this file: name, handle, photo,
 * socials, email and the Home headline. Every value below is a PLACEHOLDER.
 * Replace the text, or hand this file to your AI assistant and tell it what
 * to put in each field.
 *
 * Page-specific copy (projects, services, testimonials, FAQs) lives in the
 * other files in src/data/ and at the top of each view component.
 */

import { Briefcase, SealCheck, Clock, type Icon } from '@/components/slab'

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

/** A proof fact on the phone's Home: a glyph, a short value, a caption. */
export type Stat = { value: string; label: string; Icon: Icon }

export type Profile = {
  name: string
  /** First name, used in "Hi, I'm ___." on About. */
  firstName: string
  handle: string
  /** Short role line under the handle on phones. */
  role: string
  /** Square image. An SVG, WebP or PNG with a transparent background looks best. */
  avatarSrc: string
  /** Tooltip / screen-reader label on the verified tick next to your name. */
  verifiedLabel: string
  email: string
  location: string
  /** Three short proof facts shown on phones under the Home lede. */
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
  role: 'Pharmacist| Medical Virtual Assistant',
  avatarSrc: '/avatar.svg',
  verifiedLabel: 'Pharmacist',
  email: 'akeyateyo@gmail.com',
  location: 'Nigeria',
  // Pick any icon from https://phosphoricons.com and import it above.
  stats: [
    { value: 'Remote', label: 'Work Preference', Icon: Briefcase },
    { value: 'Admin', label: 'Support Focus', Icon: SealCheck },
    { value: 'WAT', label: 'Time Zone', Icon: Clock },
  ],
  // The intro types this line, then flies it into the Home headline.
  // Keep it short: two halves, 5-8 words total.
  displayName: { line1: 'Medical Virtual', line2: 'Assistant.' },
  hero: {
    body: 'I support healthcare professionals and medical practices with patient communication, appointment scheduling, medical documentation and reliable administrative support',
    portraitSrc: '/avatar.svg',
    portraitAlt: 'Portrait of Akeyat Eyo',
  },
  socials: [
    { label: 'Facebook', href: /**
 * YOUR IDENTITY - start here.
 *
 * Everything that says who you are lives in this file: name, handle, photo,
 * socials, email and the Home headline. Every value below is a PLACEHOLDER.
 * Replace the text, or hand this file to your AI assistant and tell it what
 * to put in each field.
 *
 * Page-specific copy (projects, services, testimonials, FAQs) lives in the
 * other files in src/data/ and at the top of each view component.
 */

import { Briefcase, SealCheck, Clock, type Icon } from '@/components/slab'

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

/** A proof fact on the phone's Home: a glyph, a short value, a caption. */
export type Stat = { value: string; label: string; Icon: Icon }

export type Profile = {
  name: string
  /** First name, used in "Hi, I'm ___." on About. */
  firstName: string
  handle: string
  /** Short role line under the handle on phones. */
  role: string
  /** Square image. An SVG, WebP or PNG with a transparent background looks best. */
  avatarSrc: string
  /** Tooltip / screen-reader label on the verified tick next to your name. */
  verifiedLabel: string
  email: string
  location: string
  /** Three short proof facts shown on phones under the Home lede. */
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
  role: 'Pharmacist| Medical Virtual Assistant',
  avatarSrc: '/e1ba1d5f-50b9-4448-b65d-06673dc7303e.jpeg',
  verifiedLabel: 'Pharmacist',
  email: 'akeyateyo@gmail.com',
  location: 'Nigeria',
  // Pick any icon from https://phosphoricons.com and import it above.
  stats: [
    { value: 'Remote', label: 'Work Preference', Icon: Briefcase },
    { value: 'Admin', label: 'Support Focus', Icon: SealCheck },
    { value: 'WAT', label: 'Time Zone', Icon: Clock },
  ],
  // The intro types this line, then flies it into the Home headline.
  // Keep it short: two halves, 5-8 words total.
  displayName: { line1: 'Medical Virtual', line2: 'Assistant.' },
  hero: {
    body: 'I support healthcare professionals and medical practices with patient communication, appointment scheduling, medical documentation and reliable administrative support',
    portraitSrc: '/e1ba1d5f-50b9-4448-b65d-06673dc7303e.jpeg,
    portraitAlt: 'Portrait of Akeyat Eyo',
  },
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/share/1cC6bemLh6/?mibextid=wwXIfr', iconPath: '/icons/facebook.svg' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/eyo-akeyat', iconPath: '/icons/linkedin.svg' },
    { label: 'Discord', href: '#', iconPath: '/icons/discord.svg' },
  ],
}
