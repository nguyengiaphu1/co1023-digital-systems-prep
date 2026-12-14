/* ==========================================================================
   CO1023 Digital Systems — Infinite Procedural Exam Problem Generator
   10 Algorithmic Generators with guaranteed unique options & bilingual steps
   ========================================================================== */
(function (global) {
  'use strict';

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function toBin(n, bits) {
    return ((n >>> 0) & ((1 << bits) - 1)).toString(2).padStart(bits, '0');
  }

  function toBCD(num) {
    const digits = String(num).split('').map(Number);
    return digits.map((d) => toBin(d, 4)).join(' ');
  }

  function packOptions(correct, distractors) {
    const set = new Set([correct]);
    const list = [correct];
    for (const d of distractors) {
      if (!set.has(d) && list.length < 4) {
        set.add(d);
        list.push(d);
      }
    }
    while (list.length < 4) {
      const fallback = 'None of the above';
      if (!set.has(fallback)) {
        set.add(fallback);
        list.push(fallback);
      } else {
        list.push(correct + ' (alt)');
      }
    }
    const shuffled = shuffle(list);
    return { options: shuffled, answer: shuffled.indexOf(correct) };
  }

  const GENERATORS = [
    {
      id: 'signed_repr',
      name: 'Biểu diễn số âm (2\'s Comp / 1\'s Comp / Sign-Mag)',
      lo: 'L.O.1.1',
      generate: function () {
        const bits = pick([6, 8]);
        const maxMag = (1 << (bits - 1)) - 2;
        const mag = randInt(5, maxMag);
        const posBin = toBin(mag, bits);
        const sm = '1' + posBin.slice(1);
        const ones = posBin.split('').map((b) => (b === '0' ? '1' : '0')).join('');
        const twos = toBin(-mag, bits);

        if (Math.random() < 0.5) {
          const correct = twos;
          const d1 = ones;
          const d2 = sm;
          const d3 = toBin(-(mag - 2), bits);
          const d4 = toBin(-(mag + 2), bits);
          const packed = packOptions(correct, [d1, d2, d3, d4]);
          return {
            genId: 'signed_repr',
            lo: 'L.O.1.1',
            badge: `${bits}-bit 2's Complement`,
            stem: `The ${bits}-bit 2's complement representation of −${mag} is:`,
            options: packed.options,
            answer: packed.answer,
            diagram: null,
            exp: {
              core: `Bước 1: +${mag} dạng ${bits}-bit = ${posBin}. Bước 2: Đảo toàn bộ bit (1's comp) = ${ones}. Bước 3: Cộng 1 ⇒ 2's complement = ${twos}.`,
              tip: 'Giữ nguyên các bit từ phải qua trái đến hết bit 1 đầu tiên, đảo tất cả các bit bên trái còn lại!',
              distractors: `Sign-magnitude = ${sm}; 1's complement = ${ones}.`
            }
          };
        } else {
          const correct = `${sm} & ${ones}`;
          const packed = packOptions(correct, [
            `${sm} & ${twos}`,
            `${ones} & ${twos}`,
            `${posBin} & ${ones}`,
            `${twos} & ${ones}`
          ]);
          return {
            genId: 'signed_repr',
            lo: 'L.O.1.1',
            badge: 'Sign-Mag & 1\'s Comp',
            stem: `Convert the decimal number −${mag} to its ${bits}-bit signed magnitude and 1's complement format:`,
            options: packed.options,
            answer: packed.answer,
            diagram: null,
            exp: {
              core: `+${mag} (${bits}-bit) = ${posBin}. • Signed magnitude: bật bit dấu MSB=1 ⇒ ${sm}. • 1's complement: đảo toàn bộ bit của ${posBin} ⇒ ${ones}.`,
              tip: 'Đừng nhầm 1\'s complement (chưa cộng 1) với 2\'s complement (đã cộng 1)!',
              distractors: `2's complement là ${twos} (không phải 1's complement).`
            }
          };
        }
      }
    },

    {
      id: 'signed_arith',
      name: 'Cộng/Trừ bù 2 & Cờ Overflow (V = Cin ⊕ Cout)',
      lo: 'L.O.1.1',
      generate: function () {
        const aVal = randInt(-7, 7);
        const bVal = randInt(-7, 7);
        const isSub = Math.random() < 0.5;
        const aBin = toBin(aVal, 4);
        const bBin = toBin(bVal, 4);
        const effB = isSub ? ((-bVal) & 0xF) : (bVal & 0xF);
        const aU = aVal & 0xF;
        // Compute Cin into MSB (bit 3) and Cout out of MSB
        const lowSum = (aU & 7) + (effB & 7);
        const cInMsb = (lowSum >> 3) & 1;
        const fullSum = aU + effB;
        const cOut = (fullSum >> 4) & 1;
        const resBin = toBin(fullSum & 0xF, 4);
        const ovf = cInMsb ^ cOut;
        // Special edge case: if isSub and bVal === -8 (not generated since -7..7)
        const opStr = isSub ? 'A − B' : 'A + B';
        const trueDec = isSub ? aVal - bVal : aVal + bVal;
        const correct = `Result = ${resBin}, Cout = ${cOut}, V = ${ovf}`;
        const packed = packOptions(correct, [
          `Result = ${resBin}, Cout = ${cOut}, V = ${1 - ovf}`,
          `Result = ${resBin}, Cout = ${1 - cOut}, V = ${ovf}`,
          `Result = ${toBin((fullSum + 1) & 0xF, 4)}, Cout = ${cOut}, V = ${ovf}`,
          `Result = ${resBin}, Cout = ${1 - cOut}, V = ${1 - ovf}`
        ]);
        return {
          genId: 'signed_arith',
          lo: 'L.O.1.1',
          badge: '4-bit Signed ALU',
          stem: `A 4-bit signed 2's-complement ALU has A = ${aBin} (${aVal >= 0 ? '+' + aVal : aVal}) and B = ${bBin} (${bVal >= 0 ? '+' + bVal : bVal}). Compute ${opStr}${isSub ? ' by adding the 2\'s complement of B' : ''}. What are the 4-bit result, Cout, and signed overflow flag V?`,
          options: packed.options,
          answer: packed.answer,
          diagram: null,
          exp: {
            core: `${isSub ? `−B = 2's comp(${bBin}) = ${toBin(effB, 4)} (${-bVal}). ` : ''}Cộng 4-bit: ${aBin} + ${toBin(effB, 4)} = (${cOut}) ${resBin}. Bit nhớ vào MSB: C_in = ${cInMsb}, nhớ ra: C_out = ${cOut} ⇒ V = C_in ⊕ C_out = ${cInMsb} ⊕ ${cOut} = ${ovf}. Kiểm tra thập phân: ${aVal} ${isSub ? '−' : '+'} (${bVal}) = ${trueDec} (${trueDec < -8 || trueDec > 7 ? 'nằm NGOÀI [−8,+7] ⇒ TRÀN!' : 'nằm TRONG [−8,+7] ⇒ KHÔNG TRÀN!'}).`,
            tip: '4-bit có dấu chứa [−8, +7]. Nếu kết quả thập phân thật nằm ngoài [−8, +7] ⇒ V = 1 ngay lập tức!',
            distractors: 'Đừng bao giờ dùng Cout thay cho V trong phép tính có dấu!'
          }
        };
      }
    },

    {
      id: 'bcd_add',
      name: 'Cộng mã BCD (Hiệu chỉnh +6 / 0110)',
      lo: 'L.O.1.1',
      generate: function () {
        const a = randInt(12, 89);
        const b = randInt(12, 89);
        const sum = a + b;
        const aBcd = toBCD(a);
        const bBcd = toBCD(b);
        const correct = toBCD(sum) + '_BCD';
        const d1 = toBCD(sum + 10) + '_BCD';
        const d2 = toBCD(Math.max(10, sum - 6)) + '_BCD';
        const d3 = toBCD(sum + 6) + '_BCD';
        const d4 = toBCD(Math.max(10, sum - 10)) + '_BCD';
        const packed = packOptions(correct, [d1, d2, d3, d4]);
        const uSum = (a % 10) + (b % 10);
        const tSum = Math.floor(a / 10) + Math.floor(b / 10) + (uSum >= 10 ? 1 : 0);
        return {
          genId: 'bcd_add',
          lo: 'L.O.1.1',
          badge: 'BCD Addition',
          stem: `Solve this BCD addition problem: ${aBcd}_BCD + ${bBcd}_BCD =`,
          options: packed.options,
          answer: packed.answer,
          diagram: null,
          exp: {
            core: `Chuyển thập phân: ${a} + ${b} = ${sum} ⇒ ${correct}. Chi tiết BCD: • Hàng đơn vị: ${a % 10} + ${b % 10} = ${uSum} (${uSum > 9 ? '> 9 → cộng 0110 (+6), nhớ 1' : '≤ 9 → hợp lệ'}). • Hàng chục: ${Math.floor(a / 10)} + ${Math.floor(b / 10)}${uSum > 9 ? ' + 1' : ''} = ${tSum} (${tSum > 9 ? '> 9 → cộng 0110 (+6), nhớ 1 sang hàng trăm' : '≤ 9 → hợp lệ'}).`,
            tip: 'Mẹo trắc nghiệm: Đổi mỗi cụm 4-bit về thập phân → cộng bình thường → đổi từng chữ số ngược lại 4-bit BCD!',
            distractors: 'Các đáp án nhiễu sai do quên cộng hiệu chỉnh +6 hoặc quên cộng bit nhớ sang hàng chục.'
          }
        };
      }
    },

    {
      id: 'rca_timing',
      name: 'Trễ Ripple-Carry Adder & Tần số cực đại f_max',
      lo: 'L.O.2.1',
      generate: function () {
        const n = pick([4, 6, 8]);
        const tc = randInt(8, 20);
        const ts = randInt(8, 24);
        const msbSum = (n - 1) * tc + ts;
        const finalCarry = n * tc;
        const tComb = Math.max(msbSum, finalCarry);

        if (Math.random() < 0.55) {
          const correct = `${tComb} ns`;
          const other = Math.min(msbSum, finalCarry);
          const wrongSum = n * (tc + ts);
          const wrong2 = n * ts;
          const packed = packOptions(correct, [
            `${other} ns`,
            `${wrongSum} ns`,
            `${wrong2} ns`,
            `${tComb + tc} ns`
          ]);
          return {
            genId: 'rca_timing',
            lo: 'L.O.2.1',
            badge: `${n}-bit RCA Delay`,
            stem: `A ${n}-bit ripple-carry adder is built from ${n} identical full adders. Each FA has carry propagation delay t_carry = ${tc} ns and sum propagation delay t_sum = ${ts} ns (after Cin is valid). What is the worst-case combinational delay?`,
            options: packed.options,
            answer: packed.answer,
            diagram: 'rca_timing_diagram',
            exp: {
              core: `• Carry tới FA cuối (MSB) sau (${n} − 1) × ${tc} = ${(n - 1) * tc} ns. • Tổng MSB (S${n - 1}) ổn định lúc: ${(n - 1) * tc} + ${ts} = ${msbSum} ns. • Nhớ cuối (Cout) ổn định lúc: ${n} × ${tc} = ${finalCarry} ns. ⇒ Worst-case delay = max(${msbSum}, ${finalCarry}) = ${tComb} ns!`,
              tip: 'Công thức chuẩn: max((n − 1)·t_carry + t_sum , n·t_carry). TUYỆT ĐỐI không nhân n·(tc + ts)!',
              distractors: `${wrongSum} ns là lỗi cộng dồn cả sum lẫn carry của mọi tầng.`
            }
          };
        } else {
          const tcq = randInt(3, 8);
          const tsu = randInt(2, 6);
          const thold = randInt(1, 3);
          const tMin = tcq + tComb + tsu;
          const fMax = (1000 / tMin).toFixed(2);
          const correct = `T_min = ${tMin} ns, f_max ≈ ${fMax} MHz`;
          const packed = packOptions(correct, [
            `T_min = ${tMin + thold} ns, f_max ≈ ${(1000 / (tMin + thold)).toFixed(2)} MHz`,
            `T_min = ${tComb + tcq} ns, f_max ≈ ${(1000 / (tComb + tcq)).toFixed(2)} MHz`,
            `T_min = ${tComb} ns, f_max ≈ ${(1000 / tComb).toFixed(2)} MHz`
          ]);
          return {
            genId: 'rca_timing',
            lo: 'L.O.2.1',
            badge: 'Register Timing & f_max',
            stem: `A ${n}-bit RCA (t_carry = ${tc} ns, t_sum = ${ts} ns) is placed between registers with t_cq = ${tcq} ns, t_setup = ${tsu} ns, and t_hold = ${thold} ns. Find T_min and f_max:`,
            options: packed.options,
            answer: packed.answer,
            diagram: 'reg_to_reg_timing',
            exp: {
              core: `• t_comb = max(${n - 1}×${tc} + ${ts}, ${n}×${tc}) = ${tComb} ns. • T_min = t_cq + t_comb + t_setup = ${tcq} + ${tComb} + ${tsu} = ${tMin} ns (KHÔNG cộng t_hold!). • f_max = 1000 / ${tMin} ≈ ${fMax} MHz!`,
              tip: 'T_min = t_cq + t_comb + t_setup (bỏ qua t_hold). Đổi ra MHz bằng 1000 / T_min(ns)!',
              distractors: `T_min = ${tMin + thold} ns là bẫy cộng nhầm t_hold = ${thold} ns.`
            }
          };
        }
      }
    },

    {
      id: 'hex_xor',
      name: 'Phép toán Bitwise Hex (XOR / AND / OR)',
      lo: 'L.O.1.1',
      generate: function () {
        const a = randInt(0x1000, 0xFFFF);
        const b = randInt(0x1000, 0xFFFF);
        const op = pick(['XOR', 'AND', 'OR']);
        const res = op === 'XOR' ? (a ^ b) : op === 'AND' ? (a & b) : (a | b);
        const h = (v) => v.toString(16).toUpperCase().padStart(4, '0');
        const correct = h(res);
        const packed = packOptions(correct, [
          h(a ^ b), h(a & b), h(a | b), h((res ^ 0x0F0F) & 0xFFFF), h((res ^ 0xF000) & 0xFFFF)
        ]);
        return {
          genId: 'hex_xor',
          lo: 'L.O.1.1',
          badge: `Hex Bitwise ${op}`,
          stem: `Logic ${op} operation of (${h(a)})₁₆ & (${h(b)})₁₆ results in:`,
          options: packed.options,
          answer: packed.answer,
          diagram: null,
          exp: {
            core: `Tách từng chữ số hex sang 4-bit rồi ${op}: (${h(a)})₁₆ ${op} (${h(b)})₁₆ = (${correct})₁₆.`,
            tip: 'Làm nhanh chữ số đầu (MSD) và chữ số cuối (LSD) là loại được ngay 2–3 đáp án nhiễu!',
            distractors: `AND = ${h(a & b)}, OR = ${h(a | b)}, XOR = ${h(a ^ b)}.`
          }
        };
      }
    },

    {
      id: 'mux_74151',
      name: 'IC 74151 8-to-1 MUX (Có hình SVG động!)',
      lo: 'L.O.2.1',
      generate: function () {
        const pool = ['0', '1', 'd', "d'"];
        const ins = Array.from({ length: 8 }, () => pick(pool));
        // Ensure non-trivial
        ins[randInt(0, 7)] = '1';
        ins[randInt(0, 7)] = 'd';
        const ms = [];
        for (let k = 0; k < 8; k++) {
          if (ins[k] === '1') { ms.push(2 * k, 2 * k + 1); }
          else if (ins[k] === "d'") { ms.push(2 * k); }
          else if (ins[k] === 'd') { ms.push(2 * k + 1); }
        }
        const msStr = `∑m(${ms.join(',')})`;
        const i7to0 = ins.slice().reverse().join(' ');

        if (Math.random() < 0.5) {
          // Given inputs -> find minterms
          const makeWrong = () => {
            const copy = ins.slice();
            const idx = randInt(0, 7);
            copy[idx] = pick(pool.filter((x) => x !== copy[idx]));
            const wm = [];
            for (let k = 0; k < 8; k++) {
              if (copy[k] === '1') wm.push(2 * k, 2 * k + 1);
              else if (copy[k] === "d'") wm.push(2 * k);
              else if (copy[k] === 'd') wm.push(2 * k + 1);
            }
            return `∑m(${wm.join(',')})`;
          };
          const packed = packOptions(msStr, [makeWrong(), makeWrong(), makeWrong(), makeWrong()]);
          return {
            genId: 'mux_74151',
            lo: 'L.O.2.1',
            badge: 'IC 74151 → Minterms',
            stem: 'Determine the Boolean function Z(a, b, c, d) realized by the IC 74151 8-to-1 MUX shown (S2=a, S1=b, S0=c, E\'=0):',
            options: packed.options,
            answer: packed.answer,
            diagram: { type: '74151', inputs: ins, selects: ['a', 'b', 'c'], note: 'Dynamic 74151 Problem' },
            exp: {
              core: `Xét từng cặp (2k, 2k+1) ứng với d=0 và d=1: ${ins.map((v, k) => `I${k}=${v}`).join(', ')} ⇒ Z(a,b,c,d) = ${msStr}.`,
              tip: 'Ik = 0 (bỏ); Ik = 1 (lấy cả 2k, 2k+1); Ik = d\' (lấy số chẵn 2k); Ik = d (lấy số lẻ 2k+1)!',
              distractors: 'Kiểm tra nhanh I0 (cặp 0,1) và I7 (cặp 14,15) để loại trừ siêu tốc!'
            }
          };
        } else {
          // Given minterms -> find I7..I0
          const flipOne = () => {
            const c = ins.slice();
            const idx = randInt(0, 7);
            c[idx] = pick(pool.filter((x) => x !== c[idx]));
            return 'I7..I0 = ' + c.reverse().join(' ');
          };
          const correct = 'I7..I0 = ' + i7to0;
          const packed = packOptions(correct, [
            flipOne(), flipOne(), flipOne(), 'I7..I0 = ' + ins.join(' ')
          ]);
          return {
            genId: 'mux_74151',
            lo: 'L.O.3.1',
            badge: 'Minterms → IC 74151',
            stem: `Choose the data inputs I7 I6 I5 I4 I3 I2 I1 I0 for an IC 74151 (with S2=a, S1=b, S0=c, E'=0) to realize Z(a, b, c, d) = ${msStr}:`,
            options: packed.options,
            answer: packed.answer,
            diagram: null,
            exp: {
              core: `Gom minterms thành 8 cặp (2k, 2k+1): ${ins.map((v, k) => `I${k}(${2 * k},${2 * k + 1})=${v}`).join(' | ')}. Đọc từ I7 xuống I0: ${i7to0}!`,
              tip: 'Chú ý thứ tự đọc từ I7 về I0 (tránh đọc ngược I0..I7)!',
              distractors: 'Bẫy phổ biến là đảo nhầm d với d\' hoặc viết ngược thứ tự I0..I7.'
            }
          };
        }
      }
    },

    {
      id: 'counter_freq',
      name: 'Tần số & Duty Cycle của Bộ đếm (MOD-N)',
      lo: 'L.O.2.2',
      generate: function () {
        const mod = pick([6, 10, 12]);
        const mult = pick([4, 8, 10, 16, 20]);
        const fClk = mod * mult; // exact integer kHz!
        const askDuty = Math.random() < 0.5;
        // Count states 0..mod-1 for bits Q3, Q2, Q1, Q0
        const bitIdx = mod === 6 ? 2 : pick([2, 3]); // Q2 or Q3
        const bitName = mod === 6 ? 'Q2 (MSB)' : (bitIdx === 3 ? 'Qd (MSB)' : 'Qc');
        let highs = 0;
        for (let s = 0; s < mod; s++) {
          if ((s >> bitIdx) & 1) highs++;
        }
        const dutyPct = ((highs / mod) * 100);
        const dutyStr = Number.isInteger(dutyPct) ? `${dutyPct}%` : `${dutyPct.toFixed(1)}%`;

        if (!askDuty) {
          const fOut = fClk / mod;
          const correct = `${fOut} kHz`;
          const packed = packOptions(correct, [
            `${(fClk / (1 << (bitIdx + 1))).toFixed(1).replace(/\.0$/, '')} kHz`,
            `${fOut * 2} kHz`,
            `${(fOut / 2).toFixed(1).replace(/\.0$/, '')} kHz`,
            `${fClk / 2} kHz`
          ]);
          return {
            genId: 'counter_freq',
            lo: 'L.O.2.2',
            badge: `MOD-${mod} Frequency`,
            stem: `A MOD-${mod} binary up-counter (counting 0 to ${mod - 1}) receives an input clock of ${fClk} kHz. What is the output frequency at ${bitName}?`,
            options: packed.options,
            answer: packed.answer,
            diagram: null,
            exp: {
              core: `Trong bộ đếm MOD-${mod} (0..${mod - 1}), bit ${bitName} chỉ tạo đúng 1 chu kỳ trong trọn ${mod} xung clock ⇒ f = f_CLK / MOD = ${fClk} / ${mod} = ${fOut} kHz!`,
              tip: 'Với mọi bit chỉ lên mức 1 thành 1 khối duy nhất trong chu kỳ 0..MOD−1, tần số luôn là f_CLK / MOD!',
              distractors: `Đừng chia cho ${1 << (bitIdx + 1)} vì bộ đếm bị reset tại ${mod}!`
            }
          };
        } else {
          const correct = dutyStr;
          const packed = packOptions(correct, ['50%', '25%', '40%', '20%', '33.3%', '66.7%', '16.7%']);
          return {
            genId: 'counter_freq',
            lo: 'L.O.2.2',
            badge: `MOD-${mod} Duty Cycle`,
            stem: `A MOD-${mod} binary up-counter cycles through states 0 to ${mod - 1}. What is the ideal duty cycle of the ${bitName} output?`,
            options: packed.options,
            answer: packed.answer,
            diagram: null,
            exp: {
              core: `Trong ${mod} trạng thái (0 đến ${mod - 1}), bit ${bitName} bằng 1 ở đúng ${highs} trạng thái ⇒ Duty cycle = ${highs} / ${mod} × 100% = ${dutyStr}!`,
              tip: 'Liệt kê số trạng thái bit đó = 1 rồi chia cho MOD!',
              distractors: '50% chỉ đúng khi số trạng thái = 1 bằng đúng nửa MOD.'
            }
          };
        }
      }
    },

    {
      id: 'shift_johnson',
      name: 'Johnson Counter (Bước dịch & Số FF thừa)',
      lo: 'L.O.2.2',
      generate: function () {
        if (Math.random() < 0.5) {
          const k = pick([4, 5, 6]); // MOD = 2^k
          const mod = 1 << k;
          const binFF = k;
          const johnFF = mod / 2;
          const extra = johnFF - binFF;
          const correct = `${extra}`;
          const packed = packOptions(correct, [`${binFF}`, `${johnFF}`, `${mod - binFF}`, `${extra + 2}`]);
          return {
            genId: 'shift_johnson',
            lo: 'L.O.2.2',
            badge: 'Johnson vs Binary FFs',
            stem: `In contrast to a binary counter, how many EXTRA Flip-Flops does a Johnson counter use if both counters are MOD-${mod}?`,
            options: packed.options,
            answer: packed.answer,
            diagram: null,
            exp: {
              core: `• Binary MOD-${mod} cần log₂(${mod}) = ${binFF} FF. • Johnson MOD-${mod} cần ${mod}/2 = ${johnFF} FF. • Số FF dùng THÊM = ${johnFF} − ${binFF} = ${extra} FF!`,
              tip: 'Extra FFs = (MOD / 2) − ⌈log₂(MOD)⌉.',
              distractors: `${johnFF} là tổng FF của Johnson (chưa trừ ${binFF} FF của Binary!).`
            }
          };
        } else {
          // 4-bit Johnson stepping
          const seq = ['0000', '1000', '1100', '1110', '1111', '0111', '0011', '0001'];
          const startIdx = randInt(0, 7);
          const steps = randInt(2, 5);
          const endIdx = (startIdx + steps) % 8;
          const revIdx = (startIdx - steps + 16) % 8;
          const correct = seq[endIdx];
          const packed = packOptions(correct, [
            seq[(endIdx + 1) % 8],
            seq[(endIdx + 7) % 8],
            seq[revIdx],
            seq[(endIdx + 2) % 8]
          ]);
          return {
            genId: 'shift_johnson',
            lo: 'L.O.2.2',
            badge: '4-bit Johnson Stepping',
            stem: `At clock pulse n, a 4-bit Johnson counter (Q3Q2Q1Q0, with Q0 as last FF feeding Q0' back to D3) is at state ${seq[startIdx]}. What is Q3Q2Q1Q0 at pulse n + ${steps}?`,
            options: packed.options,
            answer: packed.answer,
            diagram: 'johnson_4bit',
            exp: {
              core: `Dịch phải và nạp Q0' vào Q3: từ ${seq[startIdx]} đi tiếp ${steps} bước trong vòng 8 trạng thái (0000→1000→1100→1110→1111→0111→0011→0001) ⇒ đạt ${correct}!`,
              tip: 'Q0 là FF cuối ⇒ bit mới vào đầu trái Q3 luôn bằng đảo của bit cuối Q0!',
              distractors: `${seq[revIdx]} là bẫy dịch ngược chiều!`
            }
          };
        }
      }
    },

    {
      id: 'seg7_7447',
      name: 'IC 7447 LED 7 Đoạn Active-LOW (Có hình SVG động!)',
      lo: 'L.O.2.1',
      generate: function () {
        // Standard 7447 active-HIGH segment illumination [a,b,c,d,e,f,g]
        const table = [
          [1, 1, 1, 1, 1, 1, 0], // 0
          [0, 1, 1, 0, 0, 0, 0], // 1
          [1, 1, 0, 1, 1, 0, 1], // 2
          [1, 1, 1, 1, 0, 0, 1], // 3
          [0, 1, 1, 0, 0, 1, 1], // 4
          [1, 0, 1, 1, 0, 1, 1], // 5
          [0, 0, 1, 1, 1, 1, 1], // 6 (7447 without tail: a=off)
          [1, 1, 1, 0, 0, 0, 0], // 7
          [1, 1, 1, 1, 1, 1, 1], // 8
          [1, 1, 1, 0, 0, 1, 1]  // 9 (7447 without tail: d=off)
        ];
        // Pick unambiguous digits (0,1,2,3,4,5,7,8) so 6/9 tail variant never confuses student!
        const digit = pick([0, 1, 2, 3, 4, 5, 7, 8]);
        const hi = table[digit];
        const loStr = hi.map((b) => 1 - b).join('');
        const hiStr = hi.join('');
        const other1 = table[(digit + 3) % 10].map((b) => 1 - b).join('');
        const other2 = table[(digit + 5) % 10].map((b) => 1 - b).join('');
        const correct = `a'b'c'd'e'f'g' = ${loStr}`;
        const packed = packOptions(correct, [
          `a'b'c'd'e'f'g' = ${hiStr}`,
          `a'b'c'd'e'f'g' = ${other1}`,
          `a'b'c'd'e'f'g' = ${other2}`,
          `a'b'c'd'e'f'g' = 1001100`
        ]);
        const onNames = ['a', 'b', 'c', 'd', 'e', 'f', 'g'].filter((_, i) => hi[i]).join(', ');
        return {
          genId: 'seg7_7447',
          lo: 'L.O.2.1',
          badge: `IC 7447 — Digit ${digit}`,
          stem: `How is the decimal digit ${digit} indicated on the active-LOW outputs (a'b'c'd'e'f'g') of a 7447 BCD-to-7-segment decoder?`,
          options: packed.options,
          answer: packed.answer,
          diagram: { type: '7seg', bits: hi, caption: `Digit ${digit} — Segments ${onNames} ON` },
          exp: {
            core: `Chữ số ${digit} bật sáng các đoạn: ${onNames}. Vì IC 7447 lái Common-Anode (tích cực MỨC THẤP: 0 = SÁNG, 1 = TẮT) ⇒ a'b'c'd'e'f'g' = ${loStr}!`,
            tip: 'Đoạn nào SÁNG ghi 0, đoạn nào TẮT ghi 1! Đừng bao giờ chọn dạng active-high ' + hiStr + '!',
            distractors: `${hiStr} là dạng Active-HIGH của 7448 (bẫy đảo cực!).`
          }
        };
      }
    },

    {
      id: 'blind_ic',
      name: 'Nhận diện nhanh 29 IC 74xx KHÔNG nhắc tên!',
      lo: 'L.O.2.2',
      generate: function () {
        const ics = (global.DS_GUIDE && global.DS_GUIDE.ics) || [];
        const target = pick(ics);
        const others = shuffle(ics.filter((x) => x.code !== target.code)).slice(0, 3);
        const askCodeToName = Math.random() < 0.65;
        if (askCodeToName) {
          const correct = target.name;
          const packed = packOptions(correct, others.map((o) => o.name));
          return {
            genId: 'blind_ic',
            lo: 'L.O.2.2',
            badge: `Blind IC: ${target.code}`,
            stem: `An exam schematic shows an unlabeled IC marked ONLY "${target.code}". What exact digital component is this IC?`,
            options: packed.options,
            answer: packed.answer,
            diagram: null,
            exp: {
              core: `IC ${target.code} (${target.family}) là: ${target.name}. • Chân & đặc điểm: ${target.pins}. • Tích cực / Kích: ${target.active} | ${target.trigger}.`,
              tip: target.examTip,
              distractors: others.map((o) => `${o.code} = ${o.name}`).join(' • ')
            }
          };
        } else {
          const correct = target.code;
          const packed = packOptions(correct, others.map((o) => o.code));
          return {
            genId: 'blind_ic',
            lo: 'L.O.2.2',
            badge: 'Name → 74xx Code',
            stem: `Which 74-series IC part number corresponds to: "${target.name}" (${target.pins})?`,
            options: packed.options,
            answer: packed.answer,
            diagram: null,
            exp: {
              core: `Đúng là IC ${target.code}! • Mức tích cực: ${target.active}. • Kích xung: ${target.trigger}.`,
              tip: target.examTip,
              distractors: others.map((o) => `${o.code}: ${o.name}`).join(' • ')
            }
          };
        }
      }
    }
  ];

  global.DS_GENERATOR = {
    types: GENERATORS.map((g) => ({ id: g.id, name: g.name, lo: g.lo })),
    generate: function (typeId) {
      const g = typeId && typeId !== 'all'
        ? GENERATORS.find((x) => x.id === typeId) || pick(GENERATORS)
        : pick(GENERATORS);
      return g.generate();
    }
  };
})(window);
