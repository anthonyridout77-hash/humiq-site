// Client results. A case only shows on the site when published is true, the numbers are measured
// (a baseline before go-live and the same measure after), and the client has signed off its use.
export type Case = {
  published: boolean;
  sector: 'health' | 'trades';
  client: string; place: string; summary: string;
  metrics: { label: string; before: string; after: string }[];
  measured: string; // how and over what period it was measured
  quote?: { text: string; who: string };
};

export const cases: Case[] = [
  {
    published: false, // TODO: set true once Gympie Road numbers are measured and the practice approves.
    sector: 'health',
    client: 'Gympie Road practice', place: 'Brisbane',
    summary: 'A company brain for the front desk and clinicians, with referral and recall templates and an AI policy every staff member signed.',
    metrics: [
      { label: 'Front-desk admin hours a week', before: 'TBC', after: 'TBC' },
      { label: 'Time to draft a referral letter', before: 'TBC', after: 'TBC' },
    ],
    measured: 'Measured over 4 weeks before go-live and 4 weeks after.',
  },
];
