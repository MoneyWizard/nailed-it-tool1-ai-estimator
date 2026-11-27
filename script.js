document.getElementById('estimateForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const projectType = document.getElementById('projectType').value;
  const size = parseFloat(document.getElementById('size').value);
  const location = document.getElementById('location').value;
  const quality = document.getElementById('quality').value;
  const description = document.getElementById('description').value;

  // Base rates per sq ft (materials + labor mid-range, US average)
  const baseRates = {
    deck: { materials: 25, labor: 35 },
    kitchen: { materials: 120, labor: 80 },
    bathroom: { materials: 100, labor: 70 },
    roofing: { materials: 8, labor: 6 },
    flooring: { materials: 8, labor: 5 },
    painting: { materials: 2, labor: 3 },
    general: { materials: 40, labor: 50 }
  };

  const rate = baseRates[projectType] || baseRates.general;
  let materials = rate.materials * size;
  let labor = rate.labor * size;

  // Quality multiplier
  const qualityMult = { standard: 1, premium: 1.4, luxury: 1.9 };
  materials *= qualityMult[quality];
  labor *= qualityMult[quality] * 0.9; // labor less affected

  // Regional adjustment (simple hash-based for demo)
  const locHash = location.toLowerCase().split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const regionalMult = 0.85 + (locHash % 40) / 100; // 0.85 to 1.25
  materials *= regionalMult;
  labor *= regionalMult;

  const total = materials + labor;
  const low = total * 0.75;
  const high = total * 1.35;

  // Format currency
  const fmt = n => '$' + Math.round(n).toLocaleString();

  const output = document.getElementById('estimateOutput');
  output.innerHTML = `
    <div class="estimate-card">
      <h4>${projectType.charAt(0).toUpperCase() + projectType.slice(1)} Estimate</h4>
      <p><strong>Size:</strong> ${size.toLocaleString()} sq ft &nbsp;|&nbsp; <strong>Location:</strong> ${location} &nbsp;|&nbsp; <strong>Quality:</strong> ${quality}</p>
      <div class="range">
        <span class="low">Low: ${fmt(low)}</span>
        <span class="mid">Mid: ${fmt(total)}</span>
        <span class="high">High: ${fmt(high)}</span>
      </div>
      <p style="margin-top:10px; font-size:0.9rem;">Materials: ${fmt(materials)} &nbsp;|&nbsp; Labor: ${fmt(labor)}</p>
    </div>
  `;

  // Generate proposal text
  const projectName = {
    deck: 'Deck / Outdoor Living',
    kitchen: 'Kitchen Remodel',
    bathroom: 'Bathroom Remodel',
    roofing: 'Roofing Project',
    flooring: 'Flooring Installation',
    painting: 'Interior/Exterior Painting',
    general: 'Home Improvement Project'
  }[projectType];

  const proposalText = `PROPOSAL SUMMARY
Prepared for: Client
Project: ${projectName}
Location: ${location}
Size: ${size.toLocaleString()} sq ft
Quality Level: ${quality.charAt(0).toUpperCase() + quality.slice(1)}

${description ? 'Scope Notes: ' + description + '\n\n' : ''}
Estimated Investment Range:
• Low: ${fmt(low)}
• Recommended: ${fmt(total)}
• Premium: ${fmt(high)}

This estimate includes materials and professional installation. Final pricing subject to site inspection, material selection, and current local costs.

Next Steps:
1. Schedule a free on-site consultation
2. Review detailed line-item proposal
3. Lock in your project date

Questions? Reply to this estimate or call us today.

— Nailed It AI Estimator`;

  document.getElementById('proposal').textContent = proposalText;
  document.getElementById('results').classList.remove('hidden');

  // Scroll to results
  document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('printBtn').addEventListener('click', () => {
  window.print();
});