const fs = require('fs');
const path = require('path');

const baseDir = __dirname;
const studentsDir = path.join(baseDir, 'public', 'images', 'students');
const bannersDir = path.join(baseDir, 'public', 'images', 'banners');
const resumesDir = path.join(baseDir, 'public', 'documents', 'sample-resumes');
const logoDir = path.join(baseDir, 'public', 'images', 'logo');

[studentsDir, bannersDir, resumesDir, logoDir].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Generate Student 5 to 10 SVGs and JPG fallbacks
const studentColors = [
  { id: 5, bg: '#F59E0B', skin: '#FED7AA', hair: '#1C1917', body: '#0284C7' },
  { id: 6, bg: '#06B6D4', skin: '#FDE047', hair: '#7C2D12', body: '#4F46E5' },
  { id: 7, bg: '#6366F1', skin: '#FED7AA', hair: '#0F172A', body: '#10B981' },
  { id: 8, bg: '#EC4899', skin: '#FDE047', hair: '#312E81', body: '#F97316' },
  { id: 9, bg: '#14B8A6', skin: '#FED7AA', hair: '#18181B', body: '#3B82F6' },
  { id: 10, bg: '#8B5CF6', skin: '#FDE047', hair: '#4C1D95', body: '#E11D48' },
];

studentColors.forEach(s => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <circle cx="50" cy="50" r="50" fill="${s.bg}"/>
  <circle cx="50" cy="38" r="18" fill="${s.skin}"/>
  <path d="M22 84C22 68 34 60 50 60C66 60 78 68 78 84" fill="${s.body}"/>
  <circle cx="50" cy="22" r="12" fill="${s.hair}"/>
</svg>`;
  fs.writeFileSync(path.join(studentsDir, `student${s.id}.svg`), svg);
});

// Copy .svg to .jpg so any /images/students/student*.jpg also loads!
for (let i = 1; i <= 10; i++) {
  const svgContent = fs.readFileSync(path.join(studentsDir, `student${i}.svg`));
  fs.writeFileSync(path.join(studentsDir, `student${i}.jpg`), svgContent);
}

// Admin Avatar
const adminSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <circle cx="50" cy="50" r="50" fill="#0A1F44"/>
  <circle cx="50" cy="38" r="18" fill="#FED7AA"/>
  <path d="M22 84C22 68 34 60 50 60C66 60 78 68 78 84" fill="#1E4ED8"/>
  <path d="M42 58L50 70L58 58" stroke="#E63946" stroke-width="4" fill="none"/>
  <circle cx="50" cy="20" r="14" fill="#334155"/>
</svg>`;
fs.writeFileSync(path.join(logoDir, 'admin-avatar.png'), adminSvg);
fs.writeFileSync(path.join(logoDir, 'admin-avatar.svg'), adminSvg);

// Banners
const heroBannerSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" fill="none">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="800" y2="500" gradientUnits="userSpaceOnUse">
      <stop stop-color="#0A1F44"/>
      <stop offset="0.6" stop-color="#11295D"/>
      <stop offset="1" stop-color="#1E4ED8"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" rx="20" fill="url(#bgGrad)"/>
  <circle cx="700" cy="100" r="160" fill="#1E4ED8" opacity="0.3"/>
  <circle cx="100" cy="400" r="120" fill="#E63946" opacity="0.2"/>
  <path d="M150 250 L350 180 L550 280 L700 160" stroke="#38BDF8" stroke-width="4" stroke-dasharray="6 6" fill="none"/>
  <rect x="240" y="140" width="320" height="220" rx="16" fill="#FFFFFF" fill-opacity="0.08" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/>
  <circle cx="400" cy="210" r="36" fill="#1E4ED8"/>
  <polygon points="392,196 418,210 392,224" fill="#FFFFFF"/>
  <text x="400" y="280" font-family="sans-serif" font-weight="700" font-size="20" fill="#FFFFFF" text-anchor="middle">JOBSPHERE CAMPUS DRIVE</text>
  <text x="400" y="310" font-family="sans-serif" font-size="14" fill="#94A3B8" text-anchor="middle">Connecting 500+ Students with 50+ Top Recruiters</text>
</svg>`;
fs.writeFileSync(path.join(bannersDir, 'hero-banner.jpg'), heroBannerSvg);
fs.writeFileSync(path.join(bannersDir, 'hero-banner.svg'), heroBannerSvg);

// Sample Resumes (Standard PDF and text format)
const sampleResumeNames = [
  'Aarav_Sharma_Resume.pdf',
  'Ananya_Patel_Resume.pdf',
  'Rohan_Deshmukh_Resume.pdf',
  'Sneha_Kulkarni_Resume.pdf',
  'Karthik_Nair_Resume.pdf',
  'Pooja_Verma_Resume.pdf',
  'Aditya_Joshi_Resume.pdf',
  'Divya_Choudhary_Resume.pdf',
  'Manish_Tiwari_Resume.pdf',
  'Isha_Agarwal_Resume.pdf'
];

sampleResumeNames.forEach(name => {
  const content = `%PDF-1.4
% Sample Resume for Campus Placement: ${name}
1 0 obj
<< /Title (${name}) /Author (JobSphere Portal) /Subject (Placement Resume) >>
endobj
2 0 obj
<< /Type /Catalog /Pages 3 0 R >>
endobj
3 0 obj
<< /Type /Pages /Kids [4 0 R] /Count 1 >>
endobj
4 0 obj
<< /Type /Page /Parent 3 0 R /MediaBox [0 0 612 792] /Contents 5 0 R >>
endobj
5 0 obj
<< /Length 120 >>
stream
BT
/F1 20 Tf
50 720 Td
(${name} - JobSphere Verified Resume) Tj
ET
endstream
endobj
xref
0 6
0000000000 65535 f
0000000010 00000 n
0000000110 00000 n
0000000160 00000 n
0000000220 00000 n
0000000310 00000 n
trailer
<< /Size 6 /Root 2 0 R /Info 1 0 R >>
startxref
480
%%EOF`;
  fs.writeFileSync(path.join(resumesDir, name), content);
});

console.log('Static assets generated successfully!');
