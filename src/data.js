// All site content lives here. Edit this file; the components just render it.
// Fields set to '' or [] are hidden until you fill them in.

export const profile = {
  name: 'Arshad Ahmed',
  firstName: 'Arshad',
  lastName: 'Ahmed',
  location: 'Ontario, Canada',
  status: 'open to SOC & detection roles',
  role: 'Cybersecurity Analyst',
  tagline: 'I build AI-driven threat detection.',
  intro:
    'M.Sc. Computer Science · Security · Detection Engineering. Machine learning for ransomware detection, and SOC tooling that turns raw logs into signal.',
  photo: '', // e.g. '/me.jpg' (put the file in /public)
  resume: 'resume.pdf', // file lives in portfolio/public/resume.pdf
  bio: [
    "I'm a Computer Science Master's graduate from Western University (London, Ontario) focused on cybersecurity. My research applied machine learning to ransomware detection using hypervisor logs.",
    "I currently work as a Cybersecurity Analyst and I'm aiming for SOC and detection engineering roles. My longer-term goal is to build AI for security.",
  ],
}

export const stats = [
  { value: '~30s', label: 'Ransomware detection time' },
  { value: 'M.Sc.', label: 'Computer Science, 2026' },
  { value: '6', label: 'Security tools used daily' },
]

export const skills = [
  { group: 'Detection & monitoring', items: ['SIEM', 'Wazuh', 'Splunk', 'Microsoft Sentinel', 'Wireshark'] },
  { group: 'Analysis & testing', items: ['CyberChef', 'VirusTotal', 'John the Ripper'] },
  { group: 'Frameworks', items: ['MITRE ATT&CK', 'NIST'] },
  { group: 'Languages', items: ['Python', 'JavaScript', 'C++', 'SQL'] },
  {
    group: 'Platforms & tools',
    items: ['Active Directory', 'Microsoft 365', 'Linux & Windows', 'VMware', 'Git', 'GitHub'],
  },
  { group: 'Data & ML', items: ['LLM models', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'MySQL', 'Power BI', 'Excel'] },
]

export const certifications = [
  {
    title: 'Google Cybersecurity Certificate',
    issuer: 'Google',
    link: '', // add credential URL if you have one
  },
]

export const projects = [
  {
    slug: 'ransmap',
    status: 'Research',
    category: 'Machine learning · Ransomware detection',
    title: 'RanSMAP',
    description:
      "Master's research supervised by Prof. Marwa Elsayed. A CNN with text embeddings classifies hypervisor logs to detect ransomware.",
    points: [
      'Supervised models do well on known ransomware families.',
      'Unsupervised methods do best on unseen families.',
      'Memory features matter for detection quality.',
    ],
    tech: ['Python', 'CNN', 'VAE/GAN', 'TS-TCC', 'SHARCNET HPC'],
    metrics: [{ value: '~30s', label: 'detection time' }],
    link: '', // add GitHub link once uploaded
  },
  {
    slug: 'mcp-authorization-layer',
    status: 'Prototype',
    category: 'Identity & access · SSO + RBAC',
    title: 'MCP Authorization Layer',
    description:
      'SSO and RBAC for MCP servers, built at Chakra Ventures as a client-approved prototype. Not in production.',
    points: [],
    tech: [], // add tech stack
    metrics: [],
    link: '',
  },
  {
    slug: 'mitre-attack-capstone',
    status: 'Capstone',
    category: 'Threat modelling · MITRE ATT&CK',
    title: 'MITRE ATT&CK Capstone',
    description:
      'Capstone project built around the MITRE ATT&CK framework. [Add 2–3 sentences: what you analysed or built, and the outcome.]',
    points: [],
    tech: ['MITRE ATT&CK'], // add tools used
    metrics: [],
    link: '',
  },
]

export const timeline = [
  {
    when: 'Oct 2026 — Present',
    title: 'Cybersecurity Analyst (part-time)',
    place: 'Chakra Ventures / ChakraSec · Toronto',
    text: 'Security analysis and prototyping, including an SSO/RBAC authorization layer for MCP servers.', // replace with your actual duties
  },
]

export const education = [
  {
    when: 'Graduated Aug 2026',
    title: 'M.Sc. Computer Science',
    place: 'Western University · London, ON',
    text: 'Thesis research on machine-learning-based ransomware detection.',
  },
  {
    when: 'From Oct 2021',
    title: 'B.E. Computer Science and Engineering',
    place: 'Coimbatore Institute of Technology',
    text: '',
  },
]

export const contact = {
  email: 'arshadahmed1908@gmail.com',
  phone: '519-808-1106',
  github: 'https://github.com/Arshad-12',
  linkedin: 'https://www.linkedin.com/in/arshad-ahmed-a9624a360/',
}
