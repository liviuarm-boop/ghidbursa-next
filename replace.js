// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require('fs');


const replacements = [
  { from: /Deschide cont( XTB)? gratuit →/g, to: "Vezi platforma$1 →" },
  { from: /Deschide cont( XTB)? →/g, to: "Vezi platforma$1 →" },
  { from: /Deschide cont →/g, to: "Vezi platforma →" },
  { from: /→ Deschide cont/g, to: "→ Vezi platforma" },
  { from: /Deschide cont XTB acum/g, to: "Platforma XTB" },
  { from: /Deschide cont la XTB/g, to: "Accesează XTB" },
  { from: /Deschide cont XTB/g, to: "Vezi platforma XTB" },
  { from: /Abonează-te gratuit →/g, to: "Fii la curent →" },
];

const files = [
  "app/declaratie-d212-anaf/Declaratie212Content.tsx",
  "app/impozit-actiuni-anaf/ImpozitActiuniContent.tsx",
  "app/xtb-review/XTBReviewContent.tsx",
  "app/portofoliu-incepator/PortofoliuContent.tsx",
  "app/titluri-stat-romania/TitluriStatContent.tsx",
  "app/etf-bet-romania/EtfBetContent.tsx",
  "app/cum-investesti-bvb/CumInvestestiContent.tsx",
  "app/brokeri/BrokersPageContent.tsx",
  "app/calculatoare/CalculatoareContent.tsx",
  "components/home/BrokersSection.tsx",
  "components/home/CTASections.tsx"
];

for (const file of files) {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    for (const {from, to} of replacements) {
      content = content.replace(from, to);
    }
    fs.writeFileSync(file, content);
    console.log("Updated", file);
  }
}
