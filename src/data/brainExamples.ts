// Examples for the HeroBrain graphic: a question, the folders it draws on, and the answer that comes back.
export type BrainExample = {
  tool: string; who: string; ask: string; files: string[];
  kind: string; answer: string; source: string; status: string;
};

const welcome: BrainExample = {
  tool: 'Copilot', who: 'Front desk',
  ask: 'Update our new-client welcome email for the Saturday hours.',
  files: ['Templates', 'Policies'], kind: 'Draft',
  answer: 'Welcome email updated in your usual voice, with the new Saturday hours and your cancellation policy linked.',
  source: 'Templates › Welcome email', status: 'Waiting for the practice manager’s sign-off',
};
const aiPolicy: BrainExample = {
  tool: 'ChatGPT', who: 'Manager',
  ask: 'Can staff paste client emails into AI?',
  files: ['Policies', 'AI rules'], kind: 'Answer',
  answer: 'Only with names and contact details removed first. Rule 4 of your AI policy covers it.',
  source: 'AI rules › Rule 4', status: 'Cites your own policy',
};
const newJob: BrainExample = {
  tool: 'Claude', who: 'New starter',
  ask: 'How do I set up a new job?',
  files: ['Procedures', 'Past jobs'], kind: 'Answer',
  answer: 'The 6 steps from your “New job set-up” procedure, with the forms linked and notes from similar past jobs.',
  source: 'Procedures › New job set-up', status: 'Same answer whichever AI asks',
};

export const homeExamples = [welcome, aiPolicy, newJob];

// Health folders: office side only. Patient records never live in the company brain.
export const healthFiles = [
  { name: 'Policies', n: 14 }, { name: 'Procedures', n: 28 }, { name: 'Templates', n: 19 },
  { name: 'Rosters', n: 4 }, { name: 'Fee schedule', n: 1 }, { name: 'AI rules', n: 1 },
];

export const healthExamples: BrainExample[] = [
  { ...welcome, ask: 'Update our new-patient welcome email for the Saturday clinic.' },
  {
    tool: 'ChatGPT', who: 'Receptionist',
    ask: 'Can I paste a patient’s notes into ChatGPT to tidy them up?',
    files: ['Policies', 'AI rules'], kind: 'Answer',
    answer: 'No. Patient notes stay in your practice software, which the company brain never connects to. Rule 2 of your AI policy covers it.',
    source: 'AI rules › Rule 2', status: 'Cites your own policy',
  },
  {
    tool: 'Claude', who: 'New physio',
    ask: 'What’s our late-cancellation policy, and how do I explain it?',
    files: ['Policies', 'Templates'], kind: 'Answer',
    answer: 'The fee and grace period from your cancellation policy, plus the wording front desk already uses on the phone.',
    source: 'Policies › Cancellations', status: 'Same answer for every staff member',
  },
];

export const tradesExamples: BrainExample[] = [
  {
    tool: 'Copilot', who: 'Project admin',
    ask: 'Draft a reply to the builder’s RFI about the switchboard location.',
    files: ['Templates', 'Past jobs'], kind: 'Draft',
    answer: 'Reply drafted in your RFI format, referencing how a similar fit-out was handled last year.',
    source: 'Templates › RFI response', status: 'Waiting for the project manager’s sign-off',
  },
  {
    tool: 'ChatGPT', who: 'Leading hand',
    ask: 'Which SWMS do we use for work on a roof?',
    files: ['Procedures', 'Policies'], kind: 'Answer',
    answer: 'Your current working-at-heights SWMS, with the sign-on steps from your safety procedure.',
    source: 'Procedures › SWMS register', status: 'Current version only',
  },
  newJob,
];
