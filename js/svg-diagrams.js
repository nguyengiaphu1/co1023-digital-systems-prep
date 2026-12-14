/* ==========================================================================
   CO1023 Digital Systems — Authentic Exam-Style Inline SVG Schematic Library
   Clean engineering ink-on-paper diagrams: NO answer spoilers, NO cheat-sheet
   formulas, NO pre-counted state sequences, NO blind-IC function hints.
   ========================================================================== */
(function (global) {
  'use strict';

  function wrap(w, h, inner, label) {
    return `<svg class="ds-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label || 'Digital Logic Diagram'}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="currentColor"/>
        </marker>
      </defs>
      ${inner}
    </svg>`;
  }

  // Authentic 7-segment display (segments a..g only — no bitstring or ON-list spoilers!)
  function render7Seg(activeHighBits) {
    const on = '#e04832';
    const off = 'rgba(132,119,109,0.16)';
    const c = (i) => (activeHighBits[i] ? on : off);
    const segs = [
      `<polygon points="48,22 102,22 94,32 56,32" fill="${c(0)}" stroke="currentColor" stroke-opacity="0.18" stroke-width="0.9"/>`, // a
      `<polygon points="106,26 114,34 110,74 102,80 96,72 99,34" fill="${c(1)}" stroke="currentColor" stroke-opacity="0.18" stroke-width="0.9"/>`, // b
      `<polygon points="102,86 109,92 105,134 96,142 91,132 95,93" fill="${c(2)}" stroke="currentColor" stroke-opacity="0.18" stroke-width="0.9"/>`, // c
      `<polygon points="44,144 94,144 87,134 52,134" fill="${c(3)}" stroke="currentColor" stroke-opacity="0.18" stroke-width="0.9"/>`, // d
      `<polygon points="40,86 48,93 44,132 36,140 31,132 35,92" fill="${c(4)}" stroke="currentColor" stroke-opacity="0.18" stroke-width="0.9"/>`, // e
      `<polygon points="44,26 52,34 49,72 41,80 35,74 39,34" fill="${c(5)}" stroke="currentColor" stroke-opacity="0.18" stroke-width="0.9"/>`, // f
      `<polygon points="46,83 54,77 94,77 100,83 93,89 53,89" fill="${c(6)}" stroke="currentColor" stroke-opacity="0.18" stroke-width="0.9"/>`  // g
    ].join('');
    const labels = `
      <text x="75" y="15" text-anchor="middle" font-size="11" font-weight="700" font-family="monospace" fill="currentColor">a</text>
      <text x="122" y="57" font-size="11" font-weight="700" font-family="monospace" fill="currentColor">b</text>
      <text x="118" y="118" font-size="11" font-weight="700" font-family="monospace" fill="currentColor">c</text>
      <text x="70" y="160" text-anchor="middle" font-size="11" font-weight="700" font-family="monospace" fill="currentColor">d</text>
      <text x="20" y="118" font-size="11" font-weight="700" font-family="monospace" fill="currentColor">e</text>
      <text x="23" y="57" font-size="11" font-weight="700" font-family="monospace" fill="currentColor">f</text>
      <text x="74" y="72" text-anchor="middle" font-size="10" font-weight="700" font-family="monospace" fill="currentColor">g</text>
    `;
    return wrap(240, 172, `<g transform="translate(46,2)">${segs + labels}</g>`, '7-Segment LED Display');
  }

  // Authentic IC 74151 exam schematic (blind IC number only — no "8-to-1 MUX" or MSB hint!)
  function render74151(inputsI0toI7, sLabels) {
    const s = sLabels || ['a', 'b', 'c'];
    let rows = '';
    for (let i = 7; i >= 0; i--) {
      const y = 26 + (7 - i) * 20;
      const val = inputsI0toI7[i];
      rows += `
        <line x1="60" y1="${y}" x2="96" y2="${y}" stroke="currentColor" stroke-width="1.5"/>
        <text x="53" y="${y + 4}" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">${val}</text>
        <text x="103" y="${y + 4}" font-size="11" font-family="monospace" fill="currentColor">I${i}</text>
      `;
    }
    const inner = `
      <rect x="96" y="12" width="120" height="196" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="156" y="106" text-anchor="middle" font-size="14" font-family="monospace" font-weight="800" fill="currentColor">74151</text>
      ${rows}
      <line x1="60" y1="188" x2="88" y2="188" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="92" cy="188" r="3.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <text x="53" y="192" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">0</text>
      <text x="103" y="192" font-size="11" font-family="monospace" fill="currentColor">E'</text>
      <line x1="216" y1="90" x2="256" y2="90" stroke="currentColor" stroke-width="1.6"/>
      <text x="209" y="94" text-anchor="end" font-size="11" font-family="monospace" fill="currentColor">Z</text>
      <text x="263" y="94" font-size="13" font-family="monospace" font-weight="700" fill="currentColor">Z</text>
      <line x1="224" y1="126" x2="256" y2="126" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="220" cy="126" r="3.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <text x="209" y="130" text-anchor="end" font-size="11" font-family="monospace" fill="currentColor">Z'</text>
      <text x="263" y="130" font-size="12" font-family="monospace" fill="currentColor">Z'</text>
      <line x1="126" y1="208" x2="126" y2="232" stroke="currentColor" stroke-width="1.5"/>
      <line x1="156" y1="208" x2="156" y2="232" stroke="currentColor" stroke-width="1.5"/>
      <line x1="186" y1="208" x2="186" y2="232" stroke="currentColor" stroke-width="1.5"/>
      <text x="126" y="201" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">S2</text>
      <text x="156" y="201" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">S1</text>
      <text x="186" y="201" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">S0</text>
      <text x="126" y="246" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="700" fill="currentColor">${s[0]}</text>
      <text x="156" y="246" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="700" fill="currentColor">${s[1]}</text>
      <text x="186" y="246" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="700" fill="currentColor">${s[2]}</text>
    `;
    return wrap(300, 258, inner, 'IC 74151 Schematic');
  }

  // Named static SVG diagrams for the 200-question bank — clean exam-paper style
  const DIAGRAMS = {
    // 1. Exam 2024 Q1-Q5: 4 JK-FFs + 4-input NAND gate wired to Qd, Qc', Qb, Qa' -> CLR'
    exam2024_q1_counter: () => wrap(660, 224, `
      ${[
        { x: 44, q: 'Qd', qb: "Qd'" },
        { x: 194, q: 'Qc', qb: "Qc'" },
        { x: 344, q: 'Qb', qb: "Qb'" },
        { x: 494, q: 'Qa', qb: "Qa'" }
      ].map((f) => `
        <rect x="${f.x}" y="92" width="88" height="82" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
        <text x="${f.x + 10}" y="112" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">${f.q}</text>
        <text x="${f.x + 10}" y="156" font-size="10.5" font-family="monospace" fill="currentColor">${f.qb}</text>
        <text x="${f.x + 78}" y="112" text-anchor="end" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">J</text>
        <text x="${f.x + 78}" y="156" text-anchor="end" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">K</text>
        <polygon points="${f.x + 88},128 ${f.x + 79},133 ${f.x + 88},138" fill="none" stroke="currentColor" stroke-width="1.3"/>
        <circle cx="${f.x + 92}" cy="133" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <text x="${f.x + 44}" y="168" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">CLR'</text>
        <circle cx="${f.x + 44}" cy="178" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <!-- J & K tied to Vcc (1) -->
        <line x1="${f.x + 88}" y1="108" x2="${f.x + 103}" y2="108" stroke="currentColor" stroke-width="1.4"/>
        <line x1="${f.x + 88}" y1="152" x2="${f.x + 103}" y2="152" stroke="currentColor" stroke-width="1.4"/>
        <line x1="${f.x + 103}" y1="108" x2="${f.x + 103}" y2="206" stroke="currentColor" stroke-width="1.4"/>
        <circle cx="${f.x + 103}" cy="206" r="2.5" fill="currentColor"/>
        <!-- CLR rail tap -->
        <line x1="${f.x + 44}" y1="182" x2="${f.x + 44}" y2="193" stroke="currentColor" stroke-width="1.5"/>
      `).join('')}
      <!-- External CLK into FF A -->
      <line x1="590" y1="133" x2="626" y2="133" stroke="currentColor" stroke-width="1.7"/>
      <text x="630" y="130" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">CLK</text>
      <text x="614" y="146" font-size="9.5" font-family="monospace" fill="currentColor">160 kHz</text>
      <!-- Ripple clock wires -->
      <polyline points="494,108 462,108 462,133 440,133" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <polyline points="344,108 312,108 312,133 290,133" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <polyline points="194,108 162,108 162,133 140,133" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <!-- Clean 4-input NAND gate (facing left) — student traces Qd, Qc', Qb, Qa' -->
      <path d="M 332,16 L 302,16 A 22,22 0 0,0 302,60 L 332,60 Z" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.7"/>
      <circle cx="276" cy="38" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <!-- 4 taps into NAND right edge (x=332) -->
      <polyline points="44,108 30,108 30,22 332,22" fill="none" stroke="currentColor" stroke-width="1.3"/>
      <polyline points="194,152 178,152 178,70 368,70 368,32 332,32" fill="none" stroke="currentColor" stroke-width="1.3"/>
      <polyline points="344,108 344,44 332,44" fill="none" stroke="currentColor" stroke-width="1.3"/>
      <polyline points="494,152 478,152 478,78 354,78 354,54 332,54" fill="none" stroke="currentColor" stroke-width="1.3"/>
      <!-- NAND output to CLR' bus -->
      <polyline points="272,38 14,38 14,193 538,193" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <!-- Vcc rail -->
      <line x1="60" y1="206" x2="600" y2="206" stroke="currentColor" stroke-width="1.5"/>
      <text x="16" y="210" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">Vcc (1)</text>
    `, '4-bit Asynchronous Counter Circuit'),

    // 2. Exam 2024 Q6-Q7: Cascaded 4-to-1 MUXes
    exam2024_q6_mux: () => wrap(490, 195, `
      <rect x="82" y="22" width="110" height="122" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="137" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">4-to-1</text>
      <text x="137" y="95" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">MUX</text>
      ${['0', '1', '1', '0'].map((v, i) => `
        <line x1="48" y1="${42 + i * 27}" x2="82" y2="${42 + i * 27}" stroke="currentColor" stroke-width="1.5"/>
        <text x="40" y="${46 + i * 27}" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">${v}</text>
        <text x="90" y="${46 + i * 27}" font-size="10.5" font-family="monospace" fill="currentColor">I${i}</text>
      `).join('')}
      <text x="184" y="87" text-anchor="end" font-size="11" font-family="monospace" fill="currentColor">Y</text>
      <line x1="116" y1="144" x2="116" y2="170" stroke="currentColor" stroke-width="1.5"/>
      <line x1="158" y1="144" x2="158" y2="170" stroke="currentColor" stroke-width="1.5"/>
      <text x="116" y="137" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">S1</text>
      <text x="158" y="137" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">S0</text>
      <text x="116" y="185" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="700" fill="currentColor">A</text>
      <text x="158" y="185" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="700" fill="currentColor">B</text>
      <polyline points="192,83 230,83 230,164 338,164 338,144" fill="none" stroke="currentColor" stroke-width="1.7"/>
      <text x="212" y="75" font-size="12.5" font-family="monospace" font-weight="700" fill="currentColor">Z</text>
      <rect x="304" y="22" width="110" height="122" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="359" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">4-to-1</text>
      <text x="359" y="95" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">MUX</text>
      ${['0', '1', '1', '0'].map((v, i) => `
        <line x1="270" y1="${42 + i * 27}" x2="304" y2="${42 + i * 27}" stroke="currentColor" stroke-width="1.5"/>
        <text x="262" y="${46 + i * 27}" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">${v}</text>
        <text x="312" y="${46 + i * 27}" font-size="10.5" font-family="monospace" fill="currentColor">I${i}</text>
      `).join('')}
      <text x="406" y="87" text-anchor="end" font-size="11" font-family="monospace" fill="currentColor">Y</text>
      <line x1="414" y1="83" x2="454" y2="83" stroke="currentColor" stroke-width="1.7"/>
      <text x="462" y="88" font-size="13.5" font-family="monospace" font-weight="700" fill="currentColor">X</text>
      <line x1="380" y1="144" x2="380" y2="170" stroke="currentColor" stroke-width="1.5"/>
      <text x="338" y="137" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">S1</text>
      <text x="380" y="137" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">S0</text>
      <text x="380" y="185" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="700" fill="currentColor">C</text>
    `, 'Cascaded 4-to-1 Multiplexers'),

    // 3. Exam 2024 Q8-Q9: D-FF with Feedback Gates
    exam2024_q8_dff_jk: () => wrap(480, 195, `
      <path d="M 130,36 L 160,36 A 20,20 0 0,1 160,76 L 130,76 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <circle cx="125" cy="64" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <line x1="48" y1="64" x2="121" y2="64" stroke="currentColor" stroke-width="1.6"/>
      <text x="36" y="68" font-size="13" font-family="monospace" font-weight="700" fill="currentColor">X</text>
      <path d="M 130,108 L 160,108 A 20,20 0 0,1 160,148 L 130,148 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <line x1="48" y1="120" x2="130" y2="120" stroke="currentColor" stroke-width="1.6"/>
      <text x="36" y="124" font-size="13" font-family="monospace" font-weight="700" fill="currentColor">Y</text>
      <path d="M 218,72 Q 230,92 218,112 L 245,112 Q 266,112 276,92 Q 266,72 245,72 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <polyline points="180,56 198,56 198,82 223,82" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <polyline points="180,128 198,128 198,102 223,102" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <rect x="308" y="62" width="84" height="96" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <line x1="276" y1="92" x2="308" y2="92" stroke="currentColor" stroke-width="1.6"/>
      <text x="318" y="96" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">D</text>
      <text x="382" y="96" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">Q</text>
      <text x="382" y="142" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">Q'</text>
      <polygon points="308,132 320,138 308,144" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <line x1="272" y1="138" x2="308" y2="138" stroke="currentColor" stroke-width="1.5"/>
      <text x="266" y="142" text-anchor="end" font-size="11" font-family="monospace" fill="currentColor">CLK</text>
      <line x1="392" y1="92" x2="442" y2="92" stroke="currentColor" stroke-width="1.7"/>
      <text x="450" y="96" font-size="13.5" font-family="monospace" font-weight="700" fill="currentColor">Z</text>
      <line x1="392" y1="138" x2="442" y2="138" stroke="currentColor" stroke-width="1.5"/>
      <text x="450" y="142" font-size="13" font-family="monospace" fill="currentColor">Z'</text>
      <polyline points="416,92 416,20 96,20 96,48 130,48" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="416" cy="92" r="2.8" fill="currentColor"/>
      <polyline points="416,138 416,178 96,178 96,136 130,136" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="416" cy="138" r="2.8" fill="currentColor"/>
    `, 'D Flip-Flop with Feedback Gates'),

    // 4. Exam 2024 Q15: 3-input NOR + NOT + AND gate (clean symbols, no text labels inside gates)
    exam2024_q15_gate: () => wrap(410, 140, `
      <line x1="40" y1="36" x2="270" y2="36" stroke="currentColor" stroke-width="1.6"/>
      <text x="28" y="40" font-size="13" font-family="monospace" font-weight="700" fill="currentColor">A</text>
      <line x1="125" y1="74" x2="176" y2="74" stroke="currentColor" stroke-width="1.5"/>
      <text x="116" y="78" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">b1</text>
      <line x1="40" y1="90" x2="72" y2="90" stroke="currentColor" stroke-width="1.5"/>
      <text x="30" y="94" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">b2</text>
      <polygon points="72,76 72,104 98,90" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="102.5" cy="90" r="3.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="106.5" y1="90" x2="179" y2="90" stroke="currentColor" stroke-width="1.5"/>
      <line x1="125" y1="106" x2="176" y2="106" stroke="currentColor" stroke-width="1.5"/>
      <text x="116" y="110" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">b3</text>
      <path d="M 170,66 Q 186,90 170,114 L 204,114 Q 226,114 238,90 Q 226,66 204,66 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <circle cx="243" cy="90" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <polyline points="247,90 258,90 258,64 270,64" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <path d="M 270,26 L 302,26 A 24,24 0 0,1 302,74 L 270,74 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <line x1="326" y1="50" x2="366" y2="50" stroke="currentColor" stroke-width="1.7"/>
      <text x="376" y="55" font-size="14" font-family="monospace" font-weight="700" fill="currentColor">Y</text>
    `, 'Logic Gate Circuit'),

    // 5. Exam 2024 Q31: 2-to-4 Decoder + 4-to-1 MUX with Output Bubble
    exam2024_q31_dec_mux: () => wrap(450, 185, `
      <rect x="74" y="24" width="98" height="114" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="123" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">2-to-4</text>
      <text x="123" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Decoder</text>
      <line x1="38" y1="56" x2="74" y2="56" stroke="currentColor" stroke-width="1.6"/>
      <text x="30" y="60" text-anchor="end" font-size="12.5" font-family="monospace" font-weight="700" fill="currentColor">D</text>
      <text x="82" y="60" font-size="10.5" font-family="monospace" fill="currentColor">I1</text>
      <line x1="38" y1="104" x2="74" y2="104" stroke="currentColor" stroke-width="1.6"/>
      <text x="30" y="108" text-anchor="end" font-size="12.5" font-family="monospace" font-weight="700" fill="currentColor">B</text>
      <text x="82" y="108" font-size="10.5" font-family="monospace" fill="currentColor">I0</text>
      ${[
        { y: 40, d: 'Y3', m: 'I0' },
        { y: 67, d: 'Y2', m: 'I1' },
        { y: 94, d: 'Y1', m: 'I2' },
        { y: 121, d: 'Y0', m: 'I3' }
      ].map((r) => `
        <text x="164" y="${r.y + 4}" text-anchor="end" font-size="10.5" font-family="monospace" fill="currentColor">${r.d}</text>
        <line x1="172" y1="${r.y}" x2="258" y2="${r.y}" stroke="currentColor" stroke-width="1.5"/>
        <text x="266" y="${r.y + 4}" font-size="10.5" font-family="monospace" fill="currentColor">${r.m}</text>
      `).join('')}
      <polygon points="258,20 356,42 356,120 258,142" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="312" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">4-to-1</text>
      <text x="312" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">MUX</text>
      <circle cx="361" cy="81" r="4.2" fill="none" stroke="currentColor" stroke-width="1.7"/>
      <line x1="365.5" y1="81" x2="404" y2="81" stroke="currentColor" stroke-width="1.7"/>
      <text x="412" y="86" font-size="14" font-family="monospace" font-weight="700" fill="currentColor">F</text>
      <line x1="292" y1="134" x2="292" y2="162" stroke="currentColor" stroke-width="1.5"/>
      <line x1="326" y1="127" x2="326" y2="162" stroke="currentColor" stroke-width="1.5"/>
      <text x="292" y="126" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">S1</text>
      <text x="326" y="120" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">S0</text>
      <text x="292" y="177" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="700" fill="currentColor">A</text>
      <text x="326" y="177" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="700" fill="currentColor">C</text>
    `, '2-to-4 Decoder and 4-to-1 MUX Circuit'),

    // 6. Exam 2024 Q33: 4x1 MUX realizing F(A,B,C,D)
    exam2024_q33_mux4: () => wrap(430, 195, `
      <text x="24" y="42" font-size="13" font-family="monospace" font-weight="700" fill="currentColor">C</text>
      <line x1="38" y1="38" x2="232" y2="38" stroke="currentColor" stroke-width="1.6"/>
      <text x="24" y="72" font-size="13" font-family="monospace" font-weight="700" fill="currentColor">D</text>
      <line x1="38" y1="68" x2="232" y2="68" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="96" cy="38" r="2.8" fill="currentColor"/>
      <polyline points="96,38 96,98 140,98" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <polygon points="140,88 140,108 162,98" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="166" cy="98" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="170" y1="98" x2="232" y2="98" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="96" cy="98" r="2.8" fill="currentColor"/>
      <polyline points="96,98 96,124 140,124" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="72" cy="68" r="2.8" fill="currentColor"/>
      <polyline points="72,68 72,140 140,140" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="144" cy="124" r="3.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="144" cy="140" r="3.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <path d="M 148,116 L 172,116 A 16,16 0 0,1 172,148 L 148,148 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <line x1="188" y1="132" x2="232" y2="132" stroke="currentColor" stroke-width="1.5"/>
      <rect x="232" y="20" width="100" height="132" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="282" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">4 × 1</text>
      <text x="282" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">MUX</text>
      <text x="240" y="42" font-size="10.5" font-family="monospace" fill="currentColor">I0</text>
      <text x="240" y="72" font-size="10.5" font-family="monospace" fill="currentColor">I1</text>
      <text x="240" y="102" font-size="10.5" font-family="monospace" fill="currentColor">I2</text>
      <text x="240" y="136" font-size="10.5" font-family="monospace" fill="currentColor">I3</text>
      <text x="324" y="88" text-anchor="end" font-size="11" font-family="monospace" fill="currentColor">Y</text>
      <line x1="332" y1="84" x2="362" y2="84" stroke="currentColor" stroke-width="1.7"/>
      <text x="366" y="88" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">F(A,B,C,D)</text>
      <line x1="264" y1="152" x2="264" y2="174" stroke="currentColor" stroke-width="1.5"/>
      <line x1="302" y1="152" x2="302" y2="174" stroke="currentColor" stroke-width="1.5"/>
      <text x="264" y="146" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">S1</text>
      <text x="302" y="146" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">S0</text>
      <text x="264" y="188" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="700" fill="currentColor">A</text>
      <text x="302" y="188" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="700" fill="currentColor">B</text>
    `, '4-to-1 Multiplexer Circuit'),

    // 7. Exam 2024 Q36-Q39: Blind 74ALS163 + 74HC85 (NO function subtitles, NO decimal spoilers!)
    exam2024_q36_163_85: () => wrap(590, 224, `
      <!-- 74ALS163 (blind part number only!) -->
      <rect x="92" y="28" width="140" height="176" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="162" y="21" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="800" fill="currentColor">74ALS163</text>
      <polygon points="92,42 102,48 92,54" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <line x1="50" y1="48" x2="92" y2="48" stroke="currentColor" stroke-width="1.5"/>
      <text x="45" y="45" text-anchor="end" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">CLK</text>
      <text x="45" y="57" text-anchor="end" font-size="9" font-family="monospace" fill="currentColor">50 MHz</text>
      <text x="105" y="52" font-size="10" font-family="monospace" fill="currentColor">CLK</text>
      <line x1="56" y1="70" x2="92" y2="70" stroke="currentColor" stroke-width="1.4"/>
      <text x="50" y="74" text-anchor="end" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">1</text>
      <text x="100" y="74" font-size="10" font-family="monospace" fill="currentColor">ENT</text>
      <line x1="56" y1="88" x2="92" y2="88" stroke="currentColor" stroke-width="1.4"/>
      <text x="50" y="92" text-anchor="end" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">1</text>
      <text x="100" y="92" font-size="10" font-family="monospace" fill="currentColor">ENP</text>
      <line x1="56" y1="106" x2="84" y2="106" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="88" cy="106" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <text x="50" y="110" text-anchor="end" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">1</text>
      <text x="100" y="110" font-size="10" font-family="monospace" fill="currentColor">CLR'</text>
      <circle cx="88" cy="124" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <text x="100" y="128" font-size="10" font-family="monospace" fill="currentColor">LOAD'</text>
      ${[
        { y: 148, pin: 'D', val: 'c3=0' },
        { y: 164, pin: 'C', val: 'c2=0' },
        { y: 180, pin: 'B', val: 'c1=1' },
        { y: 196, pin: 'A', val: 'c0=1' }
      ].map((r) => `
        <line x1="56" y1="${r.y}" x2="92" y2="${r.y}" stroke="currentColor" stroke-width="1.4"/>
        <text x="50" y="${r.y + 4}" text-anchor="end" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">${r.val}</text>
        <text x="100" y="${r.y + 4}" font-size="10" font-family="monospace" fill="currentColor">${r.pin}</text>
      `).join('')}
      ${[
        { y: 148, q: 'QD', a: 'A3' },
        { y: 164, q: 'QC', a: 'A2' },
        { y: 180, q: 'QB', a: 'A1' },
        { y: 196, q: 'QA', a: 'A0' }
      ].map((r) => `
        <text x="225" y="${r.y + 4}" text-anchor="end" font-size="10" font-family="monospace" fill="currentColor">${r.q}</text>
        <line x1="232" y1="${r.y}" x2="386" y2="${r.y}" stroke="currentColor" stroke-width="1.5"/>
        <text x="394" y="${r.y + 4}" font-size="10" font-family="monospace" fill="currentColor">${r.a}</text>
      `).join('')}
      <!-- Clean 2-input NAND gate wired from QD & QC -> LOAD' -->
      <circle cx="268" cy="148" r="2.8" fill="currentColor"/>
      <circle cx="290" cy="164" r="2.8" fill="currentColor"/>
      <line x1="268" y1="148" x2="268" y2="108" stroke="currentColor" stroke-width="1.4"/>
      <line x1="290" y1="164" x2="290" y2="108" stroke="currentColor" stroke-width="1.4"/>
      <path d="M 258,108 L 258,86 A 21,21 0 0,1 300,86 L 300,108 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="279" cy="61" r="3.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <polyline points="279,57 279,48 250,48 250,124 84,124" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <!-- 74HC85 (blind part number only!) -->
      <rect x="386" y="48" width="128" height="156" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="450" y="40" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="800" fill="currentColor">74HC85</text>
      <line x1="414" y1="26" x2="414" y2="48" stroke="currentColor" stroke-width="1.4"/>
      <line x1="450" y1="26" x2="450" y2="48" stroke="currentColor" stroke-width="1.4"/>
      <line x1="486" y1="26" x2="486" y2="48" stroke="currentColor" stroke-width="1.4"/>
      <text x="414" y="21" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">0</text>
      <text x="450" y="21" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">0</text>
      <text x="486" y="21" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">1</text>
      <text x="414" y="61" text-anchor="middle" font-size="8.5" font-family="monospace" fill="currentColor">I&gt;</text>
      <text x="450" y="61" text-anchor="middle" font-size="8.5" font-family="monospace" fill="currentColor">I&lt;</text>
      <text x="486" y="61" text-anchor="middle" font-size="8.5" font-family="monospace" fill="currentColor">I=</text>
      ${[
        { y: 78, b: 'B3', v: 'd3=0' },
        { y: 94, b: 'B2', v: 'd2=1' },
        { y: 110, b: 'B1', v: 'd1=1' },
        { y: 126, b: 'B0', v: 'd0=0' }
      ].map((r) => `
        <line x1="354" y1="${r.y}" x2="386" y2="${r.y}" stroke="currentColor" stroke-width="1.4"/>
        <text x="348" y="${r.y + 4}" text-anchor="end" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">${r.v}</text>
        <text x="394" y="${r.y + 4}" font-size="10" font-family="monospace" fill="currentColor">${r.b}</text>
      `).join('')}
      ${[
        { y: 92, lbl: 'O(A>B)', out: 'X' },
        { y: 128, lbl: 'O(A<B)', out: 'Y' },
        { y: 164, lbl: 'O(A=B)', out: 'Z' }
      ].map((r) => `
        <text x="506" y="${r.y + 4}" text-anchor="end" font-size="9.5" font-family="monospace" fill="currentColor">${r.lbl}</text>
        <line x1="514" y1="${r.y}" x2="548" y2="${r.y}" stroke="currentColor" stroke-width="1.6"/>
        <text x="556" y="${r.y + 5}" font-size="13" font-family="monospace" font-weight="700" fill="currentColor">${r.out}</text>
      `).join('')}
    `, '74ALS163 and 74HC85 Circuit Schematic'),

    // 8. Exam 2024 Q40-Q42: IC 74151 (clean blind schematic)
    exam2024_q40_74151: () => render74151(['0', '1', 'd', 'd', '0', 'd', 'd', '0'], ['a', 'b', 'c']),

    // 9. Exam 2024 Q43-Q45: 3-to-8 Decoder with x' on S2 (NO red spoiler callout!)
    exam2024_q43_dec38: () => wrap(440, 198, `
      <rect x="86" y="14" width="102" height="174" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="137" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">3-to-8</text>
      <text x="137" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Decoder</text>
      <line x1="48" y1="64" x2="86" y2="64" stroke="currentColor" stroke-width="1.6"/>
      <text x="40" y="68" text-anchor="end" font-size="13" font-family="monospace" font-weight="700" fill="currentColor">x'</text>
      <text x="94" y="68" font-size="10.5" font-family="monospace" fill="currentColor">S2</text>
      <line x1="48" y1="102" x2="86" y2="102" stroke="currentColor" stroke-width="1.6"/>
      <text x="40" y="106" text-anchor="end" font-size="13" font-family="monospace" font-weight="700" fill="currentColor">y</text>
      <text x="94" y="106" font-size="10.5" font-family="monospace" fill="currentColor">S1</text>
      <line x1="48" y1="140" x2="86" y2="140" stroke="currentColor" stroke-width="1.6"/>
      <text x="40" y="144" text-anchor="end" font-size="13" font-family="monospace" font-weight="700" fill="currentColor">z</text>
      <text x="94" y="144" font-size="10.5" font-family="monospace" fill="currentColor">S0</text>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `
        <text x="180" y="${30 + i * 21}" text-anchor="end" font-size="10.5" font-family="monospace" fill="currentColor">${i}</text>
      `).join('')}
      <!-- Wires to S OR gate (1,2,4,7) -->
      <polyline points="188,47 312,47" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <polyline points="188,68 224,68 224,55 314,55" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <polyline points="188,110 238,110 238,63 314,63" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <polyline points="188,173 252,173 252,71 312,71" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <path d="M 308,40 Q 322,59 308,78 L 338,78 Q 358,78 368,59 Q 358,40 338,40 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <line x1="368" y1="59" x2="398" y2="59" stroke="currentColor" stroke-width="1.7"/>
      <text x="406" y="64" font-size="14" font-family="monospace" font-weight="700" fill="currentColor">S</text>
      <!-- Wires to C OR gate (3,5,6,7) -->
      <polyline points="188,89 268,89 268,124 312,124" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <polyline points="188,131 314,131" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <polyline points="188,152 280,152 280,139 314,139" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="252" cy="173" r="2.6" fill="currentColor"/>
      <polyline points="252,173 292,173 292,147 312,147" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <path d="M 308,116 Q 322,135 308,154 L 338,154 Q 358,154 368,135 Q 358,116 338,116 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <line x1="368" y1="135" x2="398" y2="135" stroke="currentColor" stroke-width="1.7"/>
      <text x="406" y="140" font-size="14" font-family="monospace" font-weight="700" fill="currentColor">C</text>
    `, '3-to-8 Decoder with OR Gates'),

    // 10. Exam 2024 Q47-Q49: 2-bit Ripple Counter + Gates
    exam2024_q47_glitch: () => wrap(520, 175, `
      <rect x="64" y="44" width="76" height="90" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="74" y="66" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">D</text>
      <text x="132" y="66" text-anchor="end" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">QA</text>
      <text x="132" y="122" text-anchor="end" font-size="11" font-family="monospace" fill="currentColor">QA'</text>
      <circle cx="144" cy="118" r="3.4" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="60" cy="90" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <polygon points="64,84 74,90 64,96" fill="none" stroke="currentColor" stroke-width="1.3"/>
      <line x1="22" y1="90" x2="56" y2="90" stroke="currentColor" stroke-width="1.6"/>
      <text x="18" y="82" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">CLK</text>
      <polyline points="148,118 156,118 156,154 46,154 46,62 64,62" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <line x1="140" y1="62" x2="180" y2="62" stroke="currentColor" stroke-width="1.5"/>
      <polyline points="168,62 168,90 198,90" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="168" cy="62" r="2.6" fill="currentColor"/>
      <rect x="206" y="44" width="76" height="90" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="216" y="66" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">D</text>
      <text x="274" y="66" text-anchor="end" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">QB</text>
      <text x="274" y="122" text-anchor="end" font-size="11" font-family="monospace" fill="currentColor">QB'</text>
      <circle cx="286" cy="118" r="3.4" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="202" cy="90" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <polygon points="206,84 216,90 206,96" fill="none" stroke="currentColor" stroke-width="1.3"/>
      <polyline points="290,118 298,118 298,154 188,154 188,62 206,62" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <polyline points="168,62 168,26 330,26 330,38 344,38" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <polyline points="282,62 320,62 320,54 344,54" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <path d="M 344,30 L 368,30 A 16,16 0 0,1 368,62 L 344,62 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="388" cy="46" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <text x="364" y="50" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">G1</text>
      <polyline points="156,154 156,164 328,164 328,132 344,132" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <polyline points="298,118 344,118" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <path d="M 344,108 L 368,108 A 16,16 0 0,1 368,140 L 344,140 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="388" cy="124" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <text x="364" y="128" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">G2</text>
      <polyline points="392,46 410,46 410,76 426,76" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <polyline points="392,124 410,124 410,94 426,94" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="430" cy="76" r="3.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="430" cy="94" r="3.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <path d="M 432,68 Q 444,85 432,102 L 456,102 Q 474,102 482,85 Q 474,68 456,68 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <text x="457" y="89" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">G3</text>
      <line x1="482" y1="85" x2="500" y2="85" stroke="currentColor" stroke-width="1.7"/>
      <text x="505" y="90" font-size="13.5" font-family="monospace" font-weight="700" fill="currentColor">X</text>
    `, '2-bit Ripple Counter with Output Logic'),

    // 11. Exam 2024 Q50-Q52: 3-bit State Diagram (ALL 8 states identical neutral style — NO orange spoiler!)
    exam2024_q50_fsm: () => wrap(490, 175, `
      ${[
        { id: '000', x: 225, y: 34 },
        { id: '001', x: 300, y: 84 },
        { id: '010', x: 276, y: 144 },
        { id: '011', x: 174, y: 144 },
        { id: '100', x: 150, y: 84 },
        { id: '111', x: 58, y: 84 },
        { id: '101', x: 400, y: 84 },
        { id: '110', x: 400, y: 144 }
      ].map((n) => `
        <ellipse cx="${n.x}" cy="${n.y}" rx="28" ry="18" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
        <text x="${n.x}" y="${n.y + 4.5}" text-anchor="middle" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">${n.id}</text>
      `).join('')}
      <line x1="248" y1="46" x2="278" y2="68" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="292" y1="102" x2="283" y2="125" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="248" y1="144" x2="205" y2="144" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="166" y1="126" x2="157" y2="104" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="172" y1="68" x2="201" y2="47" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="86" y1="84" x2="120" y2="84" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="376" y1="95" x2="305" y2="132" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="372" y1="144" x2="307" y2="144" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="30" y="28" font-size="10.5" font-family="monospace" fill="currentColor" opacity="0.78">ABC (MSB = A, LSB = C)</text>
    `, '3-bit Counter State Transition Diagram'),

    // 12. Ripple-Carry Adder Block Diagram (NO tc/2tc/3tc/4tc timing labels, NO printed formula!)
    rca_timing_diagram: () => wrap(560, 152, `
      ${[0, 1, 2, 3].map((i) => {
        const x = 445 - i * 116;
        return `
          <rect x="${x}" y="42" width="76" height="58" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
          <text x="${x + 38}" y="70" text-anchor="middle" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">FA ${i}</text>
          <text x="${x + 38}" y="86" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor" opacity="0.7">${i === 0 ? 'LSB' : i === 3 ? 'MSB' : 'bit ' + i}</text>
          <line x1="${x + 38}" y1="100" x2="${x + 38}" y2="126" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
          <text x="${x + 38}" y="142" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">S${i}</text>
          <line x1="${x + 24}" y1="18" x2="${x + 24}" y2="42" stroke="currentColor" stroke-width="1.4"/>
          <line x1="${x + 52}" y1="18" x2="${x + 52}" y2="42" stroke="currentColor" stroke-width="1.4"/>
          <text x="${x + 24}" y="13" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">A${i}</text>
          <text x="${x + 52}" y="13" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">B${i}</text>
        `;
      }).join('')}
      <line x1="546" y1="71" x2="523" y2="71" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="548" y="63" text-anchor="end" font-size="10" font-family="monospace" font-weight="700" fill="currentColor">Cin</text>
      <line x1="445" y1="71" x2="407" y2="71" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="426" y="63" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">C1</text>
      <line x1="329" y1="71" x2="291" y2="71" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="310" y="63" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">C2</text>
      <line x1="213" y1="71" x2="175" y2="71" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="194" y="63" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">C3</text>
      <line x1="97" y1="71" x2="52" y2="71" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="45" y="75" text-anchor="end" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">Cout</text>
    `, 'Ripple-Carry Adder Schematic'),

    // 13. 74LS138 + 4:1 MUX + Inverter (blind 74LS138 — no "3-to-8 Active-Low" hint!)
    review_slide7_138_mux: () => wrap(520, 190, `
      <rect x="64" y="18" width="122" height="148" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="125" y="42" text-anchor="middle" font-size="13" font-family="monospace" font-weight="800" fill="currentColor">74LS138</text>
      <text x="72" y="84" font-size="10" font-family="monospace" fill="currentColor">A2 A1 A0</text>
      <line x1="28" y1="80" x2="64" y2="80" stroke="currentColor" stroke-width="1.6"/>
      <text x="125" y="148" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">G1=1, G2A'=0, G2B'=0</text>
      ${[
        { y: 48, lbl: "Y2'", m: 'I0' },
        { y: 76, lbl: "Y3'", m: 'I1' },
        { y: 104, lbl: "Y4'", m: 'I2' },
        { y: 132, lbl: "Y5'", m: 'I3' }
      ].map((r) => `
        <text x="178" y="${r.y + 4}" text-anchor="end" font-size="10" font-family="monospace" fill="currentColor">${r.lbl}</text>
        <circle cx="190" cy="${r.y}" r="3.4" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <line x1="194" y1="${r.y}" x2="274" y2="${r.y}" stroke="currentColor" stroke-width="1.5"/>
        <text x="282" y="${r.y + 4}" font-size="10" font-family="monospace" fill="currentColor">${r.m}</text>
      `).join('')}
      <rect x="274" y="28" width="96" height="122" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="322" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">4-to-1</text>
      <text x="322" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">MUX</text>
      <line x1="302" y1="150" x2="302" y2="170" stroke="currentColor" stroke-width="1.5"/>
      <line x1="342" y1="150" x2="342" y2="170" stroke="currentColor" stroke-width="1.5"/>
      <text x="302" y="184" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">S1=A4</text>
      <text x="342" y="184" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">S0=A3</text>
      <line x1="370" y1="90" x2="410" y2="90" stroke="currentColor" stroke-width="1.6"/>
      <polygon points="410,76 410,104 438,90" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="442.5" cy="90" r="3.8" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <line x1="446.5" y1="90" x2="480" y2="90" stroke="currentColor" stroke-width="1.7"/>
      <text x="488" y="95" font-size="14" font-family="monospace" font-weight="700" fill="currentColor">F</text>
    `, '74LS138 with 4-to-1 MUX and Inverter'),

    // 14. 8-bit Cascaded 74HC85 (NO pre-filled 0,0,1 tie answers, NO bottom answer caption!)
    comparator_74hc85_8bit: () => wrap(540, 146, `
      <rect x="70" y="34" width="146" height="92" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="143" y="72" text-anchor="middle" font-size="13" font-family="monospace" font-weight="800" fill="currentColor">74HC85</text>
      <text x="143" y="90" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">A3..A0, B3..B0</text>
      <text x="143" y="24" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor" opacity="0.75">Low-order stage</text>
      <line x1="40" y1="56" x2="70" y2="56" stroke="currentColor" stroke-width="1.4"/>
      <text x="34" y="60" text-anchor="end" font-size="10.5" font-family="monospace" fill="currentColor">?</text>
      <text x="76" y="60" font-size="9" font-family="monospace" fill="currentColor">I&gt;</text>
      <line x1="40" y1="80" x2="70" y2="80" stroke="currentColor" stroke-width="1.4"/>
      <text x="34" y="84" text-anchor="end" font-size="10.5" font-family="monospace" fill="currentColor">?</text>
      <text x="76" y="84" font-size="9" font-family="monospace" fill="currentColor">I&lt;</text>
      <line x1="40" y1="104" x2="70" y2="104" stroke="currentColor" stroke-width="1.4"/>
      <text x="34" y="108" text-anchor="end" font-size="10.5" font-family="monospace" fill="currentColor">?</text>
      <text x="76" y="108" font-size="9" font-family="monospace" fill="currentColor">I=</text>
      <line x1="216" y1="56" x2="296" y2="56" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="216" y1="80" x2="296" y2="80" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
      <line x1="216" y1="104" x2="296" y2="104" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
      <rect x="300" y="34" width="146" height="92" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="373" y="72" text-anchor="middle" font-size="13" font-family="monospace" font-weight="800" fill="currentColor">74HC85</text>
      <text x="373" y="90" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">A7..A4, B7..B4</text>
      <text x="373" y="24" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor" opacity="0.75">High-order stage</text>
      <line x1="446" y1="56" x2="490" y2="56" stroke="currentColor" stroke-width="1.6"/>
      <text x="496" y="60" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">A&gt;B</text>
      <line x1="446" y1="80" x2="490" y2="80" stroke="currentColor" stroke-width="1.6"/>
      <text x="496" y="84" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">A&lt;B</text>
      <line x1="446" y1="104" x2="490" y2="104" stroke="currentColor" stroke-width="1.6"/>
      <text x="496" y="108" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">A=B</text>
    `, '8-bit Cascaded 74HC85 Schematic'),

    // 15. 5-bit Comparator (clean schematic — NO bottom spoiler sentence!)
    comparator_5bit_xnor: () => wrap(450, 142, `
      <rect x="206" y="18" width="146" height="106" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="279" y="64" text-anchor="middle" font-size="13" font-family="monospace" font-weight="800" fill="currentColor">7485</text>
      <text x="279" y="82" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">A4..A1, B4..B1</text>
      <line x1="46" y1="40" x2="206" y2="40" stroke="currentColor" stroke-width="1.5"/>
      <text x="38" y="44" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">A0</text>
      <text x="212" y="44" font-size="9.5" font-family="monospace" fill="currentColor">I(A&gt;B)</text>
      <line x1="46" y1="66" x2="206" y2="66" stroke="currentColor" stroke-width="1.5"/>
      <text x="38" y="70" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">B0</text>
      <text x="212" y="70" font-size="9.5" font-family="monospace" fill="currentColor">I(A&lt;B)</text>
      <circle cx="80" cy="40" r="2.6" fill="currentColor"/>
      <circle cx="64" cy="66" r="2.6" fill="currentColor"/>
      <polyline points="80,40 80,96 118,96" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <polyline points="64,66 64,112 118,112" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <path d="M 114,90 Q 124,104 114,118" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <path d="M 120,90 Q 130,104 120,118 L 146,118 Q 162,118 170,104 Q 162,90 146,90 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="174.5" cy="104" r="3.8" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="179" y1="104" x2="206" y2="104" stroke="currentColor" stroke-width="1.5"/>
      <text x="212" y="108" font-size="9.5" font-family="monospace" fill="currentColor">I(A=B)</text>
      <line x1="352" y1="46" x2="394" y2="46" stroke="currentColor" stroke-width="1.6"/>
      <text x="400" y="50" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">A&gt;B</text>
      <line x1="352" y1="72" x2="394" y2="72" stroke="currentColor" stroke-width="1.6"/>
      <text x="400" y="76" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">A&lt;B</text>
      <line x1="352" y1="98" x2="394" y2="98" stroke="currentColor" stroke-width="1.6"/>
      <text x="400" y="102" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">A=B</text>
    `, '5-bit Comparator Circuit'),

    // 16. 7-Segment Display Digit 4 (NO answer caption!)
    seg7_digit4: () => render7Seg([0, 1, 1, 0, 0, 1, 1]),

    // 17. 74ALS163 vs 74ALS191 Identical Wiring Schematic (NO MOD-12 / MOD-11 spoilers!)
    counter_163_vs_191: () => wrap(560, 176, `
      ${[
        { ox: 28, code: '74ALS163' },
        { ox: 308, code: '74ALS191' }
      ].map((c) => `
        <rect x="${c.ox + 44}" y="30" width="124" height="126" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
        <text x="${c.ox + 106}" y="22" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="800" fill="currentColor">${c.code}</text>
        <polygon points="${c.ox + 44},46 ${c.ox + 53},51 ${c.ox + 44},56" fill="none" stroke="currentColor" stroke-width="1.3"/>
        <line x1="${c.ox + 14}" y1="51" x2="${c.ox + 44}" y2="51" stroke="currentColor" stroke-width="1.4"/>
        <text x="${c.ox + 10}" y="55" text-anchor="end" font-size="9.5" font-family="monospace" fill="currentColor">CLK</text>
        <circle cx="${c.ox + 40}" cy="76" r="3.4" fill="none" stroke="currentColor" stroke-width="1.4"/>
        <text x="${c.ox + 50}" y="80" font-size="9.5" font-family="monospace" fill="currentColor">LOAD'</text>
        <text x="${c.ox + 50}" y="114" font-size="9.5" font-family="monospace" fill="currentColor">DCBA</text>
        <line x1="${c.ox + 14}" y1="110" x2="${c.ox + 44}" y2="110" stroke="currentColor" stroke-width="1.5"/>
        <text x="${c.ox + 10}" y="114" text-anchor="end" font-size="10" font-family="monospace" font-weight="700" fill="currentColor">0001</text>
        <text x="${c.ox + 160}" y="68" text-anchor="end" font-size="9.5" font-family="monospace" fill="currentColor">QD</text>
        <text x="${c.ox + 160}" y="90" text-anchor="end" font-size="9.5" font-family="monospace" fill="currentColor">QC</text>
        <text x="${c.ox + 160}" y="112" text-anchor="end" font-size="9.5" font-family="monospace" fill="currentColor">QB</text>
        <text x="${c.ox + 160}" y="134" text-anchor="end" font-size="9.5" font-family="monospace" fill="currentColor">QA</text>
        <!-- 2-input NAND(QD, QC) -> LOAD' -->
        <line x1="${c.ox + 168}" y1="64" x2="${c.ox + 194}" y2="64" stroke="currentColor" stroke-width="1.4"/>
        <line x1="${c.ox + 168}" y1="86" x2="${c.ox + 194}" y2="86" stroke="currentColor" stroke-width="1.4"/>
        <path d="M ${c.ox + 194},56 L ${c.ox + 210},56 A 18,18 0 0,1 ${c.ox + 210},94 L ${c.ox + 194},94 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.5"/>
        <circle cx="${c.ox + 232}" cy="75" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <polyline points="${c.ox + 236},75 ${c.ox + 244},75 ${c.ox + 244},166 ${c.ox + 22},166 ${c.ox + 22},76 ${c.ox + 36},76" fill="none" stroke="currentColor" stroke-width="1.4"/>
      `).join('')}
    `, '74ALS163 vs 74ALS191 Identical Load Circuit'),

    // 18. 74LS293 Internal Pinout Symbol (unwired CP0'/CP1'/MR1/MR2 — NO Q0->CP1' or reset answer spoiler!)
    ic_74ls293_block: () => wrap(490, 162, `
      <rect x="64" y="18" width="356" height="124" rx="4" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5,3"/>
      <text x="242" y="13" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800" fill="currentColor">74LS293</text>
      <!-- Internal MOD-2 -->
      <rect x="92" y="34" width="94" height="58" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <text x="139" y="60" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">MOD-2</text>
      <text x="139" y="76" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">Q0</text>
      <line x1="26" y1="63" x2="84" y2="63" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="88" cy="63" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <text x="20" y="67" text-anchor="end" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">CP0'</text>
      <line x1="139" y1="34" x2="139" y2="18" stroke="currentColor" stroke-width="1.4"/>
      <!-- Internal MOD-8 -->
      <rect x="236" y="34" width="160" height="58" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <text x="316" y="60" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">MOD-8</text>
      <text x="316" y="76" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">Q1 · Q2 · Q3</text>
      <circle cx="232" cy="63" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="204" y1="63" x2="228" y2="63" stroke="currentColor" stroke-width="1.5"/>
      <text x="201" y="67" text-anchor="end" font-size="10" font-family="monospace" font-weight="700" fill="currentColor">CP1'</text>
      <!-- Internal MR1/MR2 NAND gate to async CLR -->
      <line x1="26" y1="112" x2="176" y2="112" stroke="currentColor" stroke-width="1.4"/>
      <text x="20" y="116" text-anchor="end" font-size="10" font-family="monospace" font-weight="700" fill="currentColor">MR1</text>
      <line x1="26" y1="128" x2="176" y2="128" stroke="currentColor" stroke-width="1.4"/>
      <text x="20" y="132" text-anchor="end" font-size="10" font-family="monospace" font-weight="700" fill="currentColor">MR2</text>
      <path d="M 176,106 L 194,106 A 14,14 0 0,1 194,134 L 176,134 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="212" cy="120" r="3.4" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <polyline points="216,120 316,120 316,92" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <polyline points="216,120 139,120 139,92" fill="none" stroke="currentColor" stroke-width="1.4"/>
    `, 'IC 74LS293 Internal Block Symbol'),

    // 19. 74HC173 Shared Data Bus (NEUTRAL registers — NO pre-answered OE'/IE' values or transfer arrows!)
    bus_74als173: () => wrap(490, 174, `
      ${[
        { y: 18, name: 'Register A (74HC173)', pins: "OE_A' , IE_A' , CLK" },
        { y: 68, name: 'Register B (74HC173)', pins: "OE_B' , IE_B' , CLK" },
        { y: 118, name: 'Register C (74HC173)', pins: "OE_C' , IE_C' , CLK" }
      ].map((r) => `
        <rect x="30" y="${r.y}" width="268" height="40" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
        <text x="44" y="${r.y + 17}" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">${r.name}</text>
        <text x="44" y="${r.y + 32}" font-size="9.5" font-family="monospace" fill="currentColor" opacity="0.78">${r.pins}</text>
        <line x1="298" y1="${r.y + 20}" x2="372" y2="${r.y + 20}" stroke="currentColor" stroke-width="1.6" marker-start="url(#arr)" marker-end="url(#arr)"/>
      `).join('')}
      <rect x="374" y="14" width="84" height="148" rx="4" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.7"/>
      <text x="416" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">4-bit</text>
      <text x="416" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Data Bus</text>
      <text x="416" y="112" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">DB3..DB0</text>
    `, 'Three 74HC173 Registers on Common 4-bit Data Bus'),

    // 20. 4-bit Johnson Counter Schematic (CLEAN circuit ONLY — NO 8-state sequence spoiler!)
    johnson_4bit: () => wrap(520, 128, `
      ${[3, 2, 1, 0].map((bit, idx) => {
        const x = 40 + idx * 116;
        return `
          <rect x="${x}" y="34" width="76" height="66" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
          <text x="${x + 10}" y="54" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">D${bit}</text>
          <text x="${x + 66}" y="54" text-anchor="end" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">Q${bit}</text>
          <text x="${x + 66}" y="88" text-anchor="end" font-size="10" font-family="monospace" fill="currentColor">Q${bit}'</text>
          <polygon points="${x},74 ${x + 10},80 ${x},86" fill="none" stroke="currentColor" stroke-width="1.3"/>
          <line x1="${x - 10}" y1="80" x2="${x}" y2="80" stroke="currentColor" stroke-width="1.4"/>
          <line x1="${x - 10}" y1="80" x2="${x - 10}" y2="114" stroke="currentColor" stroke-width="1.4"/>
          <circle cx="${x - 10}" cy="114" r="2.3" fill="currentColor"/>
          ${idx < 3 ? `<line x1="${x + 76}" y1="50" x2="${x + 116}" y2="50" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>` : ''}
        `;
      }).join('')}
      <!-- Feedback wire Q0' -> D3 -->
      <polyline points="464,84 494,84 494,14 14,14 14,50 38,50" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <!-- Common CLK rail -->
      <line x1="14" y1="114" x2="378" y2="114" stroke="currentColor" stroke-width="1.5"/>
      <text x="12" y="109" font-size="10" font-family="monospace" font-weight="700" fill="currentColor">CLK</text>
    `, '4-bit Shift Register Feedback Circuit'),

    // 21. Edge Detector Circuit (CLEAN gates only — NO delay/spike answer text!)
    lab3_edge_detector: () => wrap(460, 110, `
      <line x1="22" y1="62" x2="66" y2="62" stroke="currentColor" stroke-width="1.6"/>
      <text x="16" y="54" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">IN</text>
      <circle cx="52" cy="62" r="2.8" fill="currentColor"/>
      <polyline points="52,62 52,24 300,24 300,46 318,46" fill="none" stroke="currentColor" stroke-width="1.5"/>
      ${[70, 146, 222].map((x) => `
        <polygon points="${x},48 ${x},76 ${x + 30},62" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.5"/>
        <circle cx="${x + 34}" cy="62" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <line x1="${x + 38}" y1="62" x2="${x + 76}" y2="62" stroke="currentColor" stroke-width="1.5"/>
      `).join('')}
      <path d="M 318,34 L 350,34 A 22,22 0 0,1 350,78 L 318,78 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <circle cx="376" cy="56" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <line x1="380" y1="56" x2="416" y2="56" stroke="currentColor" stroke-width="1.7"/>
      <text x="422" y="60" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">OUT</text>
    `, 'Inverter Chain and NAND Gate Circuit'),

    // 22. Ex2 Q18: 74151 (NO "Note: D = MSB" spoiler!)
    ex2_q18_74151: () => render74151(['0', 'D', '0', 'D', '0', '0', '1', '0'], ['A', 'B', 'C']),

    // 23. MOD-6 Async Counter (CLEAN 2-input NAND symbol wired to Q2, Q1 -> CLR' — NO glitch spoiler!)
    mod6_ripple_glitch: () => wrap(520, 174, `
      ${[
        { x: 52, q: 'Q2' },
        { x: 202, q: 'Q1' },
        { x: 352, q: 'Q0' }
      ].map((f) => `
        <rect x="${f.x}" y="66" width="88" height="74" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
        <text x="${f.x + 12}" y="86" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">${f.q}</text>
        <text x="${f.x + 78}" y="86" text-anchor="end" font-size="10" font-family="monospace" fill="currentColor">J=1</text>
        <text x="${f.x + 78}" y="128" text-anchor="end" font-size="10" font-family="monospace" fill="currentColor">K=1</text>
        <text x="${f.x + 44}" y="134" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">CLR'</text>
        <circle cx="${f.x + 44}" cy="144" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <polygon points="${f.x + 88},98 ${f.x + 80},103 ${f.x + 88},108" fill="none" stroke="currentColor" stroke-width="1.3"/>
        <circle cx="${f.x + 92}" cy="103" r="3.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
        <line x1="${f.x + 44}" y1="148" x2="${f.x + 44}" y2="160" stroke="currentColor" stroke-width="1.5"/>
      `).join('')}
      <line x1="448" y1="103" x2="496" y2="103" stroke="currentColor" stroke-width="1.6"/>
      <text x="480" y="94" text-anchor="middle" font-size="10" font-family="monospace" font-weight="700" fill="currentColor">CLK</text>
      <text x="480" y="117" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">24 kHz</text>
      <polyline points="352,82 322,82 322,103 298,103" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <polyline points="202,82 172,82 172,103 148,103" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <!-- Clean 2-input NAND gate facing left -->
      <path d="M 192,16 L 166,16 A 16,16 0 0,0 166,48 L 192,48 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="146" cy="32" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <!-- Q2 and Q1 taps into NAND -->
      <polyline points="52,82 38,82 38,24 192,24" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <polyline points="202,82 202,40 192,40" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="202" cy="82" r="2.6" fill="currentColor"/>
      <!-- NAND output to CLR' bus -->
      <polyline points="142,32 18,32 18,160 396,160" fill="none" stroke="currentColor" stroke-width="1.5"/>
    `, '3-bit Asynchronous Counter with NAND Clear'),

    // 24. 74LS382 / 74HC382 IC Symbol ONLY (NO printed 000..111 opcode cheat-sheet!)
    ic_74hc382_alu: () => wrap(440, 160, `
      <rect x="134" y="18" width="160" height="124" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="214" y="76" text-anchor="middle" font-size="13.5" font-family="monospace" font-weight="800" fill="currentColor">74LS382</text>
      <text x="214" y="94" text-anchor="middle" font-size="11" font-family="monospace" fill="currentColor" opacity="0.72">(74HC382)</text>
      <line x1="72" y1="38" x2="134" y2="38" stroke="currentColor" stroke-width="1.6"/>
      <text x="66" y="42" text-anchor="end" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">A3..A0</text>
      <line x1="72" y1="68" x2="134" y2="68" stroke="currentColor" stroke-width="1.6"/>
      <text x="66" y="72" text-anchor="end" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">B3..B0</text>
      <line x1="72" y1="98" x2="134" y2="98" stroke="currentColor" stroke-width="1.5"/>
      <text x="66" y="102" text-anchor="end" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">CN</text>
      <line x1="72" y1="126" x2="134" y2="126" stroke="currentColor" stroke-width="1.6"/>
      <text x="66" y="130" text-anchor="end" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">S2..S0</text>
      <line x1="294" y1="48" x2="358" y2="48" stroke="currentColor" stroke-width="1.7"/>
      <text x="364" y="52" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">F3..F0</text>
      <line x1="294" y1="84" x2="358" y2="84" stroke="currentColor" stroke-width="1.5"/>
      <text x="364" y="88" font-size="11" font-family="monospace" fill="currentColor">CN+4</text>
      <line x1="294" y1="118" x2="358" y2="118" stroke="currentColor" stroke-width="1.6"/>
      <text x="364" y="122" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">OVR</text>
    `, 'IC 74LS382 / 74HC382 Block Symbol'),

    // 25. Serial JK-FF Analysis Circuit
    serial_jk_stream: () => wrap(480, 175, `
      <path d="M 104,40 Q 116,58 104,76 L 132,76 Q 152,76 162,58 Q 152,40 132,40 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <line x1="36" y1="48" x2="108" y2="48" stroke="currentColor" stroke-width="1.6"/>
      <text x="26" y="52" text-anchor="end" font-size="13" font-family="monospace" font-weight="700" fill="currentColor">X</text>
      <circle cx="64" cy="48" r="2.8" fill="currentColor"/>
      <polyline points="64,48 64,126 196,126" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="162" y1="58" x2="196" y2="58" stroke="currentColor" stroke-width="1.6"/>
      <rect x="196" y="40" width="90" height="104" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="206" y="62" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">J</text>
      <text x="206" y="130" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">K</text>
      <polygon points="196,86 208,92 196,98" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <text x="212" y="96" font-size="10" font-family="monospace" fill="currentColor">CLK</text>
      <text x="276" y="62" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">Q</text>
      <text x="276" y="130" text-anchor="end" font-size="12" font-family="monospace" fill="currentColor">Q'</text>
      <polyline points="286,126 306,126 306,160 84,160 84,68 108,68" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <line x1="286" y1="58" x2="338" y2="58" stroke="currentColor" stroke-width="1.6"/>
      <polyline points="338,58 338,80 364,80" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="136" cy="126" r="2.6" fill="currentColor"/>
      <polyline points="136,126 136,152 338,152 338,98 364,98" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <path d="M 358,72 Q 368,89 358,106" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <path d="M 364,72 Q 374,89 364,106 L 392,106 Q 410,106 420,89 Q 410,72 392,72 Z" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <line x1="420" y1="89" x2="450" y2="89" stroke="currentColor" stroke-width="1.7"/>
      <text x="458" y="94" font-size="14" font-family="monospace" font-weight="700" fill="currentColor">Y</text>
    `, 'Serial Input JK Flip-Flop Sequential Circuit'),

    // 26. 2-bit MUX+D-FF Register Circuit (NO bottom mode-description spoiler!)
    mux_dff_shift_load: () => wrap(490, 162, `
      <polygon points="56,34 106,46 106,100 56,112" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <text x="80" y="77" text-anchor="middle" font-size="10" font-family="monospace" font-weight="700" fill="currentColor">2:1</text>
      <text x="64" y="58" font-size="9.5" font-family="monospace" fill="currentColor">0</text>
      <text x="64" y="94" font-size="9.5" font-family="monospace" fill="currentColor">1</text>
      <line x1="24" y1="54" x2="56" y2="54" stroke="currentColor" stroke-width="1.5"/>
      <text x="20" y="58" text-anchor="end" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">A1</text>
      <rect x="136" y="40" width="76" height="84" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <line x1="106" y1="73" x2="136" y2="73" stroke="currentColor" stroke-width="1.5"/>
      <text x="144" y="77" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">D</text>
      <text x="204" y="77" text-anchor="end" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">Q1</text>
      <polygon points="136,102 146,108 136,114" fill="none" stroke="currentColor" stroke-width="1.3"/>
      <polygon points="266,34 316,46 316,100 266,112" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <text x="290" y="77" text-anchor="middle" font-size="10" font-family="monospace" font-weight="700" fill="currentColor">2:1</text>
      <text x="274" y="58" font-size="9.5" font-family="monospace" fill="currentColor">0</text>
      <text x="274" y="94" font-size="9.5" font-family="monospace" fill="currentColor">1</text>
      <line x1="234" y1="54" x2="266" y2="54" stroke="currentColor" stroke-width="1.5"/>
      <text x="230" y="58" text-anchor="end" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">A0</text>
      <polyline points="212,73 244,73 244,90 266,90" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <rect x="346" y="40" width="76" height="84" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <line x1="316" y1="73" x2="346" y2="73" stroke="currentColor" stroke-width="1.5"/>
      <text x="354" y="77" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">D</text>
      <text x="414" y="77" text-anchor="end" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">Q0</text>
      <polygon points="346,102 356,108 346,114" fill="none" stroke="currentColor" stroke-width="1.3"/>
      <polyline points="422,73 450,73 450,150 38,150 38,90 56,90" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <polyline points="24,16 291,16 291,40" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="81" y1="16" x2="81" y2="40" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="81" cy="16" r="2.6" fill="currentColor"/>
      <text x="20" y="20" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="currentColor">S</text>
      <polyline points="24,136 330,136 330,108 346,108" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <polyline points="122,136 122,108 136,108" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="122" cy="136" r="2.6" fill="currentColor"/>
      <text x="20" y="140" text-anchor="end" font-size="11.5" font-family="monospace" font-weight="700" fill="currentColor">C</text>
    `, '2-bit MUX and D Flip-Flop Register'),

    // 27. Register-to-Register Path (CLEAN block diagram — NO T_min / f_max formula spoiler!)
    reg_to_reg_timing: () => wrap(520, 120, `
      <rect x="26" y="22" width="88" height="64" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <text x="70" y="51" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Reg 1</text>
      <text x="70" y="67" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor" opacity="0.72">(Launch)</text>
      <polygon points="62,86 70,76 78,86" fill="none" stroke="currentColor" stroke-width="1.3"/>
      <line x1="114" y1="54" x2="178" y2="54" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <rect x="182" y="18" width="156" height="72" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <text x="260" y="51" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Combinational</text>
      <text x="260" y="67" text-anchor="middle" font-size="10.5" font-family="monospace" fill="currentColor">RCA Logic</text>
      <line x1="338" y1="54" x2="402" y2="54" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <rect x="406" y="22" width="88" height="64" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.6"/>
      <text x="450" y="51" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Reg 2</text>
      <text x="450" y="67" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor" opacity="0.72">(Capture)</text>
      <polygon points="442,86 450,76 458,86" fill="none" stroke="currentColor" stroke-width="1.3"/>
      <polyline points="70,86 70,104 450,104 450,86" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <text x="260" y="116" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">CLK</text>
    `, 'Register-to-Register Combinational Path'),

    // 28. 74LS283 / 7483 Symbol ONLY (NO B ⊕ SUB / C0=SUB / A-B formula spoiler!)
    adder_subtractor_74283: () => wrap(480, 142, `
      <rect x="150" y="34" width="180" height="72" rx="4" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.7"/>
      <text x="240" y="75" text-anchor="middle" font-size="13.5" font-family="monospace" font-weight="800" fill="currentColor">74LS283 / 7483</text>
      <line x1="202" y1="10" x2="202" y2="34" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="172" y="22" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">A3..A0</text>
      <line x1="278" y1="10" x2="278" y2="34" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr)"/>
      <text x="286" y="22" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">B3..B0</text>
      <line x1="394" y1="70" x2="332" y2="70" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="400" y="74" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">C0</text>
      <line x1="150" y1="70" x2="92" y2="70" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="86" y="74" text-anchor="end" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">C4</text>
      <line x1="240" y1="106" x2="240" y2="128" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="240" y="139" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="currentColor">Σ3..Σ0</text>
    `, 'IC 74LS283 / 7483 Block Symbol')
  };

  global.DS_SVG = {
    get: function (key) {
      if (!key) return '';
      if (typeof key === 'object' && key.type === '74151') {
        return render74151(key.inputs, key.selects);
      }
      if (typeof key === 'object' && key.type === '7seg') {
        return render7Seg(key.bits);
      }
      return DIAGRAMS[key] ? DIAGRAMS[key]() : '';
    },
    render7Seg: render7Seg,
    render74151: render74151,
    keys: Object.keys(DIAGRAMS)
  };
})(window);
