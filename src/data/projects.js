import { LINKS } from './links.js';

export const FEATURED_PROJECTS = [
  {
    id: 'cybertrack',
    title: 'CyberTrack',
    subtitle: 'Financial fraud investigation platform',
    badge: 'Hackathon concept',
    simpleWords:
      'A way to follow money through a tangle of accounts, so investigators can see which ones look suspicious and why.',
    problem:
      'Financial fraud investigators need to follow how money moves through many connected accounts, and mule-account networks are hard to spot from raw transaction lists.',
    idea:
      'An intelligent financial fraud investigation platform focused on identifying suspicious mule-account networks, analysing transaction relationships and tracing money movement with clear risk insights.',
    builtWith: ['React', 'FastAPI', 'Python', 'Base44', 'GitHub'],
    extraFeatures: [
      'Analyse suspicious financial transactions and transaction relationships',
      'Identify potential mule-account networks and trace money movement',
      'Visualise transaction networks to spot rapid forwarding and multiple counterparties',
      'Provide clear risk insights to help prioritise investigations',
    ],
    extraContext: [
      'Selected in the Smart India Hackathon (SIH) internal round',
      'Reached Round 4 of 5 at the VISTERA 36-Hour National Hackathon 2026',
      'Problem statement: Finance & Markets, PS-35: Tracing Money Through Mule Accounts',
    ],
    links: LINKS.projects.cybertrack,
  },
  {
    id: 'campusrecruit',
    title: 'CampusRecruit AI Placement Predictor',
    subtitle: 'AI-based placement suitability concept',
    badge: 'Concept',
    simpleWords:
      'A concept to help students understand how well they fit different companies, with a fit score across 50 of them.',
    problem: null,
    idea:
      'An AI-powered placement prediction concept designed to help students evaluate their profiles and understand their suitability across 50 companies.',
    builtWith: ['Lovable'],
    extraFeatures: [
      'Helps students evaluate their profiles against company opportunities',
      'Includes a company-fit scoring concept covering 50 companies',
    ],
    extraContext: [],
    links: LINKS.projects.campusrecruit,
  },
  {
    id: 'intellistudy',
    title: 'intelliStudy',
    subtitle: 'Student learning workflow concept',
    badge: 'Concept',
    simpleWords:
      'My own project idea for making studying feel less scattered and more organised.',
    problem: null,
    idea:
      'A concept for an intelligent study platform focused on making learning more organised, accessible and personalised.',
    builtWith: [],
    extraFeatures: [],
    extraContext: ['Independent project concept'],
    links: LINKS.projects.intellistudy,
  },
];

export const SKILLENTRIX_PRACTICE = {
  title: 'Practice projects from my web internship',
  subtitle: 'Built while learning React at Skillentrix Technologies.',
  projects: [
    {
      id: 'skillentrix-portfolio',
      title: 'Personal Portfolio Website',
      note: 'Built during my Skillentrix internship. This is an earlier project and is separate from this website.',
      tag: 'React project',
      url: LINKS.projects.skillentrix.portfolio,
    },
    {
      id: 'skillentrix-contact-card',
      title: 'Contact Card Application',
      note: 'React project',
      tag: 'React project',
      url: LINKS.projects.skillentrix.contactCard,
    },
    {
      id: 'skillentrix-watchlist',
      title: 'React Watchlist Cards',
      note: 'React project',
      tag: 'React project',
      url: LINKS.projects.skillentrix.watchlist,
    },
  ],
};
