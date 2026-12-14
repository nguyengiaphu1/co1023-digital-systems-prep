/* ==========================================================================
   CO1023 Digital Systems — Crisp Inline SVG Schematic, K-Map & Waveform Library
   All schematics rendered with clean engineering vector lines and high contrast
   ========================================================================== */
(function (global) {
  'use strict';

  function wrap(w, h, inner, label) {
    return `<svg class="ds-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label || 'Digital Logic Diagram'}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="currentColor"/>
        </marker>
        <marker id="arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0284c7"/>
        </marker>
      </defs>
      ${inner}
    </svg>`;
  }

  // Helper: render a 7-segment display SVG for any 7-bit active-HIGH pattern [a,b,c,d,e,f,g]
  function render7Seg(activeHighBits, caption) {
    const on = '#ef4444';
    const off = 'rgba(148,163,184,0.22)';
    const c = (i) => (activeHighBits[i] ? on : off);
    const segs = [
      `<polygon points="48,22 102,22 94,32 56,32" fill="${c(0)}" stroke="rgba(0,0,0,0.12)" stroke-width="0.8"/>`, // a
      `<polygon points="106,26 114,34 110,74 102,80 96,72 99,34" fill="${c(1)}" stroke="rgba(0,0,0,0.12)" stroke-width="0.8"/>`, // b
      `<polygon points="102,86 109,92 105,134 96,142 91,132 95,93" fill="${c(2)}" stroke="rgba(0,0,0,0.12)" stroke-width="0.8"/>`, // c
      `<polygon points="44,144 94,144 87,134 52,134" fill="${c(3)}" stroke="rgba(0,0,0,0.12)" stroke-width="0.8"/>`, // d
      `<polygon points="40,86 48,93 44,132 36,140 31,132 35,92" fill="${c(4)}" stroke="rgba(0,0,0,0.12)" stroke-width="0.8"/>`, // e
      `<polygon points="44,26 52,34 49,72 41,80 35,74 39,34" fill="${c(5)}" stroke="rgba(0,0,0,0.12)" stroke-width="0.8"/>`, // f
      `<polygon points="46,83 54,77 94,77 100,83 93,89 53,89" fill="${c(6)}" stroke="rgba(0,0,0,0.12)" stroke-width="0.8"/>`  // g
    ].join('');
    const labels = `
      <text x="75" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">a</text>
      <text x="122" y="57" font-size="11" font-weight="700" fill="currentColor">b</text>
      <text x="118" y="118" font-size="11" font-weight="700" fill="currentColor">c</text>
      <text x="70" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">d</text>
      <text x="20" y="118" font-size="11" font-weight="700" fill="currentColor">e</text>
      <text x="23" y="57" font-size="11" font-weight="700" fill="currentColor">f</text>
      <text x="74" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">g</text>
    `;
    const cap = caption ? `<text x="140" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">${caption}</text>` : '';
    return wrap(280, caption ? 190 : 168, `<g transform="translate(65,0)">${segs + labels}</g>${cap}`, '7-Segment LED Display');
  }

  // Helper: render a clean 74151 8-to-1 MUX with custom inputs I7..I0 and select labels
  function render74151(inputsI0toI7, sLabels, extraNote) {
    const s = sLabels || ['a', 'b', 'c'];
    let rows = '';
    for (let i = 7; i >= 0; i--) {
      const y = 26 + (7 - i) * 20;
      const val = inputsI0toI7[i];
      rows += `
        <line x1="62" y1="${y}" x2="96" y2="${y}" stroke="currentColor" stroke-width="1.6"/>
        <text x="56" y="${y + 4}" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="#0284c7">${val}</text>
        <text x="103" y="${y + 4}" font-size="11" font-family="monospace" fill="currentColor">I${i}</text>
      `;
    }
    const inner = `
      <rect x="96" y="12" width="124" height="196" rx="10" fill="rgba(14,165,233,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <text x="158" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">74151</text>
      <text x="158" y="50" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.72">8-to-1 MUX</text>
      ${rows}
      <line x1="62" y1="188" x2="88" y2="188" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="92" cy="188" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <text x="56" y="192" text-anchor="end" font-size="12" font-family="monospace" font-weight="700" fill="#059669">0</text>
      <text x="103" y="192" font-size="11" font-family="monospace" fill="currentColor">E'</text>
      <line x1="220" y1="90" x2="262" y2="90" stroke="currentColor" stroke-width="1.8"/>
      <text x="213" y="94" text-anchor="end" font-size="11" font-family="monospace" fill="currentColor">Z</text>
      <text x="270" y="94" font-size="13" font-weight="800" fill="#0284c7">Z</text>
      <line x1="228" y1="126" x2="262" y2="126" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="224" cy="126" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <text x="213" y="130" text-anchor="end" font-size="11" font-family="monospace" fill="currentColor">Z'</text>
      <text x="270" y="130" font-size="12" font-weight="700" fill="currentColor">Z'</text>
      <!-- Select lines -->
      <line x1="128" y1="208" x2="128" y2="232" stroke="currentColor" stroke-width="1.6"/>
      <line x1="158" y1="208" x2="158" y2="232" stroke="currentColor" stroke-width="1.6"/>
      <line x1="188" y1="208" x2="188" y2="232" stroke="currentColor" stroke-width="1.6"/>
      <text x="128" y="201" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">S2</text>
      <text x="158" y="201" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">S1</text>
      <text x="188" y="201" text-anchor="middle" font-size="10" font-family="monospace" fill="currentColor">S0</text>
      <text x="128" y="246" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">${s[0]}</text>
      <text x="158" y="246" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">${s[1]}</text>
      <text x="188" y="246" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">${s[2]}</text>
      ${extraNote ? `<text x="158" y="264" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">${extraNote}</text>` : ''}
    `;
    return wrap(310, extraNote ? 274 : 258, inner, 'IC 74151 8-to-1 Multiplexer');
  }

  // Named static SVG diagrams for the 200-question bank
  const DIAGRAMS = {
    // 1. Exam 2024 Q1-Q5: MOD-10 Async Up Counter with exact 1010 decode to active-low CLR'
    exam2024_q1_counter: () => wrap(660, 215, `
      <!-- 4 JK FFs from left (Qd) to right (Qa) -->
      ${[
        { x: 40, name: 'Qd', q: 'Qd', qb: "Qd'" },
        { x: 190, name: 'Qc', q: 'Qc', qb: "Qc'" },
        { x: 340, name: 'Qb', q: 'Qb', qb: "Qb'" },
        { x: 490, name: 'Qa', q: 'Qa', qb: "Qa'" }
      ].map((f) => `
        <rect x="${f.x}" y="82" width="90" height="84" rx="7" fill="rgba(14,165,233,0.08)" stroke="currentColor" stroke-width="1.7"/>
        <text x="${f.x + 12}" y="102" font-size="12" font-weight="800" fill="#0284c7">${f.q}</text>
        <text x="${f.x + 12}" y="148" font-size="11" fill="currentColor" opacity="0.7">${f.qb}</text>
        <text x="${f.x + 78}" y="102" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">J</text>
        <text x="${f.x + 78}" y="148" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">K</text>
        <text x="${f.x + 74}" y="128" text-anchor="end" font-size="10" fill="currentColor">CLK</text>
        <polygon points="${f.x + 90},119 ${f.x + 81},124 ${f.x + 90},129" fill="none" stroke="currentColor" stroke-width="1.3"/>
        <circle cx="${f.x + 94}" cy="124" r="3.8" fill="none" stroke="#ef4444" stroke-width="1.6"/>
        <text x="${f.x + 45}" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">CLR'</text>
        <circle cx="${f.x + 45}" cy="170" r="3.8" fill="none" stroke="#ef4444" stroke-width="1.6"/>
        <!-- J & K tied to Vcc -->
        <line x1="${f.x + 90}" y1="98" x2="${f.x + 105}" y2="98" stroke="#059669" stroke-width="1.5"/>
        <line x1="${f.x + 90}" y1="144" x2="${f.x + 105}" y2="144" stroke="#059669" stroke-width="1.5"/>
        <line x1="${f.x + 105}" y1="98" x2="${f.x + 105}" y2="196" stroke="#059669" stroke-width="1.5"/>
        <circle cx="${f.x + 105}" cy="196" r="2.6" fill="#059669"/>
        <!-- CLR rail connection -->
        <line x1="${f.x + 45}" y1="174" x2="${f.x + 45}" y2="184" stroke="#e11d48" stroke-width="1.5"/>
      `).join('')}
      <!-- CLOCK into FF A -->
      <line x1="588" y1="124" x2="626" y2="124" stroke="#0284c7" stroke-width="2"/>
      <text x="628" y="120" font-size="11" font-weight="800" fill="#0284c7">CLK</text>
      <text x="615" y="136" font-size="10" fill="currentColor">160 kHz</text>
      <!-- Ripple clock wires: Qa->CLK_B, Qb->CLK_C, Qc->CLK_D -->
      <polyline points="490,98 458,98 458,124 438,124" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <polyline points="340,98 308,98 308,124 288,124" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <polyline points="190,98 158,98 158,124 138,124" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <!-- 4-input NAND decoding exact state 1010 (Qd=1, Qc'=1, Qb=1, Qa'=1) -->
      <rect x="195" y="14" width="215" height="36" rx="8" fill="rgba(225,29,72,0.09)" stroke="#e11d48" stroke-width="1.6"/>
      <text x="302" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#e11d48">Exact-1010 Decoder (NAND)</text>
      <text x="302" y="44" text-anchor="middle" font-size="10.5" font-family="monospace" fill="currentColor">CLR' = (Qd · Qc' · Qb · Qa')'</text>
      <circle cx="190" cy="32" r="4" fill="none" stroke="#e11d48" stroke-width="1.6"/>
      <!-- Taps into decoder -->
      <polyline points="40,98 28,98 28,22 195,22" fill="none" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3,2"/>
      <polyline points="190,144 176,144 176,62 245,62 245,50" fill="none" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3,2"/>
      <polyline points="340,98 326,98 326,50" fill="none" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3,2"/>
      <polyline points="490,144 476,144 476,62 380,62 380,50" fill="none" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3,2"/>
      <!-- Decoder output to active-low CLR' bus -->
      <polyline points="186,32 14,32 14,184 535,184" fill="none" stroke="#e11d48" stroke-width="1.7"/>
      <!-- Vcc rail -->
      <line x1="58" y1="196" x2="600" y2="196" stroke="#059669" stroke-width="1.8"/>
      <text x="16" y="200" font-size="11" font-weight="800" fill="#059669">Vcc (1)</text>
    `, '4-bit MOD-10 Asynchronous Up-Counter'),

    // 2. Exam 2024 Q6-Q7: Cascaded 4-to-1 MUXes
    exam2024_q6_mux: () => wrap(490, 195, `
      <!-- Left 4-to-1 MUX -->
      <rect x="82" y="22" width="110" height="122" rx="8" fill="rgba(14,165,233,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <text x="137" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">4-to-1</text>
      <text x="137" y="95" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">MUX</text>
      ${['0', '1', '1', '0'].map((v, i) => `
        <line x1="48" y1="${42 + i * 27}" x2="82" y2="${42 + i * 27}" stroke="currentColor" stroke-width="1.6"/>
        <text x="40" y="${46 + i * 27}" text-anchor="end" font-size="12" font-family="monospace" font-weight="800" fill="#0284c7">${v}</text>
        <text x="90" y="${46 + i * 27}" font-size="10.5" font-family="monospace" fill="currentColor">I${i}</text>
      `).join('')}
      <text x="184" y="87" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">Y</text>
      <line x1="116" y1="144" x2="116" y2="170" stroke="currentColor" stroke-width="1.6"/>
      <line x1="158" y1="144" x2="158" y2="170" stroke="currentColor" stroke-width="1.6"/>
      <text x="116" y="137" text-anchor="middle" font-size="10" fill="currentColor">S1</text>
      <text x="158" y="137" text-anchor="middle" font-size="10" fill="currentColor">S0</text>
      <text x="116" y="185" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0284c7">A</text>
      <text x="158" y="185" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0284c7">B</text>
      <!-- Z wire from Left Y to Right S1 -->
      <polyline points="192,83 230,83 230,164 338,164 338,144" fill="none" stroke="#0284c7" stroke-width="2"/>
      <text x="212" y="76" font-size="12.5" font-weight="800" fill="#0284c7">Z</text>
      <!-- Right 4-to-1 MUX -->
      <rect x="304" y="22" width="110" height="122" rx="8" fill="rgba(14,165,233,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <text x="359" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">4-to-1</text>
      <text x="359" y="95" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">MUX</text>
      ${['0', '1', '1', '0'].map((v, i) => `
        <line x1="270" y1="${42 + i * 27}" x2="304" y2="${42 + i * 27}" stroke="currentColor" stroke-width="1.6"/>
        <text x="262" y="${46 + i * 27}" text-anchor="end" font-size="12" font-family="monospace" font-weight="800" fill="#0284c7">${v}</text>
        <text x="312" y="${46 + i * 27}" font-size="10.5" font-family="monospace" fill="currentColor">I${i}</text>
      `).join('')}
      <text x="406" y="87" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">Y</text>
      <line x1="414" y1="83" x2="454" y2="83" stroke="#059669" stroke-width="2"/>
      <text x="462" y="88" font-size="13.5" font-weight="800" fill="#059669">X</text>
      <line x1="380" y1="144" x2="380" y2="170" stroke="currentColor" stroke-width="1.6"/>
      <text x="338" y="137" text-anchor="middle" font-size="10" fill="currentColor">S1</text>
      <text x="380" y="137" text-anchor="middle" font-size="10" fill="currentColor">S0</text>
      <text x="380" y="185" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0284c7">C</text>
    `, 'Cascaded 4-to-1 Multiplexers'),

    // 3. Exam 2024 Q8-Q9: D-FF converted to JK-FF (X=K, Y=J)
    exam2024_q8_dff_jk: () => wrap(480, 195, `
      <!-- Top AND gate: Q and X' -->
      <path d="M 130,36 L 160,36 A 20,20 0 0,1 160,76 L 130,76 Z" fill="rgba(14,165,233,0.1)" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="125" cy="64" r="4.2" fill="none" stroke="#ef4444" stroke-width="1.7"/>
      <line x1="48" y1="64" x2="120" y2="64" stroke="currentColor" stroke-width="1.7"/>
      <text x="36" y="68" font-size="13" font-weight="800" fill="#0284c7">X</text>
      <!-- Bottom AND gate: Y and Q' -->
      <path d="M 130,108 L 160,108 A 20,20 0 0,1 160,148 L 130,148 Z" fill="rgba(14,165,233,0.1)" stroke="currentColor" stroke-width="1.8"/>
      <line x1="48" y1="120" x2="130" y2="120" stroke="currentColor" stroke-width="1.7"/>
      <text x="36" y="124" font-size="13" font-weight="800" fill="#0284c7">Y</text>
      <!-- OR gate -->
      <path d="M 218,72 Q 230,92 218,112 L 245,112 Q 266,112 276,92 Q 266,72 245,72 Z" fill="rgba(14,165,233,0.1)" stroke="currentColor" stroke-width="1.8"/>
      <polyline points="180,56 198,56 198,82 223,82" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <polyline points="180,128 198,128 198,102 223,102" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <!-- D-FF -->
      <rect x="308" y="62" width="84" height="96" rx="8" fill="rgba(16,185,129,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <line x1="276" y1="92" x2="308" y2="92" stroke="currentColor" stroke-width="1.8"/>
      <text x="318" y="96" font-size="12" font-weight="800" fill="currentColor">D</text>
      <text x="382" y="96" text-anchor="end" font-size="12" font-weight="800" fill="currentColor">Q</text>
      <text x="382" y="142" text-anchor="end" font-size="12" font-weight="800" fill="currentColor">Q'</text>
      <polygon points="308,132 320,138 308,144" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="272" y1="138" x2="308" y2="138" stroke="currentColor" stroke-width="1.6"/>
      <text x="266" y="142" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">CLK</text>
      <!-- Outputs Z, Z' -->
      <line x1="392" y1="92" x2="442" y2="92" stroke="#059669" stroke-width="2"/>
      <text x="450" y="96" font-size="13.5" font-weight="800" fill="#059669">Z</text>
      <line x1="392" y1="138" x2="442" y2="138" stroke="currentColor" stroke-width="1.6"/>
      <text x="450" y="142" font-size="13" font-weight="700" fill="currentColor">Z'</text>
      <!-- Feedback Q to top AND -->
      <polyline points="416,92 416,20 96,20 96,48 130,48" fill="none" stroke="#0284c7" stroke-width="1.6"/>
      <circle cx="416" cy="92" r="3" fill="#0284c7"/>
      <!-- Feedback Q' to bottom AND -->
      <polyline points="416,138 416,178 96,178 96,136 130,136" fill="none" stroke="#0284c7" stroke-width="1.6"/>
      <circle cx="416" cy="138" r="3" fill="#0284c7"/>
    `, 'D Flip-Flop with Feedback Gates'),

    // 4. Exam 2024 Q15: 3-input NOR + NOT + AND gate
    exam2024_q15_gate: () => wrap(410, 140, `
      <!-- A wire -->
      <line x1="40" y1="36" x2="270" y2="36" stroke="currentColor" stroke-width="1.8"/>
      <text x="28" y="40" font-size="13" font-weight="800" fill="#0284c7">A</text>
      <!-- b1, b2->NOT, b3 -->
      <line x1="125" y1="74" x2="176" y2="74" stroke="currentColor" stroke-width="1.6"/>
      <text x="116" y="78" text-anchor="end" font-size="12.5" font-weight="800" fill="#0284c7">b1</text>
      <line x1="40" y1="90" x2="72" y2="90" stroke="currentColor" stroke-width="1.6"/>
      <text x="30" y="94" text-anchor="end" font-size="12.5" font-weight="800" fill="#0284c7">b2</text>
      <polygon points="72,76 72,104 98,90" fill="rgba(14,165,233,0.1)" stroke="currentColor" stroke-width="1.7"/>
      <circle cx="102.5" cy="90" r="4" fill="none" stroke="#ef4444" stroke-width="1.6"/>
      <line x1="107" y1="90" x2="179" y2="90" stroke="currentColor" stroke-width="1.6"/>
      <line x1="125" y1="106" x2="176" y2="106" stroke="currentColor" stroke-width="1.6"/>
      <text x="116" y="110" text-anchor="end" font-size="12.5" font-weight="800" fill="#0284c7">b3</text>
      <!-- 3-input NOR gate -->
      <path d="M 170,66 Q 186,90 170,114 L 204,114 Q 226,114 238,90 Q 226,66 204,66 Z" fill="rgba(245,158,11,0.12)" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="243" cy="90" r="4.2" fill="none" stroke="#ef4444" stroke-width="1.7"/>
      <text x="203" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">NOR</text>
      <polyline points="247,90 258,90 258,64 270,64" fill="none" stroke="currentColor" stroke-width="1.7"/>
      <!-- Final AND gate -->
      <path d="M 270,26 L 302,26 A 24,24 0 0,1 302,74 L 270,74 Z" fill="rgba(16,185,129,0.12)" stroke="currentColor" stroke-width="1.8"/>
      <text x="294" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">AND</text>
      <line x1="326" y1="50" x2="366" y2="50" stroke="#059669" stroke-width="2"/>
      <text x="376" y="55" font-size="14" font-weight="800" fill="#059669">Y</text>
    `, '3-input NOR and AND Logic Circuit'),

    // 5. Exam 2024 Q31: 2-to-4 Decoder + 4-to-1 MUX with Output Bubble
    exam2024_q31_dec_mux: () => wrap(450, 185, `
      <!-- 2-to-4 Decoder -->
      <rect x="74" y="24" width="98" height="114" rx="8" fill="rgba(14,165,233,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <text x="123" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">2-to-4</text>
      <text x="123" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Decoder</text>
      <line x1="38" y1="56" x2="74" y2="56" stroke="currentColor" stroke-width="1.7"/>
      <text x="30" y="60" text-anchor="end" font-size="12.5" font-weight="800" fill="#0284c7">D</text>
      <text x="82" y="60" font-size="10.5" font-family="monospace" fill="currentColor">I1</text>
      <line x1="38" y1="104" x2="74" y2="104" stroke="currentColor" stroke-width="1.7"/>
      <text x="30" y="108" text-anchor="end" font-size="12.5" font-weight="800" fill="#0284c7">B</text>
      <text x="82" y="108" font-size="10.5" font-family="monospace" fill="currentColor">I0</text>
      <!-- Outputs Y3..Y0 -> MUX I0..I3 -->
      ${[
        { y: 40, d: 'Y3', m: 'I0' },
        { y: 67, d: 'Y2', m: 'I1' },
        { y: 94, d: 'Y1', m: 'I2' },
        { y: 121, d: 'Y0', m: 'I3' }
      ].map((r) => `
        <text x="164" y="${r.y + 4}" text-anchor="end" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">${r.d}</text>
        <line x1="172" y1="${r.y}" x2="258" y2="${r.y}" stroke="currentColor" stroke-width="1.6"/>
        <text x="266" y="${r.y + 4}" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">${r.m}</text>
      `).join('')}
      <!-- 4-to-1 MUX -->
      <polygon points="258,20 356,42 356,120 258,142" fill="rgba(16,185,129,0.09)" stroke="currentColor" stroke-width="1.8"/>
      <text x="312" y="78" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">4-to-1</text>
      <text x="312" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">MUX</text>
      <!-- Output bubble! -->
      <circle cx="361" cy="81" r="4.5" fill="none" stroke="#ef4444" stroke-width="1.8"/>
      <line x1="366" y1="81" x2="404" y2="81" stroke="#059669" stroke-width="2"/>
      <text x="412" y="86" font-size="14" font-weight="800" fill="#059669">F</text>
      <!-- Select lines S1=A, S0=C -->
      <line x1="292" y1="134" x2="292" y2="162" stroke="currentColor" stroke-width="1.6"/>
      <line x1="326" y1="127" x2="326" y2="162" stroke="currentColor" stroke-width="1.6"/>
      <text x="292" y="126" text-anchor="middle" font-size="10" fill="currentColor">S1</text>
      <text x="326" y="120" text-anchor="middle" font-size="10" fill="currentColor">S0</text>
      <text x="292" y="177" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0284c7">A</text>
      <text x="326" y="177" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0284c7">C</text>
    `, '2-to-4 Decoder feeding 4-to-1 MUX with inverted output'),

    // 6. Exam 2024 Q33: 4x1 MUX realizing F(A,B,C,D)
    exam2024_q33_mux4: () => wrap(430, 195, `
      <!-- C and D buses -->
      <text x="24" y="42" font-size="13" font-weight="800" fill="#0284c7">C</text>
      <line x1="38" y1="38" x2="232" y2="38" stroke="currentColor" stroke-width="1.7"/>
      <text x="24" y="72" font-size="13" font-weight="800" fill="#0284c7">D</text>
      <line x1="38" y1="68" x2="232" y2="68" stroke="currentColor" stroke-width="1.7"/>
      <!-- Tap C to inverter -> I2 -->
      <circle cx="96" cy="38" r="2.8" fill="currentColor"/>
      <polyline points="96,38 96,98 140,98" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <polygon points="140,88 140,108 162,98" fill="rgba(14,165,233,0.1)" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="166" cy="98" r="3.6" fill="none" stroke="#ef4444" stroke-width="1.6"/>
      <line x1="170" y1="98" x2="232" y2="98" stroke="currentColor" stroke-width="1.6"/>
      <!-- Tap C & D to bubbled-input AND (= NOR) -> I3 -->
      <circle cx="96" cy="98" r="2.8" fill="currentColor"/>
      <polyline points="96,98 96,124 140,124" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="72" cy="68" r="2.8" fill="currentColor"/>
      <polyline points="72,68 72,140 140,140" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="144" cy="124" r="3.5" fill="none" stroke="#ef4444" stroke-width="1.5"/>
      <circle cx="144" cy="140" r="3.5" fill="none" stroke="#ef4444" stroke-width="1.5"/>
      <path d="M 148,116 L 172,116 A 16,16 0 0,1 172,148 L 148,148 Z" fill="rgba(245,158,11,0.12)" stroke="currentColor" stroke-width="1.6"/>
      <line x1="188" y1="132" x2="232" y2="132" stroke="currentColor" stroke-width="1.6"/>
      <!-- 4x1 MUX -->
      <rect x="232" y="20" width="100" height="132" rx="8" fill="rgba(14,165,233,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <text x="282" y="78" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">4 × 1</text>
      <text x="282" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">MUX</text>
      <text x="240" y="42" font-size="10.5" font-family="monospace" fill="currentColor">I0</text>
      <text x="240" y="72" font-size="10.5" font-family="monospace" fill="currentColor">I1</text>
      <text x="240" y="102" font-size="10.5" font-family="monospace" fill="currentColor">I2</text>
      <text x="240" y="136" font-size="10.5" font-family="monospace" fill="currentColor">I3</text>
      <text x="324" y="88" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">Y</text>
      <line x1="332" y1="84" x2="364" y2="84" stroke="#059669" stroke-width="2"/>
      <text x="368" y="88" font-size="12" font-weight="800" fill="#059669">F(A,B,C,D)</text>
      <line x1="264" y1="152" x2="264" y2="174" stroke="currentColor" stroke-width="1.6"/>
      <line x1="302" y1="152" x2="302" y2="174" stroke="currentColor" stroke-width="1.6"/>
      <text x="264" y="146" text-anchor="middle" font-size="10" fill="currentColor">S1</text>
      <text x="302" y="146" text-anchor="middle" font-size="10" fill="currentColor">S0</text>
      <text x="264" y="188" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0284c7">A</text>
      <text x="302" y="188" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0284c7">B</text>
    `, '4-to-1 Multiplexer Boolean Function Circuit'),

    // 7. Exam 2024 Q36-Q39: 74ALS163 + 74HC85 Comparator
    exam2024_q36_163_85: () => wrap(590, 235, `
      <!-- 74ALS163 -->
      <rect x="88" y="28" width="144" height="174" rx="10" fill="rgba(14,165,233,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <text x="160" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0284c7">74ALS163 (Sync Counter)</text>
      <polygon points="88,42 98,48 88,54" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <line x1="48" y1="48" x2="88" y2="48" stroke="currentColor" stroke-width="1.6"/>
      <text x="42" y="52" text-anchor="end" font-size="11" font-weight="700" fill="#0284c7">CLK</text>
      <text x="102" y="52" font-size="10" fill="currentColor">CLK</text>
      <line x1="48" y1="68" x2="88" y2="68" stroke="currentColor" stroke-width="1.5"/>
      <text x="42" y="72" text-anchor="end" font-size="11" font-weight="700" fill="#059669">1</text>
      <text x="96" y="72" font-size="10" fill="currentColor">ENT</text>
      <line x1="48" y1="86" x2="88" y2="86" stroke="currentColor" stroke-width="1.5"/>
      <text x="42" y="90" text-anchor="end" font-size="11" font-weight="700" fill="#059669">1</text>
      <text x="96" y="90" font-size="10" fill="currentColor">ENP</text>
      <line x1="48" y1="104" x2="80" y2="104" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="84" cy="104" r="3.6" fill="none" stroke="#ef4444" stroke-width="1.5"/>
      <text x="42" y="108" text-anchor="end" font-size="11" font-weight="700" fill="#059669">1</text>
      <text x="96" y="108" font-size="10" fill="currentColor">CLR'</text>
      <circle cx="84" cy="122" r="3.6" fill="none" stroke="#ef4444" stroke-width="1.5"/>
      <text x="96" y="126" font-size="10" font-weight="700" fill="#e11d48">LOAD'</text>
      <!-- Data inputs c3..c0 = 0011 -->
      ${[
        { y: 146, pin: 'D', val: 'c3=0' },
        { y: 162, pin: 'C', val: 'c2=0' },
        { y: 178, pin: 'B', val: 'c1=1' },
        { y: 194, pin: 'A', val: 'c0=1' }
      ].map((r) => `
        <line x1="52" y1="${r.y}" x2="88" y2="${r.y}" stroke="currentColor" stroke-width="1.5"/>
        <text x="47" y="${r.y + 4}" text-anchor="end" font-size="10.5" font-family="monospace" font-weight="700" fill="#0284c7">${r.val}</text>
        <text x="96" y="${r.y + 4}" font-size="10" font-family="monospace" fill="currentColor">${r.pin}</text>
      `).join('')}
      <!-- Outputs QD..QA -> A3..A0 of 74HC85 -->
      ${[
        { y: 146, q: 'QD', a: 'A3' },
        { y: 162, q: 'QC', a: 'A2' },
        { y: 178, q: 'QB', a: 'A1' },
        { y: 194, q: 'QA', a: 'A0' }
      ].map((r) => `
        <text x="225" y="${r.y + 4}" text-anchor="end" font-size="10" font-family="monospace" font-weight="700" fill="currentColor">${r.q}</text>
        <line x1="232" y1="${r.y}" x2="386" y2="${r.y}" stroke="currentColor" stroke-width="1.6"/>
        <text x="394" y="${r.y + 4}" font-size="10" font-family="monospace" font-weight="700" fill="currentColor">${r.a}</text>
      `).join('')}
      <!-- 2-input NAND decoding QD & QC (1100 = 12) -> LOAD' -->
      <circle cx="268" cy="146" r="3" fill="#e11d48"/>
      <circle cx="290" cy="162" r="3" fill="#e11d48"/>
      <line x1="268" y1="146" x2="268" y2="108" stroke="#e11d48" stroke-width="1.5"/>
      <line x1="290" y1="162" x2="290" y2="108" stroke="#e11d48" stroke-width="1.5"/>
      <path d="M 258,108 L 258,86 A 21,21 0 0,1 300,86 L 300,108 Z" fill="rgba(225,29,72,0.1)" stroke="#e11d48" stroke-width="1.7"/>
      <circle cx="279" cy="61" r="4" fill="none" stroke="#e11d48" stroke-width="1.6"/>
      <text x="279" y="96" text-anchor="middle" font-size="9" font-weight="800" fill="#e11d48">NAND</text>
      <polyline points="279,57 279,48 250,48 250,122 80,122" fill="none" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="4,2"/>
      <!-- 74HC85 -->
      <rect x="386" y="48" width="128" height="156" rx="10" fill="rgba(16,185,129,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <text x="450" y="39" text-anchor="middle" font-size="12.5" font-weight="800" fill="#059669">74HC85 (Comparator)</text>
      <!-- Cascade inputs on top -->
      <line x1="414" y1="26" x2="414" y2="48" stroke="currentColor" stroke-width="1.4"/>
      <line x1="450" y1="26" x2="450" y2="48" stroke="currentColor" stroke-width="1.4"/>
      <line x1="486" y1="26" x2="486" y2="48" stroke="currentColor" stroke-width="1.4"/>
      <text x="414" y="22" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0284c7">0</text>
      <text x="450" y="22" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0284c7">0</text>
      <text x="486" y="22" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">1</text>
      <text x="414" y="61" text-anchor="middle" font-size="8.5" fill="currentColor">I&gt;</text>
      <text x="450" y="61" text-anchor="middle" font-size="8.5" fill="currentColor">I&lt;</text>
      <text x="486" y="61" text-anchor="middle" font-size="8.5" fill="currentColor">I=</text>
      <!-- B inputs d3..d0 = 0110 -->
      ${[
        { y: 78, b: 'B3', v: 'd3=0' },
        { y: 94, b: 'B2', v: 'd2=1' },
        { y: 110, b: 'B1', v: 'd1=1' },
        { y: 126, b: 'B0', v: 'd0=0' }
      ].map((r) => `
        <line x1="354" y1="${r.y}" x2="386" y2="${r.y}" stroke="currentColor" stroke-width="1.5"/>
        <text x="349" y="${r.y + 4}" text-anchor="end" font-size="10.5" font-family="monospace" font-weight="700" fill="#0284c7">${r.v}</text>
        <text x="394" y="${r.y + 4}" font-size="10" font-family="monospace" fill="currentColor">${r.b}</text>
      `).join('')}
      <!-- Outputs X (A>B), Y (A<B), Z (A=B) -->
      ${[
        { y: 92, lbl: 'O(A>B)', out: 'X' },
        { y: 128, lbl: 'O(A<B)', out: 'Y' },
        { y: 164, lbl: 'O(A=B)', out: 'Z' }
      ].map((r) => `
        <text x="506" y="${r.y + 4}" text-anchor="end" font-size="9.5" font-family="monospace" fill="currentColor">${r.lbl}</text>
        <line x1="514" y1="${r.y}" x2="548" y2="${r.y}" stroke="#059669" stroke-width="1.8"/>
        <text x="556" y="${r.y + 5}" font-size="13" font-weight="800" fill="#059669">${r.out}</text>
      `).join('')}
      <text x="295" y="224" text-anchor="middle" font-size="10.5" font-weight="600" fill="currentColor" opacity="0.82">c = 0011 (3), d = 0110 (6), f_CLK = 50 MHz, LOAD' = (QD · QC)'</text>
    `, '74ALS163 Synchronous Counter driving 74HC85 Magnitude Comparator'),

    // 8. Exam 2024 Q40-Q42: IC 74151
    exam2024_q40_74151: () => render74151(['0', '1', 'd', 'd', '0', 'd', 'd', '0'], ['a', 'b', 'c'], 'IC 74151 (Exam 2024 Q40–Q42)'),

    // 9. Exam 2024 Q43-Q45: 3-to-8 Decoder with x' on S2
    exam2024_q43_dec38: () => wrap(440, 212, `
      <rect x="86" y="18" width="102" height="174" rx="8" fill="rgba(14,165,233,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <text x="137" y="72" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">3-to-8</text>
      <text x="137" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Decoder</text>
      <!-- Inputs x', y, z -->
      <line x1="48" y1="68" x2="86" y2="68" stroke="#e11d48" stroke-width="1.8"/>
      <text x="40" y="72" text-anchor="end" font-size="13" font-weight="800" fill="#e11d48">x'</text>
      <text x="94" y="72" font-size="10.5" font-family="monospace" fill="currentColor">S2</text>
      <line x1="48" y1="106" x2="86" y2="106" stroke="currentColor" stroke-width="1.6"/>
      <text x="40" y="110" text-anchor="end" font-size="13" font-weight="800" fill="#0284c7">y</text>
      <text x="94" y="110" font-size="10.5" font-family="monospace" fill="currentColor">S1</text>
      <line x1="48" y1="144" x2="86" y2="144" stroke="currentColor" stroke-width="1.6"/>
      <text x="40" y="148" text-anchor="end" font-size="13" font-weight="800" fill="#0284c7">z</text>
      <text x="94" y="148" font-size="10.5" font-family="monospace" fill="currentColor">S0</text>
      <!-- Outputs 0..7 -->
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `
        <text x="180" y="${34 + i * 21}" text-anchor="end" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">${i}</text>
      `).join('')}
      <!-- Wires to S OR gate (1,2,4,7) -->
      <polyline points="188,51 312,51" fill="none" stroke="#0284c7" stroke-width="1.5"/>
      <polyline points="188,72 224,72 224,59 314,59" fill="none" stroke="#0284c7" stroke-width="1.5"/>
      <polyline points="188,114 238,114 238,67 314,67" fill="none" stroke="#0284c7" stroke-width="1.5"/>
      <polyline points="188,177 252,177 252,75 312,75" fill="none" stroke="#0284c7" stroke-width="1.5"/>
      <!-- OR gate S -->
      <path d="M 308,44 Q 322,63 308,82 L 338,82 Q 358,82 368,63 Q 358,44 338,44 Z" fill="rgba(14,165,233,0.12)" stroke="currentColor" stroke-width="1.8"/>
      <text x="336" y="67" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">OR</text>
      <line x1="368" y1="63" x2="398" y2="63" stroke="#0284c7" stroke-width="2"/>
      <text x="406" y="68" font-size="14" font-weight="800" fill="#0284c7">S</text>
      <!-- Wires to C OR gate (3,5,6,7) -->
      <polyline points="188,93 268,93 268,128 312,128" fill="none" stroke="#059669" stroke-width="1.5"/>
      <polyline points="188,135 314,135" fill="none" stroke="#059669" stroke-width="1.5"/>
      <polyline points="188,156 280,156 280,143 314,143" fill="none" stroke="#059669" stroke-width="1.5"/>
      <circle cx="252" cy="177" r="2.8" fill="#059669"/>
      <polyline points="252,177 292,177 292,151 312,151" fill="none" stroke="#059669" stroke-width="1.5"/>
      <!-- OR gate C -->
      <path d="M 308,120 Q 322,139 308,158 L 338,158 Q 358,158 368,139 Q 358,120 338,120 Z" fill="rgba(16,185,129,0.12)" stroke="currentColor" stroke-width="1.8"/>
      <text x="336" y="143" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">OR</text>
      <line x1="368" y1="139" x2="398" y2="139" stroke="#059669" stroke-width="2"/>
      <text x="406" y="144" font-size="14" font-weight="800" fill="#059669">C</text>
      <text x="220" y="204" text-anchor="middle" font-size="10.5" fill="#e11d48" font-weight="700">Chú ý: S2 nối với x' (nghịch đảo của x)!</text>
    `, '3-to-8 Decoder with inverted S2 input'),

    // 10. Exam 2024 Q47-Q49: 2-bit Ripple Counter + XNOR Glitch Circuit
    exam2024_q47_glitch: () => wrap(520, 175, `
      <!-- FF A (left) -->
      <rect x="64" y="44" width="76" height="90" rx="8" fill="rgba(14,165,233,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <text x="74" y="66" font-size="11.5" font-weight="800" fill="currentColor">D</text>
      <text x="132" y="66" text-anchor="end" font-size="11.5" font-weight="800" fill="#0284c7">QA</text>
      <text x="132" y="122" text-anchor="end" font-size="11" fill="currentColor">QA'</text>
      <circle cx="144" cy="118" r="3.5" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="60" cy="90" r="3.8" fill="none" stroke="#ef4444" stroke-width="1.6"/>
      <polygon points="64,84 74,90 64,96" fill="none" stroke="currentColor" stroke-width="1.3"/>
      <line x1="22" y1="90" x2="56" y2="90" stroke="#0284c7" stroke-width="1.8"/>
      <text x="18" y="82" font-size="10.5" font-weight="800" fill="#0284c7">CLK</text>
      <!-- QA' feedback to DA -->
      <polyline points="148,118 156,118 156,154 46,154 46,62 64,62" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <!-- QA drives FF B NGT CLK -->
      <line x1="140" y1="62" x2="180" y2="62" stroke="currentColor" stroke-width="1.6"/>
      <polyline points="168,62 168,90 198,90" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="168" cy="62" r="2.8" fill="currentColor"/>
      <!-- FF B (right) -->
      <rect x="206" y="44" width="76" height="90" rx="8" fill="rgba(14,165,233,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <text x="216" y="66" font-size="11.5" font-weight="800" fill="currentColor">D</text>
      <text x="274" y="66" text-anchor="end" font-size="11.5" font-weight="800" fill="#0284c7">QB</text>
      <text x="274" y="122" text-anchor="end" font-size="11" fill="currentColor">QB'</text>
      <circle cx="286" cy="118" r="3.5" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="202" cy="90" r="3.8" fill="none" stroke="#ef4444" stroke-width="1.6"/>
      <polygon points="206,84 216,90 206,96" fill="none" stroke="currentColor" stroke-width="1.3"/>
      <polyline points="290,118 298,118 298,154 188,154 188,62 206,62" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <!-- G1 = NAND(QA, QB) -->
      <polyline points="168,62 168,26 330,26 330,38 344,38" fill="none" stroke="#0284c7" stroke-width="1.5"/>
      <polyline points="282,62 320,62 320,54 344,54" fill="none" stroke="#0284c7" stroke-width="1.5"/>
      <path d="M 344,30 L 368,30 A 16,16 0 0,1 368,62 L 344,62 Z" fill="rgba(245,158,11,0.12)" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="388" cy="46" r="3.8" fill="none" stroke="#ef4444" stroke-width="1.5"/>
      <text x="364" y="50" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">G1</text>
      <!-- G2 = NAND(QA', QB') -->
      <polyline points="156,154 156,164 328,164 328,132 344,132" fill="none" stroke="#0284c7" stroke-width="1.5"/>
      <polyline points="298,118 344,118" fill="none" stroke="#0284c7" stroke-width="1.5"/>
      <path d="M 344,108 L 368,108 A 16,16 0 0,1 368,140 L 344,140 Z" fill="rgba(245,158,11,0.12)" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="388" cy="124" r="3.8" fill="none" stroke="#ef4444" stroke-width="1.5"/>
      <text x="364" y="128" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">G2</text>
      <!-- G3 = bubbled-input OR (= NAND of G1,G2) -> X = XNOR(QA, QB) -->
      <polyline points="392,46 410,46 410,76 426,76" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <polyline points="392,124 410,124 410,94 426,94" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="430" cy="76" r="3.5" fill="none" stroke="#ef4444" stroke-width="1.5"/>
      <circle cx="430" cy="94" r="3.5" fill="none" stroke="#ef4444" stroke-width="1.5"/>
      <path d="M 432,68 Q 444,85 432,102 L 456,102 Q 474,102 482,85 Q 474,68 456,68 Z" fill="rgba(16,185,129,0.14)" stroke="currentColor" stroke-width="1.7"/>
      <text x="457" y="89" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">G3</text>
      <line x1="482" y1="85" x2="500" y2="85" stroke="#059669" stroke-width="2"/>
      <text x="505" y="90" font-size="13.5" font-weight="800" fill="#059669">X</text>
    `, '2-bit Ripple Counter with XNOR Output Glitch Circuit'),

    // 11. Exam 2024 Q50-Q52: 3-bit State Diagram (MOD-5 + 3 self-recovering states)
    exam2024_q50_fsm: () => wrap(490, 175, `
      <!-- Nodes -->
      ${[
        { id: '000', x: 225, y: 34, main: true },
        { id: '001', x: 300, y: 84, main: true },
        { id: '010', x: 276, y: 144, main: true },
        { id: '011', x: 174, y: 144, main: true },
        { id: '100', x: 150, y: 84, main: true },
        { id: '111', x: 58, y: 84, main: false },
        { id: '101', x: 400, y: 84, main: false },
        { id: '110', x: 400, y: 144, main: false }
      ].map((n) => `
        <ellipse cx="${n.x}" cy="${n.y}" rx="28" ry="18" fill="${n.main ? 'rgba(14,165,233,0.12)' : 'rgba(245,158,11,0.14)'}" stroke="${n.main ? '#0284c7' : '#d97706'}" stroke-width="1.8"/>
        <text x="${n.x}" y="${n.y + 4.5}" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800" fill="currentColor">${n.id}</text>
      `).join('')}
      <!-- Main cycle arrows -->
      <line x1="248" y1="46" x2="278" y2="68" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="292" y1="102" x2="283" y2="125" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="248" y1="144" x2="205" y2="144" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="166" y1="126" x2="157" y2="104" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="172" y1="68" x2="201" y2="47" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr)"/>
      <!-- Unused state recovery arrows -->
      <line x1="86" y1="84" x2="120" y2="84" stroke="#d97706" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="376" y1="95" x2="305" y2="132" stroke="#d97706" stroke-width="1.6" marker-end="url(#arr)"/>
      <line x1="372" y1="144" x2="307" y2="144" stroke="#d97706" stroke-width="1.6" marker-end="url(#arr)"/>
      <text x="64" y="28" font-size="10.5" font-weight="700" fill="currentColor" opacity="0.8">MSB = A, LSB = C</text>
      <text x="64" y="43" font-size="10" fill="#d97706" font-weight="700">Cam = Unused states</text>
    `, '3-bit Synchronous Counter State Transition Diagram'),

    // 12. Ripple-Carry Adder Critical Path Timing Diagram (Final Review Slide 3 & Exam Q22)
    rca_timing_diagram: () => wrap(560, 175, `
      ${[0, 1, 2, 3].map((i) => {
        const x = 445 - i * 116;
        return `
          <rect x="${x}" y="44" width="76" height="62" rx="8" fill="rgba(14,165,233,0.1)" stroke="currentColor" stroke-width="1.7"/>
          <text x="${x + 38}" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">FA ${i}</text>
          <text x="${x + 38}" y="88" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">${i === 0 ? 'LSB' : i === 3 ? 'MSB' : 'bit ' + i}</text>
          <line x1="${x + 38}" y1="106" x2="${x + 38}" y2="134" stroke="${i === 3 ? '#e11d48' : 'currentColor'}" stroke-width="1.7" marker-end="url(#arr)"/>
          <text x="${x + 38}" y="150" text-anchor="middle" font-size="11.5" font-weight="800" fill="${i === 3 ? '#e11d48' : 'currentColor'}">S${i}</text>
          <line x1="${x + 24}" y1="20" x2="${x + 24}" y2="44" stroke="currentColor" stroke-width="1.4"/>
          <line x1="${x + 52}" y1="20" x2="${x + 52}" y2="44" stroke="currentColor" stroke-width="1.4"/>
          <text x="${x + 24}" y="15" text-anchor="middle" font-size="10" fill="currentColor">A${i}</text>
          <text x="${x + 52}" y="15" text-anchor="middle" font-size="10" fill="currentColor">B${i}</text>
        `;
      }).join('')}
      <!-- Carry chain -->
      <line x1="546" y1="75" x2="523" y2="75" stroke="#0284c7" stroke-width="2" marker-end="url(#arr-acc)"/>
      <text x="548" y="68" text-anchor="end" font-size="10" font-weight="700" fill="#0284c7">Cin</text>
      <line x1="445" y1="75" x2="407" y2="75" stroke="#e11d48" stroke-width="2" marker-end="url(#arr)"/>
      <text x="426" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e11d48">tc</text>
      <line x1="329" y1="75" x2="291" y2="75" stroke="#e11d48" stroke-width="2" marker-end="url(#arr)"/>
      <text x="310" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e11d48">2tc</text>
      <line x1="213" y1="75" x2="175" y2="75" stroke="#e11d48" stroke-width="2" marker-end="url(#arr)"/>
      <text x="194" y="66" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e11d48">3tc</text>
      <line x1="97" y1="75" x2="52" y2="75" stroke="#e11d48" stroke-width="2" marker-end="url(#arr)"/>
      <text x="44" y="79" text-anchor="end" font-size="11" font-weight="800" fill="#e11d48">Cout</text>
      <text x="44" y="94" text-anchor="end" font-size="9.5" font-weight="700" fill="#e11d48">(4tc)</text>
      <text x="280" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">Worst-case = max( (n-1)·t_carry + t_sum ,  n·t_carry )</text>
    `, '4-bit Ripple-Carry Adder Critical Path'),

    // 13. 74LS138 + 4:1 MUX + Inverter (Final Review Slide 7)
    review_slide7_138_mux: () => wrap(520, 190, `
      <rect x="64" y="18" width="122" height="148" rx="8" fill="rgba(14,165,233,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <text x="125" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">74LS138</text>
      <text x="125" y="56" text-anchor="middle" font-size="9.5" fill="currentColor">3-to-8 Active-Low</text>
      <text x="72" y="84" font-size="10" font-family="monospace" fill="currentColor">A2 A1 A0</text>
      <line x1="28" y1="80" x2="64" y2="80" stroke="currentColor" stroke-width="1.8"/>
      <text x="125" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">G1=1, G2A'=0, G2B'=0</text>
      ${[
        { y: 48, lbl: "Y2'", m: 'I0' },
        { y: 76, lbl: "Y3'", m: 'I1' },
        { y: 104, lbl: "Y4'", m: 'I2' },
        { y: 132, lbl: "Y5'", m: 'I3' }
      ].map((r) => `
        <text x="178" y="${r.y + 4}" text-anchor="end" font-size="10" font-family="monospace" font-weight="700" fill="currentColor">${r.lbl}</text>
        <circle cx="190" cy="${r.y}" r="3.5" fill="none" stroke="#ef4444" stroke-width="1.5"/>
        <line x1="194" y1="${r.y}" x2="274" y2="${r.y}" stroke="currentColor" stroke-width="1.5"/>
        <text x="282" y="${r.y + 4}" font-size="10" font-family="monospace" font-weight="700" fill="currentColor">${r.m}</text>
      `).join('')}
      <rect x="274" y="28" width="96" height="122" rx="8" fill="rgba(16,185,129,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <text x="322" y="86" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">4-to-1</text>
      <text x="322" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">MUX</text>
      <line x1="302" y1="150" x2="302" y2="170" stroke="currentColor" stroke-width="1.6"/>
      <line x1="342" y1="150" x2="342" y2="170" stroke="currentColor" stroke-width="1.6"/>
      <text x="302" y="184" text-anchor="middle" font-size="11" font-weight="800" fill="#0284c7">S1=A4</text>
      <text x="342" y="184" text-anchor="middle" font-size="11" font-weight="800" fill="#0284c7">S0=A3</text>
      <line x1="370" y1="90" x2="410" y2="90" stroke="currentColor" stroke-width="1.7"/>
      <polygon points="410,76 410,104 438,90" fill="rgba(245,158,11,0.12)" stroke="currentColor" stroke-width="1.7"/>
      <circle cx="443" cy="90" r="4" fill="none" stroke="#ef4444" stroke-width="1.7"/>
      <line x1="447" y1="90" x2="480" y2="90" stroke="#059669" stroke-width="2"/>
      <text x="488" y="95" font-size="14" font-weight="800" fill="#059669">F</text>
    `, '74LS138 Active-Low Decoder with 4-to-1 MUX and Inverter'),

    // 14. 8-bit Cascaded 74HC85 Magnitude Comparator (MSI Slides p.32 & Final Review Slide 8)
    comparator_74hc85_8bit: () => wrap(540, 175, `
      <!-- Low-order 74HC85 -->
      <rect x="66" y="40" width="150" height="92" rx="9" fill="rgba(14,165,233,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <text x="141" y="76" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0284c7">74HC85 (Low)</text>
      <text x="141" y="92" text-anchor="middle" font-size="10" fill="currentColor">A3..A0 vs B3..B0</text>
      <text x="141" y="28" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Low-order nibble</text>
      <!-- Tie cascade inputs: I>=0, I<=0, I==1 -->
      <line x1="36" y1="62" x2="66" y2="62" stroke="currentColor" stroke-width="1.5"/>
      <text x="30" y="66" text-anchor="end" font-size="10.5" font-weight="800" fill="#e11d48">0</text>
      <text x="72" y="66" font-size="9" fill="currentColor">I&gt;</text>
      <line x1="36" y1="86" x2="66" y2="86" stroke="currentColor" stroke-width="1.5"/>
      <text x="30" y="90" text-anchor="end" font-size="10.5" font-weight="800" fill="#e11d48">0</text>
      <text x="72" y="90" font-size="9" fill="currentColor">I&lt;</text>
      <line x1="36" y1="110" x2="66" y2="110" stroke="#059669" stroke-width="1.7"/>
      <text x="30" y="114" text-anchor="end" font-size="10.5" font-weight="800" fill="#059669">1</text>
      <text x="72" y="114" font-size="9" font-weight="700" fill="#059669">I=</text>
      <!-- Cascade wires low -> high -->
      <line x1="216" y1="62" x2="296" y2="62" stroke="#0284c7" stroke-width="1.7" marker-end="url(#arr-acc)"/>
      <line x1="216" y1="86" x2="296" y2="86" stroke="#0284c7" stroke-width="1.7" marker-end="url(#arr-acc)"/>
      <line x1="216" y1="110" x2="296" y2="110" stroke="#0284c7" stroke-width="1.7" marker-end="url(#arr-acc)"/>
      <text x="256" y="55" text-anchor="middle" font-size="9" fill="#0284c7">O&gt; → I&gt;</text>
      <text x="256" y="79" text-anchor="middle" font-size="9" fill="#0284c7">O&lt; → I&lt;</text>
      <text x="256" y="103" text-anchor="middle" font-size="9" fill="#0284c7">O= → I=</text>
      <!-- High-order 74HC85 -->
      <rect x="300" y="40" width="150" height="92" rx="9" fill="rgba(16,185,129,0.09)" stroke="currentColor" stroke-width="1.8"/>
      <text x="375" y="76" text-anchor="middle" font-size="12.5" font-weight="800" fill="#059669">74HC85 (High)</text>
      <text x="375" y="92" text-anchor="middle" font-size="10" fill="currentColor">A7..A4 vs B7..B4</text>
      <text x="375" y="28" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">High-order nibble</text>
      <!-- Final outputs -->
      <line x1="450" y1="62" x2="492" y2="62" stroke="#059669" stroke-width="1.8"/>
      <text x="498" y="66" font-size="11.5" font-weight="800" fill="#059669">A&gt;B</text>
      <line x1="450" y1="86" x2="492" y2="86" stroke="#059669" stroke-width="1.8"/>
      <text x="498" y="90" font-size="11.5" font-weight="800" fill="#059669">A&lt;B</text>
      <line x1="450" y1="110" x2="492" y2="110" stroke="#059669" stroke-width="1.8"/>
      <text x="498" y="114" font-size="11.5" font-weight="800" fill="#059669">A=B</text>
      <text x="270" y="158" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" opacity="0.82">Cascade flows Low-order → High-order! Lowest stage tied: I(A&gt;B)=0, I(A&lt;B)=0, I(A=B)=1</text>
    `, '8-bit Cascaded 74HC85 Magnitude Comparator'),

    // 15. 5-bit Comparator Trick (Single 7485 + XNOR) — Exam Q23
    comparator_5bit_xnor: () => wrap(450, 165, `
      <rect x="206" y="26" width="146" height="106" rx="9" fill="rgba(14,165,233,0.09)" stroke="currentColor" stroke-width="1.8"/>
      <text x="279" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#0284c7">7485 / 74HC85</text>
      <text x="279" y="84" text-anchor="middle" font-size="10.5" fill="currentColor">A4..A1 vs B4..B1</text>
      <!-- A0 -> I(A>B), B0 -> I(A<B), XNOR(A0,B0) -> I(A=B) -->
      <line x1="46" y1="48" x2="206" y2="48" stroke="#0284c7" stroke-width="1.7"/>
      <text x="38" y="52" text-anchor="end" font-size="12" font-weight="800" fill="#0284c7">A0</text>
      <text x="212" y="52" font-size="9.5" fill="currentColor">I(A&gt;B)</text>
      <line x1="46" y1="74" x2="206" y2="74" stroke="#0284c7" stroke-width="1.7"/>
      <text x="38" y="78" text-anchor="end" font-size="12" font-weight="800" fill="#0284c7">B0</text>
      <text x="212" y="78" font-size="9.5" fill="currentColor">I(A&lt;B)</text>
      <circle cx="80" cy="48" r="2.8" fill="#059669"/>
      <circle cx="64" cy="74" r="2.8" fill="#059669"/>
      <polyline points="80,48 80,104 118,104" fill="none" stroke="#059669" stroke-width="1.5"/>
      <polyline points="64,74 64,120 118,120" fill="none" stroke="#059669" stroke-width="1.5"/>
      <!-- XNOR gate -->
      <path d="M 114,98 Q 124,112 114,126" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <path d="M 120,98 Q 130,112 120,126 L 146,126 Q 162,126 170,112 Q 162,98 146,98 Z" fill="rgba(16,185,129,0.14)" stroke="currentColor" stroke-width="1.7"/>
      <circle cx="174.5" cy="112" r="4" fill="none" stroke="#ef4444" stroke-width="1.6"/>
      <line x1="179" y1="112" x2="206" y2="112" stroke="#059669" stroke-width="1.7"/>
      <text x="212" y="116" font-size="9.5" font-weight="700" fill="#059669">I(A=B)</text>
      <text x="144" y="115" text-anchor="middle" font-size="8.5" font-weight="800" fill="currentColor">XNOR</text>
      <!-- Outputs -->
      <line x1="352" y1="54" x2="394" y2="54" stroke="#059669" stroke-width="1.8"/>
      <text x="400" y="58" font-size="11.5" font-weight="800" fill="#059669">A&gt;B</text>
      <line x1="352" y1="80" x2="394" y2="80" stroke="#059669" stroke-width="1.8"/>
      <text x="400" y="84" font-size="11.5" font-weight="800" fill="#059669">A&lt;B</text>
      <line x1="352" y1="106" x2="394" y2="106" stroke="#059669" stroke-width="1.8"/>
      <text x="400" y="110" font-size="11.5" font-weight="800" fill="#059669">A=B</text>
      <text x="225" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0284c7">Khi I(A=B)=1 thì 7485 bỏ qua I(A&gt;B), I(A&lt;B) → Chỉ cần 1 cổng XNOR!</text>
    `, '5-bit Comparator using single 7485 and XNOR gate'),

    // 16. 7-Segment Display Digit 4 (Exam Q32)
    seg7_digit4: () => render7Seg([0, 1, 1, 0, 0, 1, 1], "Digit 4 → 7447 active-low: 1001100"),

    // 17. 74ALS163 vs 74ALS191 Sync vs Async Load Comparison (Counters Slide 33)
    counter_163_vs_191: () => wrap(520, 155, `
      <rect x="20" y="18" width="228" height="118" rx="10" fill="rgba(14,165,233,0.09)" stroke="#0284c7" stroke-width="1.7"/>
      <text x="134" y="40" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0284c7">74ALS163 (Sync LOAD')</text>
      <text x="134" y="60" text-anchor="middle" font-size="10.5" fill="currentColor">Load data = 0001 (1), NAND on 1100 (12)</text>
      <text x="134" y="82" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="800" fill="#059669">0001 → ... → 1100 → 0001</text>
      <text x="134" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Giữ trạng thái 12 trọn 1 chu kỳ CLK</text>
      <text x="134" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">⇒ MOD-12 (1 đến 12)</text>
      <rect x="272" y="18" width="228" height="118" rx="10" fill="rgba(245,158,11,0.1)" stroke="#d97706" stroke-width="1.7"/>
      <text x="386" y="40" text-anchor="middle" font-size="12.5" font-weight="800" fill="#d97706">74ALS191 (Async LOAD')</text>
      <text x="386" y="60" text-anchor="middle" font-size="10.5" fill="currentColor">Load data = 0001 (1), NAND on 1100 (12)</text>
      <text x="386" y="82" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="800" fill="#e11d48">0001 → ... → 1011 → [1100*] → 0001</text>
      <text x="386" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">1100 chỉ là trạng thái tức thời (glitch)</text>
      <text x="386" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">⇒ MOD-11 (1 đến 11)</text>
    `, '74ALS163 Synchronous Load vs 74ALS191 Asynchronous Load'),

    // 18. 74LS293 Ripple Counter internal block
    ic_74ls293_block: () => wrap(490, 150, `
      <rect x="30" y="24" width="110" height="82" rx="8" fill="rgba(14,165,233,0.1)" stroke="currentColor" stroke-width="1.7"/>
      <text x="85" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">MOD-2</text>
      <text x="85" y="75" text-anchor="middle" font-size="10.5" fill="currentColor">FF Q0 (LSB)</text>
      <line x1="6" y1="65" x2="22" y2="65" stroke="currentColor" stroke-width="1.7"/>
      <circle cx="26" cy="65" r="3.6" fill="none" stroke="#ef4444" stroke-width="1.5"/>
      <text x="16" y="55" font-size="10" font-weight="700" fill="#0284c7">CP0'</text>
      <rect x="196" y="24" width="248" height="82" rx="8" fill="rgba(16,185,129,0.09)" stroke="currentColor" stroke-width="1.7"/>
      <text x="320" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">MOD-8 Ripple Counter</text>
      <text x="320" y="75" text-anchor="middle" font-size="10.5" fill="currentColor">Q1 → Q2 → Q3 (MSB)</text>
      <circle cx="192" cy="65" r="3.6" fill="none" stroke="#ef4444" stroke-width="1.5"/>
      <line x1="140" y1="65" x2="188" y2="65" stroke="#0284c7" stroke-width="1.7" stroke-dasharray="4,2"/>
      <text x="164" y="55" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284c7">Q0→CP1'</text>
      <!-- MR1, MR2 NAND -->
      <text x="245" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#e11d48">Active-HIGH Reset: MR1 = 1 AND MR2 = 1 → Clear Q3Q2Q1Q0 = 0000</text>
    `, 'IC 74LS293 4-bit Asynchronous Counter Architecture'),

    // 19. 74ALS173 Data Bus Transfer [A] -> [C]
    bus_74als173: () => wrap(510, 175, `
      ${[
        { y: 18, name: 'Register A (74HC173)', oe: "OE_A' = 0 (ON)", ie: "IE_A' = 1", hl: '#0284c7' },
        { y: 68, name: 'Register B (74HC173)', oe: "OE_B' = 1 (Hi-Z)", ie: "IE_B' = 1", hl: '#64748b' },
        { y: 118, name: 'Register C (74HC173)', oe: "OE_C' = 1 (Hi-Z)", ie: "IE_C' = 0 (LOAD)", hl: '#059669' }
      ].map((r) => `
        <rect x="34" y="${r.y}" width="290" height="40" rx="8" fill="rgba(14,165,233,0.08)" stroke="${r.hl}" stroke-width="1.7"/>
        <text x="48" y="${r.y + 17}" font-size="11.5" font-weight="800" fill="${r.hl}">${r.name}</text>
        <text x="48" y="${r.y + 32}" font-size="10" font-family="monospace" fill="currentColor">${r.oe}  |  ${r.ie}</text>
        <line x1="324" y1="${r.y + 20}" x2="394" y2="${r.y + 20}" stroke="${r.hl}" stroke-width="2" marker-end="${r.name.includes('A') ? 'url(#arr-acc)' : ''}" marker-start="${r.name.includes('C') ? 'url(#arr)' : ''}"/>
      `).join('')}
      <rect x="396" y="14" width="76" height="148" rx="10" fill="rgba(245,158,11,0.14)" stroke="#d97706" stroke-width="1.8"/>
      <text x="434" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">4-bit</text>
      <text x="434" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">Data Bus</text>
      <text x="434" y="114" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">DB3..DB0</text>
    `, '74HC173 Tri-state Register Data Bus Transfer'),

    // 20. 4-bit Johnson Counter Diagram
    johnson_4bit: () => wrap(520, 145, `
      ${[3, 2, 1, 0].map((bit, idx) => {
        const x = 36 + idx * 120;
        return `
          <rect x="${x}" y="38" width="76" height="68" rx="8" fill="rgba(14,165,233,0.09)" stroke="currentColor" stroke-width="1.7"/>
          <text x="${x + 10}" y="58" font-size="11" font-weight="800" fill="currentColor">D</text>
          <text x="${x + 66}" y="58" text-anchor="end" font-size="11.5" font-weight="800" fill="#0284c7">Q${bit}</text>
          <text x="${x + 66}" y="94" text-anchor="end" font-size="10.5" fill="currentColor">Q${bit}'</text>
          <polygon points="${x},78 ${x + 10},84 ${x},90" fill="none" stroke="currentColor" stroke-width="1.4"/>
          ${idx < 3 ? `<line x1="${x + 76}" y1="54" x2="${x + 120}" y2="54" stroke="currentColor" stroke-width="1.7" marker-end="url(#arr)"/>` : ''}
        `;
      }).join('')}
      <!-- Inverted feedback Q0' -> D3 -->
      <polyline points="472,90 494,90 494,16 14,16 14,54 34,54" fill="none" stroke="#e11d48" stroke-width="2" marker-end="url(#arr)"/>
      <text x="260" y="12" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">Twisted feedback: Q0' → D3 (MOD = 2N = 8 states)</text>
      <text x="260" y="130" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="currentColor">0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000</text>
    `, '4-bit Johnson Twisted Ring Counter'),

    // 21. Active-LOW Rising Edge Detector (Lab 3 Ex 5)
    lab3_edge_detector: () => wrap(460, 145, `
      <line x1="22" y1="62" x2="66" y2="62" stroke="#0284c7" stroke-width="1.8"/>
      <text x="16" y="54" font-size="11" font-weight="800" fill="#0284c7">IN</text>
      <circle cx="52" cy="62" r="3" fill="#0284c7"/>
      <!-- Upper direct wire -->
      <polyline points="52,62 52,26 300,26 300,48 318,48" fill="none" stroke="#0284c7" stroke-width="1.7"/>
      <!-- 3 NOT gates (odd delay chain) -->
      ${[70, 146, 222].map((x) => `
        <polygon points="${x},48 ${x},76 ${x + 30},62" fill="rgba(14,165,233,0.1)" stroke="currentColor" stroke-width="1.6"/>
        <circle cx="${x + 34}" cy="62" r="3.8" fill="none" stroke="#ef4444" stroke-width="1.5"/>
        <line x1="${x + 38}" y1="62" x2="${x + 76}" y2="62" stroke="currentColor" stroke-width="1.6"/>
      `).join('')}
      <text x="292" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">IN' (delayed 3·t_pd)</text>
      <!-- Final NAND gate -->
      <path d="M 318,36 L 350,36 A 22,22 0 0,1 350,80 L 318,80 Z" fill="rgba(225,29,72,0.1)" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="376" cy="58" r="4.2" fill="none" stroke="#ef4444" stroke-width="1.7"/>
      <line x1="380" y1="58" x2="416" y2="58" stroke="#059669" stroke-width="2"/>
      <text x="422" y="62" font-size="12" font-weight="800" fill="#059669">OUT</text>
      <text x="230" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">When IN rises 0→1, IN=1 &amp; IN'(delayed)=1 briefly ⇒ NAND outputs LOW spike (0) of width 3·t_pd</text>
    `, 'Active-LOW Rising Edge Detector Circuit'),

    // 22. Ex2 Q18: 74151 with D=MSB
    ex2_q18_74151: () => render74151(['0', 'D', '0', 'D', '0', '0', '1', '0'], ['A', 'B', 'C'], 'Exercise 2 Q18 (Note: D = MSB)'),

    // 23. MOD-6 Async Counter with NAND(Q2,Q1) glitch
    mod6_ripple_glitch: () => wrap(520, 170, `
      ${[
        { x: 46, q: 'Q2 (MSB)' },
        { x: 196, q: 'Q1' },
        { x: 346, q: 'Q0 (LSB)' }
      ].map((f) => `
        <rect x="${f.x}" y="52" width="90" height="74" rx="8" fill="rgba(14,165,233,0.09)" stroke="currentColor" stroke-width="1.7"/>
        <text x="${f.x + 45}" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#0284c7">${f.q}</text>
        <text x="${f.x + 45}" y="94" text-anchor="middle" font-size="10" fill="currentColor">J = K = 1</text>
        <text x="${f.x + 45}" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e11d48">CLR'</text>
        <circle cx="${f.x + 45}" cy="130" r="3.6" fill="none" stroke="#ef4444" stroke-width="1.5"/>
        <circle cx="${f.x + 94}" cy="88" r="3.6" fill="none" stroke="#ef4444" stroke-width="1.5"/>
        <line x1="${f.x + 45}" y1="134" x2="${f.x + 45}" y2="146" stroke="#e11d48" stroke-width="1.6"/>
      `).join('')}
      <line x1="440" y1="88" x2="496" y2="88" stroke="#0284c7" stroke-width="2"/>
      <text x="480" y="78" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0284c7">24 kHz</text>
      <polyline points="346,72 316,72 316,88 290,88" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <polyline points="196,72 166,72 166,88 140,88" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <!-- NAND(Q2, Q1) -->
      <rect x="116" y="10" width="144" height="28" rx="7" fill="rgba(225,29,72,0.1)" stroke="#e11d48" stroke-width="1.6"/>
      <text x="188" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48">NAND(Q2, Q1) → CLR'</text>
      <polyline points="116,24 22,24 22,146 391,146" fill="none" stroke="#e11d48" stroke-width="1.6"/>
      <text x="260" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Count 5 (101) → transient 6 (110) → immediate async reset to 0 (000) ⇒ Glitch on Q1 &amp; NAND!</text>
    `, 'MOD-6 Asynchronous Up-Counter with NAND Clear'),

    // 24. 74LS382 / 74HC382 4-bit ALU Symbol
    ic_74hc382_alu: () => wrap(440, 175, `
      <rect x="130" y="22" width="164" height="132" rx="10" fill="rgba(14,165,233,0.09)" stroke="currentColor" stroke-width="1.8"/>
      <text x="212" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#0284c7">74LS382 / 74HC382</text>
      <text x="212" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">4-bit ALU</text>
      <text x="212" y="96" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">000:CLR  001:B-A  010:A-B</text>
      <text x="212" y="112" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">011:A+B  100:XOR  101:OR</text>
      <text x="212" y="128" text-anchor="middle" font-size="9.5" font-family="monospace" fill="currentColor">110:AND  111:PRESET</text>
      <line x1="68" y1="44" x2="130" y2="44" stroke="currentColor" stroke-width="1.8"/>
      <text x="62" y="48" text-anchor="end" font-size="11" font-weight="700" fill="#0284c7">A3..A0</text>
      <line x1="68" y1="74" x2="130" y2="74" stroke="currentColor" stroke-width="1.8"/>
      <text x="62" y="78" text-anchor="end" font-size="11" font-weight="700" fill="#0284c7">B3..B0</text>
      <line x1="68" y1="104" x2="130" y2="104" stroke="currentColor" stroke-width="1.6"/>
      <text x="62" y="108" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">CN</text>
      <line x1="68" y1="134" x2="130" y2="134" stroke="#d97706" stroke-width="1.8"/>
      <text x="62" y="138" text-anchor="end" font-size="11" font-weight="800" fill="#d97706">S2..S0</text>
      <line x1="294" y1="54" x2="360" y2="54" stroke="#059669" stroke-width="2"/>
      <text x="366" y="58" font-size="11.5" font-weight="800" fill="#059669">F3..F0</text>
      <line x1="294" y1="92" x2="360" y2="92" stroke="currentColor" stroke-width="1.6"/>
      <text x="366" y="96" font-size="11" font-weight="700" fill="currentColor">CN+4</text>
      <line x1="294" y1="128" x2="360" y2="128" stroke="#e11d48" stroke-width="1.8"/>
      <text x="366" y="132" font-size="11.5" font-weight="800" fill="#e11d48">OVR</text>
    `, 'IC 74LS382 / 74HC382 4-bit ALU Block Diagram'),

    // 25. Clean Serial JK-FF Analysis Circuit (Exam Q10-Q11 style, unambiguous)
    serial_jk_stream: () => wrap(480, 175, `
      <!-- Left OR gate: X and Q' -> J -->
      <path d="M 104,40 Q 116,58 104,76 L 132,76 Q 152,76 162,58 Q 152,40 132,40 Z" fill="rgba(14,165,233,0.12)" stroke="currentColor" stroke-width="1.8"/>
      <text x="132" y="62" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">OR</text>
      <line x1="36" y1="48" x2="108" y2="48" stroke="#0284c7" stroke-width="1.8"/>
      <text x="26" y="52" text-anchor="end" font-size="13" font-weight="800" fill="#0284c7">X</text>
      <circle cx="64" cy="48" r="3" fill="#0284c7"/>
      <polyline points="64,48 64,126 196,126" fill="none" stroke="#0284c7" stroke-width="1.6"/>
      <line x1="162" y1="58" x2="196" y2="58" stroke="currentColor" stroke-width="1.7"/>
      <!-- JK FF -->
      <rect x="196" y="40" width="90" height="104" rx="8" fill="rgba(16,185,129,0.08)" stroke="currentColor" stroke-width="1.8"/>
      <text x="206" y="62" font-size="12" font-weight="800" fill="currentColor">J</text>
      <text x="206" y="130" font-size="12" font-weight="800" fill="currentColor">K</text>
      <polygon points="196,86 208,92 196,98" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <text x="212" y="96" font-size="10" fill="currentColor">CLK</text>
      <text x="276" y="62" text-anchor="end" font-size="12" font-weight="800" fill="#059669">Q</text>
      <text x="276" y="130" text-anchor="end" font-size="12" font-weight="700" fill="currentColor">Q'</text>
      <!-- Q' feedback to OR bottom input -->
      <polyline points="286,126 306,126 306,160 84,160 84,68 108,68" fill="none" stroke="#d97706" stroke-width="1.5"/>
      <!-- Right XOR gate: Q and X -> Y -->
      <line x1="286" y1="58" x2="338" y2="58" stroke="#059669" stroke-width="1.7"/>
      <polyline points="338,58 338,80 364,80" fill="none" stroke="#059669" stroke-width="1.7"/>
      <circle cx="136" cy="126" r="2.8" fill="#0284c7"/>
      <polyline points="136,126 136,152 338,152 338,98 364,98" fill="none" stroke="#0284c7" stroke-width="1.5"/>
      <path d="M 358,72 Q 368,89 358,106" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <path d="M 364,72 Q 374,89 364,106 L 392,106 Q 410,106 420,89 Q 410,72 392,72 Z" fill="rgba(245,158,11,0.14)" stroke="currentColor" stroke-width="1.7"/>
      <text x="390" y="93" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor">XOR</text>
      <line x1="420" y1="89" x2="450" y2="89" stroke="#d97706" stroke-width="2"/>
      <text x="458" y="94" font-size="14" font-weight="800" fill="#d97706">Y</text>
    `, 'Serial Input JK Flip-Flop Sequential Circuit'),

    // 26. 2-bit MUX+D-FF Load/Shift Circuit (Exam Q53-Q55 style, crystal clear)
    mux_dff_shift_load: () => wrap(520, 175, `
      <!-- MUX 1 -->
      <polygon points="56,36 106,48 106,102 56,114" fill="rgba(14,165,233,0.1)" stroke="currentColor" stroke-width="1.7"/>
      <text x="80" y="79" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">2:1</text>
      <text x="64" y="60" font-size="9.5" fill="currentColor">0</text>
      <text x="64" y="96" font-size="9.5" fill="currentColor">1</text>
      <line x1="24" y1="56" x2="56" y2="56" stroke="#0284c7" stroke-width="1.6"/>
      <text x="20" y="60" text-anchor="end" font-size="11.5" font-weight="800" fill="#0284c7">A1</text>
      <!-- FF 1 -->
      <rect x="136" y="42" width="76" height="84" rx="8" fill="rgba(16,185,129,0.08)" stroke="currentColor" stroke-width="1.7"/>
      <line x1="106" y1="75" x2="136" y2="75" stroke="currentColor" stroke-width="1.6"/>
      <text x="144" y="79" font-size="11" font-weight="800" fill="currentColor">D</text>
      <text x="204" y="79" text-anchor="end" font-size="12" font-weight="800" fill="#059669">Q1</text>
      <polygon points="136,104 146,110 136,116" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <!-- MUX 0 -->
      <polygon points="266,36 316,48 316,102 266,114" fill="rgba(14,165,233,0.1)" stroke="currentColor" stroke-width="1.7"/>
      <text x="290" y="79" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">2:1</text>
      <text x="274" y="60" font-size="9.5" fill="currentColor">0</text>
      <text x="274" y="96" font-size="9.5" fill="currentColor">1</text>
      <line x1="234" y1="56" x2="266" y2="56" stroke="#0284c7" stroke-width="1.6"/>
      <text x="230" y="60" text-anchor="end" font-size="11.5" font-weight="800" fill="#0284c7">A0</text>
      <polyline points="212,75 244,75 244,92 266,92" fill="none" stroke="#059669" stroke-width="1.7"/>
      <!-- FF 0 -->
      <rect x="346" y="42" width="76" height="84" rx="8" fill="rgba(16,185,129,0.08)" stroke="currentColor" stroke-width="1.7"/>
      <line x1="316" y1="75" x2="346" y2="75" stroke="currentColor" stroke-width="1.6"/>
      <text x="354" y="79" font-size="11" font-weight="800" fill="currentColor">D</text>
      <text x="414" y="79" text-anchor="end" font-size="12" font-weight="800" fill="#059669">Q0</text>
      <polygon points="346,104 356,110 346,116" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <!-- Q0 circular shift feedback to MUX1 in 1 -->
      <polyline points="422,75 450,75 450,152 38,152 38,92 56,92" fill="none" stroke="#d97706" stroke-width="1.6"/>
      <!-- S control -->
      <polyline points="24,18 291,18 291,42" fill="none" stroke="#e11d48" stroke-width="1.6"/>
      <line x1="81" y1="18" x2="81" y2="42" stroke="#e11d48" stroke-width="1.6"/>
      <circle cx="81" cy="18" r="2.8" fill="#e11d48"/>
      <text x="20" y="22" text-anchor="end" font-size="12" font-weight="800" fill="#e11d48">S</text>
      <!-- CLK -->
      <polyline points="24,138 330,138 330,110 346,110" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <polyline points="122,138 122,110 136,110" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <circle cx="122" cy="138" r="2.8" fill="currentColor"/>
      <text x="20" y="142" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">C</text>
      <text x="260" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">S = 0: Parallel Load (Q1←A1, Q0←A0)  |  S = 1: Rotate Right (Q1←Q0, Q0←Q1)</text>
    `, '2-bit Load/Rotate Register using 2:1 MUXes and D Flip-Flops'),

    // 27. Register-to-Register Timing Diagram (Final Review Slide 3d)
    reg_to_reg_timing: () => wrap(520, 145, `
      <rect x="26" y="34" width="84" height="66" rx="8" fill="rgba(14,165,233,0.1)" stroke="#0284c7" stroke-width="1.7"/>
      <text x="68" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0284c7">Launch</text>
      <text x="68" y="80" text-anchor="middle" font-size="10" fill="currentColor">Reg (t_cq)</text>
      <line x1="110" y1="67" x2="176" y2="67" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="143" y="57" text-anchor="middle" font-size="10" font-weight="700" fill="#0284c7">t_cq</text>
      <rect x="180" y="26" width="156" height="82" rx="10" fill="rgba(245,158,11,0.12)" stroke="#d97706" stroke-width="1.7"/>
      <text x="258" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">Combinational</text>
      <text x="258" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">4-bit Adder (t_comb)</text>
      <line x1="336" y1="67" x2="404" y2="67" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="370" y="57" text-anchor="middle" font-size="10" font-weight="700" fill="#e11d48">t_setup</text>
      <rect x="408" y="34" width="84" height="66" rx="8" fill="rgba(16,185,129,0.1)" stroke="#059669" stroke-width="1.7"/>
      <text x="450" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">Capture</text>
      <text x="450" y="80" text-anchor="middle" font-size="10" fill="currentColor">Reg (t_su)</text>
      <text x="260" y="130" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0284c7">T_min = t_cq + t_comb + t_setup   ⇒   f_max = 1 / T_min</text>
    `, 'Register-to-Register Maximum Frequency Timing Path'),

    // 28. 4-bit Parallel Adder/Subtractor (Arithmetic Slide 42)
    adder_subtractor_74283: () => wrap(490, 155, `
      <rect x="148" y="36" width="194" height="78" rx="9" fill="rgba(14,165,233,0.09)" stroke="currentColor" stroke-width="1.8"/>
      <text x="245" y="70" text-anchor="middle" font-size="13" font-weight="800" fill="#0284c7">74LS283 / 7483</text>
      <text x="245" y="88" text-anchor="middle" font-size="10.5" fill="currentColor">4-bit Parallel Adder</text>
      <line x1="205" y1="12" x2="205" y2="36" stroke="currentColor" stroke-width="1.7" marker-end="url(#arr)"/>
      <text x="176" y="24" font-size="10.5" font-weight="800" fill="currentColor">A3..A0</text>
      <line x1="285" y1="12" x2="285" y2="36" stroke="#d97706" stroke-width="1.7" marker-end="url(#arr)"/>
      <text x="294" y="24" font-size="10.5" font-weight="800" fill="#d97706">B ⊕ SUB</text>
      <line x1="416" y1="75" x2="346" y2="75" stroke="#e11d48" stroke-width="1.8" marker-end="url(#arr)"/>
      <text x="422" y="79" font-size="11" font-weight="800" fill="#e11d48">C0 = SUB</text>
      <line x1="148" y1="75" x2="88" y2="75" stroke="currentColor" stroke-width="1.7" marker-end="url(#arr)"/>
      <text x="82" y="79" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">C4</text>
      <line x1="245" y1="114" x2="245" y2="138" stroke="#059669" stroke-width="2" marker-end="url(#arr)"/>
      <text x="245" y="150" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Σ3..Σ0 (SUB=0: A+B | SUB=1: A + B' + 1 = A − B)</text>
    `, '4-bit 2s Complement Adder/Subtractor using 74LS283')
  };

  global.DS_SVG = {
    get: function (key) {
      if (!key) return '';
      if (typeof key === 'object' && key.type === '74151') {
        return render74151(key.inputs, key.selects, key.note);
      }
      if (typeof key === 'object' && key.type === '7seg') {
        return render7Seg(key.bits, key.caption);
      }
      return DIAGRAMS[key] ? DIAGRAMS[key]() : '';
    },
    render7Seg: render7Seg,
    render74151: render74151,
    keys: Object.keys(DIAGRAMS)
  };
})(window);
