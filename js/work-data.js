/* The seven projects. Each carries its own colour environment and one motion motif. */
window.SP = window.SP || {};
SP.projects = [
  {
    id: 'dermaai', name: 'DermaAI', line: 'A more informed skincare choice',
    desc: 'An AI-powered skincare product compatibility checker designed to help people understand how ingredients align with their skin profile.',
    stack: ['React', 'Vite', 'Express', 'MongoDB', 'Gemini API', 'Tesseract'],
    env: { bg: '#E5DCCB', ink: '#111216', acc: '#9d7956', soft: '#3d3a35', mono: '#5e4b33', btn: '#111216', btnInk: '#F0EEE8' },
    media: { kind: 'browser', src: 'assets/projects/dermaai/01-welcome-scanner.png', w: 1899, h: 913, alt: 'DermaAI welcome and scanner screen', motif: 'scan' }
  },
  {
    id: 'pulsetrack', name: 'PulseTrack', line: 'When a person cannot ask for help',
    desc: 'A college mini-project exploring automatic emergency detection through motion and audio signals, with an alert workflow connecting a victim interface to a command centre.',
    stack: ['React Native', 'Expo', 'Motion sensing', 'Audio analysis', 'Location'],
    env: { bg: '#151B2B', ink: '#F0EEE8', acc: '#547bbd', soft: '#c4c9d6', mono: '#8fa6f2', btn: '#547bbd', btnInk: '#0c1220' },
    media: { kind: 'pulse', phone: { src: 'assets/projects/pulsetrack/04-protection-mode.jpg', w: 589, h: 1280, alt: 'PulseTrack protection mode screen' },
             browser: { src: 'assets/projects/pulsetrack/06-monitoring-center.png', w: 1882, h: 926, alt: 'PulseTrack monitoring centre dashboard' } },
    motif: 'ecg'
  },
  {
    id: 'icelog', name: 'Icelog', line: 'A personal record of getting stronger',
    desc: 'A personal fitness application for recording workouts, nutrition and performance metrics, with a focused dark interface.',
    stack: ['Mobile UI', 'Workout logging', 'Nutrition', 'Metrics', 'AI chat'],
    env: { bg: '#0F1513', ink: '#F0EEE8', acc: '#799b91', soft: '#bcc8c3', mono: '#9bbbb1', btn: '#799b91', btnInk: '#0b1210' },
    media: { kind: 'ice', phone: { src: 'assets/projects/icelog/02-dashboard.jpg', w: 792, h: 1595, alt: 'Icelog dashboard screen' } }
  },
  {
    id: 'civictrack', name: 'CivicTrack', line: 'A complaint should not disappear into a queue',
    desc: 'A civil-complaints logging and management concept connecting citizen submissions with officer queues, evidence and department-level oversight.',
    stack: ['Dashboards', 'Role-based workflows', 'Evidence handling', 'Case tracking'],
    env: { bg: '#DDE2EA', ink: '#111216', acc: '#687b9b', soft: '#3b4252', mono: '#3c4f73', btn: '#111216', btnInk: '#F0EEE8' },
    media: { kind: 'browser', src: 'assets/projects/civictrack/05-officer-queue.png', w: 1868, h: 903, alt: 'CivicTrack officer queue' },
    motif: 'steps'
  },
  {
    id: 'classtrack', name: 'ClassTrack', line: 'One system for everyday school work',
    desc: 'A school management system bringing student records, attendance and examination workflows into one organized interface.',
    stack: ['Web development', 'Database design', 'Authentication', 'Admin workflows'],
    env: { bg: '#DCE7F3', ink: '#111216', acc: '#4f78a6', soft: '#33404f', mono: '#2f4b6e', btn: '#111216', btnInk: '#F0EEE8' },
    media: { kind: 'browser', src: 'assets/projects/classtrack/02-attendance.png', w: 1908, h: 913, alt: 'ClassTrack attendance screen' },
    motif: 'grid'
  },
  {
    id: 'phishreflex', name: 'PhishReflex', line: 'Learning to recognize the signal',
    desc: 'A phishing-detection training simulation for employees, with campaign deployment, simulated messages and manager-facing reporting.',
    stack: ['Campaigns', 'Simulation', 'Employee training', 'Analytics'],
    env: { bg: '#1D1015', ink: '#F0EEE8', acc: '#a15d68', soft: '#d3c0c4', mono: '#d08c97', btn: '#d08c97', btnInk: '#1d1015' },
    media: { kind: 'browser', src: 'assets/projects/phishreflex/03-manager-dashboard.png', w: 1884, h: 936, alt: 'PhishReflex manager dashboard', motif: 'tape' }
  },
  {
    id: 'jamb', name: 'Jamb', line: 'A shared memory for lab work',
    desc: 'A college lab-subject code vault intended to make practical programs easier to organize, find and revisit.',
    stack: ['Code organization', 'Search', 'Student workflow'],
    env: { bg: '#1B1830', ink: '#F0EEE8', acc: '#8174a8', soft: '#cdc8e0', mono: '#b6a9e0', btn: '#8174a8', btnInk: '#120f20' },
    media: { kind: 'placeholder' }
  }
];
