export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  details: string;
}

export interface AwardItem {
  title: string;
  issuer: string;
  year: string;
}

export const educationData: EducationItem[] = [
  {
    id: 'oxford',
    institution: 'University of Oxford',
    degree: 'MSc in Advanced Computer Science',
    period: '2025 to 2026',
    details:
      'Databases, formal verification, uncertainty in deep learning, geometric deep learning and quantum computing.',
  },
  {
    id: 'uoft',
    institution: 'University of Toronto',
    degree: 'BSc in Computer Science, with a minor in Mathematics',
    period: '2021 to 2025',
    details:
      'Graduated with High Distinction. Operating systems, software design, web development and machine learning.',
  },
];

export const awardsData: AwardItem[] = [
  {
    title: 'Dean’s List Scholar',
    issuer: 'University of Toronto',
    year: '2021 to 2025',
  },
  {
    title: 'Later Life Learning Scholarship',
    issuer: 'University of Toronto',
    year: '2021, 2024',
  },
  {
    title: 'Innis College Exceptional Achievement Award',
    issuer: 'University of Toronto',
    year: '2023',
  },
];

export const dissertationData = {
  institution: 'University of Oxford',
  year: '2026',
  supervisor: 'Professor Aleks Kissinger',
  title:
    'The Effect of Fault-Equivalence Rewrites on Quantum Error Decodability',
  abstract: [
    'Two quantum circuits can fail in equivalent ways and still not be equally easy to correct. My MSc dissertation asks whether rewriting a circuit this way makes its errors easier or harder to decode.',
    'I built the Python pipeline behind it: simulating noisy circuits with Stim, decoding with PyMatching, and comparing two designs over 100,000 runs each at every noise level.',
  ],
  tools: ['Python', 'Stim', 'PyMatching', 'NumPy'],
};
