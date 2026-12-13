import heroPeers from '../assets/hero-peers.svg'
import rahulAvatar from '../assets/rahul.svg'
import priyaAvatar from '../assets/priya.svg'
import amanAvatar from '../assets/aman.svg'
import snehaAvatar from '../assets/sneha.svg'

export const landingAssets = {
  heroPeers,
  rahulAvatar,
  priyaAvatar,
  amanAvatar,
  snehaAvatar,
}

export const skillCategories = [
  { name: 'Programming', skills: 'Java, React, Python', icon: 'code' },
  { name: 'Design', skills: 'UI/UX, Figma, Branding', icon: 'palette' },
  { name: 'Business', skills: 'Strategy, Finance, Ops', icon: 'business' },
  { name: 'Marketing', skills: 'SEO, Content, Growth', icon: 'marketing' },
  { name: 'Communication', skills: 'Public Speaking, Writing', icon: 'communication' },
  { name: 'Photography', skills: 'Portraits, Lighting', icon: 'camera' },
  { name: 'Video Editing', skills: 'Premiere, DaVinci', icon: 'video' },
  { name: 'Languages', skills: 'English, Spanish, Japanese', icon: 'languages' },
]

export const mobileSkillCategories = [
  { name: 'Programming', skills: 'Java, React, Python', icon: 'code' },
  { name: 'Design', skills: 'UI/UX, Figma', icon: 'palette' },
  { name: 'Marketing', skills: 'SEO, Growth', icon: 'marketing' },
  { name: 'Speaking', skills: 'Pitching, Writing', icon: 'communication' },
  { name: 'Video Editing', skills: 'Premiere, DaVinci', icon: 'video' },
  { name: 'Languages', skills: 'English, Spanish', icon: 'languages' },
]

export const featuredPeople = [
  {
    name: 'Rahul Sharma',
    avatar: rahulAvatar,
    availability: 'Intermediate · Evenings',
    description: 'Backend engineer helping beginners build clean Java fundamentals.',
    teaches: 'Java Development',
    learns: 'UI/UX Design',
  },
  {
    name: 'Priya Verma',
    avatar: priyaAvatar,
    availability: 'Advanced · Weekends',
    description: 'Product designer mentoring on Figma systems and user flows.',
    teaches: 'UI/UX Design',
    learns: 'Java Development',
  },
  {
    name: 'Aman Singh',
    avatar: amanAvatar,
    availability: 'Advanced · Weekends',
    description: 'Video editor sharing practical short-form and documentary workflows.',
    teaches: 'Video Editing',
    learns: 'React',
  },
  {
    name: 'Sneha Gupta',
    avatar: snehaAvatar,
    availability: 'Intermediate · Flexible',
    description: 'Digital marketer helping peers understand audience research and growth.',
    teaches: 'Digital Marketing',
    learns: 'Graphic Design',
  },
]

export const testimonials = [
  {
    quote:
      'Trading two Java debugging sessions for a Figma crash course helped me ship my first portfolio project in a week.',
    name: 'Rahul Sharma',
    avatar: rahulAvatar,
  },
  {
    quote:
      'Having a real person review my wireframes while I walked them through Spring Boot basics felt energizing.',
    name: 'Priya Verma',
    avatar: priyaAvatar,
  },
]

export const faqs = [
  {
    question: 'What is Peeruno?',
    answer:
      'Peeruno is a peer-to-peer skill exchange platform that connects people with complementary skills so they can teach and learn from each other directly.',
  },
  {
    question: 'Is Peeruno free?',
    answer:
      'Yes. Knowledge exchange on Peeruno is based on mutual skill sharing rather than paid course subscriptions.',
  },
  {
    question: 'How does skill exchange work?',
    answer:
      'You list the skills you can teach and the skills you want to learn. Peeruno highlights complementary partners, and you send an exchange request to schedule sessions together.',
  },
  {
    question: 'Can I teach and learn simultaneously?',
    answer:
      'Absolutely. Members can teach one skill while learning another, either with the same partner or across different exchanges.',
  },
  {
    question: 'How do I find a suitable learning partner?',
    answer:
      'Use skill search or matching to filter by category, experience level, availability and preferred learning mode.',
  },
  {
    question: 'Can I cancel a learning request?',
    answer:
      'Yes. A requester can cancel a pending outgoing request before the recipient accepts or rejects it.',
  },
  {
    question: 'How are learning sessions arranged?',
    answer:
      'Once a request is accepted, both partners choose a date, time, duration and mode for each session.',
  },
  {
    question: 'How can I report inappropriate behaviour?',
    answer:
      'Profile and conversation actions include report and block controls. Safety reports are then available to authorised moderators.',
  },
]
