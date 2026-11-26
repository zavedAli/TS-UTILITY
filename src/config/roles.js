import {
  Home,
  Briefcase,
  ShieldCheck,
  MessageSquare,
  Bot,
  Award,
  UserCheck,
  FileText,
  BarChart3,
  Map,
  BookOpen,
  Truck,
  Building2,
  Package,
} from 'lucide-react';

export const ROLE_CONFIG = {
  driver: {
    id: 'driver',
    label: 'Driver',
    portalTitle: 'Driver App',
    identity: 'Marcus Vance • Class A (TX)',
    summary: 'Check in at docks, see warehouse wait times, apply to jobs in one tap, and earn rewards.',
    defaultTab: 'home',
    icon: Truck,
    navSections: [
      {
        label: 'Daily Tools',
        items: [
          { id: 'home', label: 'Home', icon: Home },
          { id: 'jobs', label: 'Find Jobs', icon: Briefcase },
          { id: 'ratings', label: 'Shippers & Brokers', icon: ShieldCheck },
          { id: 'assistant', label: 'Ask & Calculate', icon: Bot },
        ],
      },
      {
        label: 'Community & Rewards',
        items: [
          { id: 'qa', label: 'Driver Q&A', icon: MessageSquare },
          { id: 'points', label: 'Rewards', icon: Award },
          { id: 'profile', label: 'My Profile', icon: UserCheck },
          { id: 'guide', label: 'Help', icon: BookOpen },
        ],
      },
    ],
  },
  recruiter: {
    id: 'recruiter',
    label: 'Recruiter / Carrier',
    portalTitle: 'Carrier Hiring',
    identity: 'Gemstar Express',
    summary: 'Post a job in a minute, reply to drivers fast, and check in on new hires.',
    defaultTab: 'inbox',
    icon: Briefcase,
    navSections: [
      {
        label: 'Hiring',
        items: [
          { id: 'inbox', label: 'Applicants', icon: Briefcase },
          { id: 'builder', label: 'Post a Job', icon: FileText },
          { id: 'retention', label: 'New Hire Check-Ins', icon: UserCheck },
        ],
      },
      {
        label: 'Company Page',
        items: [
          { id: 'ratings', label: 'Reviews & Replies', icon: ShieldCheck },
          { id: 'guide', label: 'Help', icon: BookOpen },
        ],
      },
    ],
  },
  facility: {
    id: 'facility',
    label: 'Shipper / Receiver',
    portalTitle: 'Facility Portal',
    identity: 'Sysco North Texas • Claimed',
    summary: 'Benchmark dock wait times, post official replies to driver reviews, and run a check-in poll.',
    defaultTab: 'facility_overview',
    icon: Building2,
    navSections: [
      {
        label: 'Facility & Dock',
        items: [
          { id: 'facility_overview', label: 'My Facility & Wait Times', icon: Building2 },
          { id: 'facility_loads', label: 'Loads (Add & View)', icon: Package },
          { id: 'facility_reviews', label: 'Driver Reviews & Disputes', icon: MessageSquare },
          { id: 'facility_polls', label: 'Custom Visit Poll', icon: BarChart3 },
        ],
      },
      {
        label: 'Support',
        items: [
          { id: 'guide', label: 'Help', icon: BookOpen },
        ],
      },
    ],
  },
  admin: {
    id: 'admin',
    label: 'Admin',
    portalTitle: 'Admin',
    identity: 'Platform Operations',
    summary: 'Approve flagged reviews, view simple usage numbers, and follow the launch plan.',
    defaultTab: 'queue',
    icon: ShieldCheck,
    navSections: [
      {
        label: 'Moderation & Data',
        items: [
          { id: 'queue', label: 'Review Queue', icon: ShieldCheck },
          { id: 'bigquery', label: 'Reports & Numbers', icon: BarChart3 },
          { id: 'guide', label: 'Help', icon: BookOpen },
        ],
      },
    ],
  },
};
