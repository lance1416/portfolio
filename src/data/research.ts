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
    'The Effect of Fault Equivalent Rewrites on Quantum Error Decodability',
  abstract: [
    'Two quantum circuits can fail in equivalent ways and still not be equally easy to correct. My MSc dissertation asks what rewriting a circuit this way does to decoding, the step that works out which errors happened.',
    'It depends on how the rewrite is done. In my simulations, a rewrite that kept track of the checks the decoder reads left decoding almost unchanged, and its only cost was the noise of the parts it added. Wired without that care, the same rewrite ruled out the standard matching decoder.',
    'How a circuit is described to the decoder matters too: that alone could decide whether a larger code made errors rarer or more common.',
    'I built the Python pipeline behind these results. It compares nine decoders on three error-correcting codes, with up to 100,000 simulated runs at every noise level.',
  ],
  tools: ['Python', 'Stim', 'PyMatching', 'PyZX', 'NumPy'],
};
