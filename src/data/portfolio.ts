export type DestinationId =
  | 'sun' | 'mercury' | 'venus' | 'earth' | 'mars'
  | 'jupiter' | 'saturn' | 'uranus' | 'neptune';

export interface PortfolioSection {
  heading: string;
  body: string;
  editable?: boolean;
}

export interface Destination {
  id: DestinationId;
  name: string;
  section: string;
  subtitle: string;
  color: string;
  radius: number;
  orbit: number;
  phase: number;
  speed: number;
  inclination: number;
  content: PortfolioSection[];
}

export const profile = {
  name: 'Piyush Salunke',
  role: 'Computer Science and Engineering student',
  graduation: '2028',
  introduction: 'Exploring software, intelligent systems, and the ideas that connect them.',
};

// Artistic scene units: sizes, distances, periods and initial phases are not astronomical data.
export const destinations: Destination[] = [
  { id: 'sun', name: 'Sun', section: 'Home', subtitle: 'The center of my universe', color: '#efb96e', radius: 2.3, orbit: 0, phase: 0, speed: 0, inclination: 0,
    content: [{ heading: profile.name, body: `${profile.role}. Expected graduation: ${profile.graduation}. ${profile.introduction}` }] },
  { id: 'mercury', name: 'Mercury', section: 'Technical interests', subtitle: 'Following curiosity', color: '#aba49a', radius: 0.38, orbit: 4.2, phase: 2.9, speed: 0.035, inclination: 0.025,
    content: [{ heading: 'Fields of interest', body: 'Software engineering · Artificial intelligence · Cybersecurity · Blockchain · Systems engineering' }] },
  { id: 'venus', name: 'Venus', section: 'About', subtitle: 'The person behind the code', color: '#c6a477', radius: 0.64, orbit: 6.3, phase: 4.6, speed: 0.026, inclination: 0.015,
    content: [{ heading: 'Introduction', body: `${profile.name} — ${profile.role}.` }, { heading: 'My approach', body: '[Edit: personal development philosophy, background, and interests.]', editable: true }] },
  { id: 'earth', name: 'Earth', section: 'Education', subtitle: 'Where it all begins', color: '#608fba', radius: 0.71, orbit: 8.6, phase: 0.5, speed: 0.021, inclination: 0,
    content: [{ heading: 'Computer Science and Engineering', body: 'Expected graduation: 2028.' }, { heading: 'Academic timeline', body: '[Edit: institution, start date, coursework, and academic background.]', editable: true }] },
  { id: 'mars', name: 'Mars', section: 'Projects', subtitle: 'Ideas put into orbit', color: '#c27655', radius: 0.53, orbit: 11, phase: 2.1, speed: 0.017, inclination: 0.018,
    content: ['BruteChain', 'UTXOEX', 'RizzMate AI', 'Mezo YieldPilot', 'Personal DNS Ad-Blocker'].map(heading => ({ heading, body: '[Edit: project description, contribution, stack, and verified repository link.]', editable: true })) },
  { id: 'jupiter', name: 'Jupiter', section: 'Experience', subtitle: 'Building together', color: '#c6ad91', radius: 1.45, orbit: 14.6, phase: 5.7, speed: 0.011, inclination: 0.013,
    content: [{ heading: 'Development & collaboration', body: '[Edit: hackathons, team projects, technical collaboration, and development experience. Include only verified roles and dates.]', editable: true }] },
  { id: 'saturn', name: 'Saturn', section: 'Research', subtitle: 'Questions worth exploring', color: '#ccba90', radius: 1.18, orbit: 19, phase: 3.7, speed: 0.008, inclination: 0.025,
    content: [{ heading: 'BruteChain · Research direction', body: 'Software supply-chain security, with a focus on time-windowed downstream lockfile exposure and risk ranking using release anomaly evidence and installation-time execution mechanics.' }, { heading: 'Research status', body: '[Edit: current status and supporting artifacts. No publication or validation claim supplied.]', editable: true }] },
  { id: 'uranus', name: 'Uranus', section: 'Skills', subtitle: 'An expanding toolkit', color: '#9bc4c7', radius: 0.92, orbit: 23, phase: 1.1, speed: 0.006, inclination: 0.01,
    content: ['Programming languages', 'Frontend development', 'Backend development', 'Databases', 'Cloud and developer tools', 'Blockchain technologies'].map(heading => ({ heading, body: '[Edit: technologies and proficiency supported by your work.]', editable: true })) },
  { id: 'neptune', name: 'Neptune', section: 'Contact', subtitle: 'Make a connection', color: '#597fbf', radius: 0.87, orbit: 27, phase: 5.3, speed: 0.004, inclination: 0.022,
    content: [{ heading: 'Email', body: '[Edit: email address.]', editable: true }, { heading: 'GitHub', body: '[Edit: verified GitHub profile URL.]', editable: true }, { heading: 'LinkedIn', body: '[Edit: verified LinkedIn profile URL.]', editable: true }] },
];

export const destinationById = Object.fromEntries(destinations.map(d => [d.id, d])) as Record<DestinationId, Destination>;
