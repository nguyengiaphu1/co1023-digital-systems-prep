/* ==========================================================================
   CO1023 Digital Systems — Infinite Procedural Exam Problem Generator
   10 Algorithmic Generators with guaranteed unique options, rich step-by-step
   worked solutions, verification checks & 3-second exam tips.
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

  function formatPowersOf2(n) {
    const parts = [];
    for (let b = 7; b >= 0; b--) {
      if ((n >> b) & 1) parts.push(1 << b);
    }
    return parts.length ? parts.join(' + ') : '0';
  }

  function formatTwosCheck(binStr) {
    const bits = binStr.length;
    const terms = [];
    let total = 0;
    for (let i = 0; i < bits; i++) {
      if (binStr[i] === '1') {
        const w = 1 << (bits - 1 - i);
        if (i === 0) {
          terms.push(`−${w}`);
          total -= w;
        } else {
          terms.push(`+${w}`);
          total += w;
        }
      }
    }
    return `${terms.join(' ')} = ${total}`;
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
        const lastOneIdx = posBin.lastIndexOf('1');
        const rightKeep = posBin.slice(lastOneIdx);
        const leftOrig = posBin.slice(0, lastOneIdx);
        const leftFlip = twos.slice(0, lastOneIdx);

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
              core: `Đổi −${mag} sang bù 2 (${bits}-bit) qua 3 bước chuẩn và kiểm chứng lại bằng trọng số bit dấu (−${1 << (bits - 1)}).`,
              steps: [
                `Bước 1 — Biểu diễn số dương +${mag} bằng ${bits} bit: ${mag} = ${formatPowersOf2(mag)} ⇒ +${mag} = ${posBin}₂.`,
                `Bước 2 — Lấy bù 1 (1's complement — đảo toàn bộ 0 ↔ 1): ${posBin} → ${ones}₂.`,
                `Bước 3 — Cộng thêm 1 để ra bù 2 (2's complement): ${ones} + 1 = ${twos}₂.`,
                `Kiểm chứng trọng số (${bits}-bit bù 2): ${formatTwosCheck(twos)} (khớp 100%!).`
              ],
              tip: `Mẹo 3 giây lấy bù 2 không cần cộng: Đọc ${posBin} từ PHẢI sang TRÁI, giữ nguyên đến hết bit 1 đầu tiên ("${rightKeep}"), rồi đảo sạch phần bên trái ("${leftOrig}" → "${leftFlip}") ⇒ ghép lại ra ngay ${twos}!`,
              distractors: `• ${ones} là dạng 1's complement (bẫy quên cộng 1).\n• ${sm} là dạng Sign-Magnitude (chỉ đổi bit dấu MSB = 1).\n• ${d3} = −${mag - 2} và ${d4} = −${mag + 2} sai độ lớn.`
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
              core: `Phân biệt rõ Sign-Magnitude (chỉ đổi bit dấu MSB) và 1's Complement (đảo toàn bộ các bit của số dương +${mag}).`,
              steps: [
                `Bước 1 — Đổi độ lớn +${mag} sang ${bits}-bit nhị phân: ${mag} = ${formatPowersOf2(mag)} ⇒ ${posBin}₂.`,
                `Bước 2 — Signed Magnitude (Dấu - Độ lớn): giữ nguyên ${bits - 1} bit độ lớn "${posBin.slice(1)}", bật bit dấu MSB = 1 ⇒ ${sm}.`,
                `Bước 3 — 1's Complement (Bù 1): đảo toàn bộ ${bits} bit của ${posBin} (0→1, 1→0) ⇒ ${ones}.`,
                `Ghi nhớ để khỏi nhầm: nếu cộng thêm 1 nữa mới thành 2's complement (${twos}), đề đang hỏi 1's complement nên DỪNG ở ${ones}!`
              ],
              tip: `Mẹo phân biệt 3 dạng trong 2 giây: Sign-Mag = [1 + độ lớn]; 1's Comp = đảo tất cả bit của số dương (bit cuối của +${mag} là ${posBin[bits - 1]} nên bit cuối của 1's Comp phải là ${ones[bits - 1]}); 2's Comp = 1's Comp + 1.`,
              distractors: `• Các phương án chứa ${twos} là bẫy nhầm 2's complement thay vì 1's complement.\n• ${posBin} có MSB = 0 là số DƯƠNG (+${mag}), loại ngay!`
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
        const effVal = isSub ? -bVal : bVal;
        const effB = effVal & 0xF;
        const effBin = toBin(effB, 4);
        const aU = aVal & 0xF;

        // Compute bit-by-bit carries for crystal-clear trace
        const carries = [0, 0, 0, 0, 0]; // c0..c4
        for (let bit = 0; bit < 4; bit++) {
          const ab = (aU >> bit) & 1;
          const bb = (effB >> bit) & 1;
          carries[bit + 1] = (ab + bb + carries[bit]) >= 2 ? 1 : 0;
        }
        const cInMsb = carries[3];
        const cOut = carries[4];
        const fullSum = aU + effB;
        const resBin = toBin(fullSum & 0xF, 4);
        const resSigned = (fullSum & 8) ? ((fullSum & 0xF) - 16) : (fullSum & 0xF);
        const ovf = cInMsb ^ cOut;

        const opStr = isSub ? 'A − B' : 'A + B';
        const trueDec = isSub ? aVal - bVal : aVal + bVal;
        const aSign = (aU >> 3) & 1;
        const bEffSign = (effB >> 3) & 1;
        const rSign = (fullSum >> 3) & 1;

        const correct = `Result = ${resBin}, Cout = ${cOut}, V = ${ovf}`;
        const packed = packOptions(correct, [
          `Result = ${resBin}, Cout = ${cOut}, V = ${1 - ovf}`,
          `Result = ${resBin}, Cout = ${1 - cOut}, V = ${ovf}`,
          `Result = ${toBin((fullSum + 1) & 0xF, 4)}, Cout = ${cOut}, V = ${ovf}`,
          `Result = ${resBin}, Cout = ${1 - cOut}, V = ${1 - ovf}`
        ]);

        const steps = [];
        if (isSub) {
          steps.push(`Bước 1 — Đổi phép trừ sang phép cộng bù 2: A − B = A + (−B). Với B = ${bBin} (${bVal}), lấy bù 2 ta được −B = ${effBin} (${effVal >= 0 ? '+' + effVal : effVal}).`);
        } else {
          steps.push(`Bước 1 — Xác định 2 toán hạng 4-bit bù 2: A = ${aBin} (${aVal >= 0 ? '+' + aVal : aVal}), B = ${bBin} (${bVal >= 0 ? '+' + bVal : bVal}).`);
        }
        steps.push(`Bước 2 — Cộng nhị phân 4-bit từ phải sang trái: ${aBin} + ${effBin} = (Cout = ${cOut}) ${resBin}. Chuỗi bit nhớ [C4 C3 C2 C1] = [${carries[4]} ${carries[3]} ${carries[2]} ${carries[1]}].`);
        steps.push(`Bước 3 — Tính cờ tràn có dấu V theo công thức phần cứng: V = C_in(MSB) ⊕ C_out = C3 ⊕ C4 = ${cInMsb} ⊕ ${cOut} = ${ovf}.`);
        steps.push(`Bước 4 — Kiểm chứng thập phân: (${aVal}) ${isSub ? '−' : '+'} (${bVal}) = ${trueDec}. Phạm vi 4-bit bù 2 là [−8, +7] ⇒ ${trueDec} nằm ${ovf ? `NGOÀI [−8, +7] (kết quả 4-bit ${resBin} bị biến thành ${resSigned}) ⇒ TRÀN (V = 1)!` : `TRONG [−8, +7] (khớp ${resBin} = ${resSigned}) ⇒ KHÔNG TRÀN (V = 0)!`}`);

        const signRule = aSign !== bEffSign
          ? `Hai số cộng vào KHÁC DẤU (${aVal >= 0 ? '+' : '−'} và ${effVal >= 0 ? '+' : '−'}) ⇒ KHÔNG BAO GIỜ tràn (V = 0 chắc chắn)!`
          : (rSign !== aSign
            ? `Hai số cộng vào CÙNG DẤU (${aSign === 0 ? 'Dương + Dương' : 'Âm + Âm'}) nhưng kết quả đổi sang dấu ngược lại ⇒ CHẮC CHẮN TRÀN (V = 1)!`
            : `Hai số cộng vào CÙNG DẤU và kết quả vẫn giữ nguyên dấu ⇒ KHÔNG TRÀN (V = 0)!`);

        return {
          genId: 'signed_arith',
          lo: 'L.O.1.1',
          badge: '4-bit Signed ALU',
          stem: `A 4-bit signed 2's-complement ALU has A = ${aBin} (${aVal >= 0 ? '+' + aVal : aVal}) and B = ${bBin} (${bVal >= 0 ? '+' + bVal : bVal}). Compute ${opStr}${isSub ? ' by adding the 2\'s complement of B' : ''}. What are the 4-bit result, Cout, and signed overflow flag V?`,
          options: packed.options,
          answer: packed.answer,
          diagram: null,
          exp: {
            core: `Trong ALU số có dấu bù 2, cờ tràn V = C_in(MSB) ⊕ C_out độc lập hoàn toàn với Cout (Cout chỉ báo tràn cho số KHÔNG dấu).`,
            steps,
            tip: `Mẹo kiểm tra V trong 2 giây: ${signRule} (Hoặc nhớ phạm vi 4-bit là [−8, +7], ngoài khoảng này là V = 1 ngay!)`,
            distractors: `• Bẫy chết người trong đề CO1023: nhìn thấy Cout = ${cOut} rồi vội kết luận V = ${cOut}! Nhớ tách biệt: Cout ≠ V.`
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

        const aT = Math.floor(a / 10), aU = a % 10;
        const bT = Math.floor(b / 10), bU = b % 10;
        const uRaw = aU + bU;
        const uCarry = uRaw > 9 ? 1 : 0;
        const uCorr = uRaw > 9 ? (uRaw + 6) : uRaw;
        const tRaw = aT + bT + uCarry;
        const tCarry = tRaw > 9 ? 1 : 0;
        const tCorr = tRaw > 9 ? (tRaw + 6) : tRaw;

        return {
          genId: 'bcd_add',
          lo: 'L.O.1.1',
          badge: 'BCD Addition',
          stem: `Solve this BCD addition problem: ${aBcd}_BCD + ${bBcd}_BCD =`,
          options: packed.options,
          answer: packed.answer,
          diagram: null,
          exp: {
            core: `Mỗi chữ số thập phân (0–9) được mã hóa bằng đúng 1 cụm 4-bit BCD. Hễ tổng 1 cụm vượt quá 9 (> 1001₂) hoặc sinh bit nhớ carry, phải cộng hiệu chỉnh +6 (0110₂) để nhảy qua 6 mã cấm (1010–1111).`,
            steps: [
              `Bước 1 — Đọc giá trị thập phân từng cụm 4-bit: ${aBcd} = ${a} (chục ${aT}, đơn vị ${aU}); ${bBcd} = ${b} (chục ${bT}, đơn vị ${bU}).`,
              `Bước 2 — Cộng hàng đơn vị: ${toBin(aU, 4)} (${aU}) + ${toBin(bU, 4)} (${bU}) = ${uRaw > 15 ? `1_${toBin(uRaw & 0xF, 4)} (nhớ C=1)` : `${toBin(uRaw, 4)} (${uRaw})`}. ${uCarry ? `Vì ${uRaw} > 9 ⇒ cộng +6 (0110): ra chữ số ${toBin(uCorr & 0xF, 4)} (${uCorr & 0xF}) và nhớ 1 sang hàng chục!` : `Vì ${uRaw} ≤ 9 ⇒ hợp lệ, giữ nguyên ${toBin(uRaw, 4)} (nhớ 0).`}`,
              `Bước 3 — Cộng hàng chục: ${toBin(aT, 4)} (${aT}) + ${toBin(bT, 4)} (${bT})${uCarry ? ' + 1 (nhớ)' : ''} = ${tRaw > 15 ? `1_${toBin(tRaw & 0xF, 4)} (nhớ C=1)` : `${toBin(tRaw, 4)} (${tRaw})`}. ${tCarry ? `Vì ${tRaw} > 9 ⇒ cộng +6 (0110): ra chữ số ${toBin(tCorr & 0xF, 4)} (${tCorr & 0xF}) và nhớ 0001 sang hàng trăm!` : `Vì ${tRaw} ≤ 9 ⇒ hợp lệ, giữ nguyên ${toBin(tRaw, 4)}.`}`,
              `Bước 4 — Ghép kết quả: ${a} + ${b} = ${sum} ⇒ ${correct}.`
            ],
            tip: `Mẹo làm trắc nghiệm 3 giây: Đừng cộng nhị phân chay ngay từ đầu! Hãy đọc thẳng sang thập phân (${a} + ${b} = ${sum}), rồi đổi từng chữ số của ${sum} sang 4-bit BCD là chốt đáp án cực nhanh, không bao giờ sót +6!`,
            distractors: `• Các đáp án lệch ±6 hoặc ±10 là bẫy của việc quên cộng hiệu chỉnh +6 (0110) khi tổng > 9, hoặc cộng +6 xong quên truyền bit nhớ 1 sang hàng kế tiếp.`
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
        const critName = msbSum >= finalCarry ? `đường ra tổng MSB (S${n - 1})` : `đường ra nhớ cuối (Cout)`;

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
              core: `Trong bộ cộng gợn sóng ${n}-bit (Ripple-Carry Adder), tín hiệu nhớ phải truyền nối tiếp qua (${n} − 1) tầng FA đầu rồi mới tách thành 2 nhánh tại FA cuối cùng (MSB).`,
              steps: [
                `Bước 1 — Thời gian bit nhớ truyền qua ${n - 1} tầng FA đầu (FA0 → FA${n - 2}) tới ngõ vào Cin của FA cuối: (${n} − 1) × t_carry = ${n - 1} × ${tc} = ${(n - 1) * tc} ns.`,
                `Bước 2 — Nhánh 1: Tính thời điểm ngõ ra tổng cuối S${n - 1} ổn định: ${(n - 1) * tc} + t_sum = ${(n - 1) * tc} + ${ts} = ${msbSum} ns.`,
                `Bước 3 — Nhánh 2: Tính thời điểm bit nhớ cuối Cout ổn định: ${(n - 1) * tc} + t_carry = ${n} × ${tc} = ${finalCarry} ns.`,
                `Bước 4 — Trễ xấu nhất (critical path) là giá trị LỚN HƠN giữa 2 nhánh: max(${msbSum}, ${finalCarry}) = ${tComb} ns (nằm trên ${critName}).`
              ],
              tip: `Mẹo nhớ công thức RCA trong 2 giây: t_RCA = (${n} − 1)·t_carry + max(t_sum, t_carry) = ${n - 1}×${tc} + max(${ts}, ${tc}) = ${tComb} ns! Nhanh gọn và tránh hoàn toàn bẫy lấy nhầm nhánh nhỏ hơn (${other} ns).`,
              distractors: `• ${wrongSum} ns = ${n}×(${tc}+${ts}) là bẫy cộng dồn t_sum của cả ${n} tầng (sai vì các FA tính Sum song song, chỉ Carry mới gợn sóng nối tiếp!).\n• ${other} ns là nhánh ngắn hơn (chưa phải worst-case).`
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
              core: `Chu kỳ xung nhịp nhỏ nhất T_min giữa 2 thanh ghi liên tiếp phải đủ thời gian để dữ liệu ra khỏi FF nguồn (t_cq), đi qua mạch tổ hợp xấu nhất (t_comb) và ổn định trước cạnh xung kế tiếp ít nhất t_setup.`,
              steps: [
                `Bước 1 — Tính trễ mạch tổ hợp ${n}-bit RCA: t_comb = (${n} − 1)×${tc} + max(${ts}, ${tc}) = max(${msbSum}, ${finalCarry}) = ${tComb} ns.`,
                `Bước 2 — Áp dụng điều kiện Setup Timing: T_min = t_cq + t_comb + t_setup = ${tcq} + ${tComb} + ${tsu} = ${tMin} ns.`,
                `Bước 3 — Lưu ý t_hold = ${thold} ns KHÔNG nằm trong công thức tính T_min (t_hold chỉ dùng kiểm tra đường ngắn nhất t_cd_cq + t_cd_comb ≥ t_hold).`,
                `Bước 4 — Đổi T_min (ns) sang tần số cực đại f_max (MHz): f_max = 1 / (${tMin} × 10⁻⁹ s) = 1000 / ${tMin} ≈ ${fMax} MHz.`
              ],
              tip: `Mẹo 3 giây bài Timing: Luôn gạch bỏ t_hold khỏi công thức T_min! Nhớ câu thần chú: "C-C-S" = t_CQ + t_Comb + t_Setup, rồi lấy 1000 chia T_min(ns) là ra ngay MHz!`,
              distractors: `• T_min = ${tMin + thold} ns là bẫy cộng thừa t_hold = ${thold} ns (rất hay gặp trong đề HCMUT).\n• T_min = ${tComb + tcq} ns quên cộng t_setup = ${tsu} ns.`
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
        const opSym = op === 'XOR' ? '⊕' : op === 'AND' ? '&' : '|';
        const res = op === 'XOR' ? (a ^ b) : op === 'AND' ? (a & b) : (a | b);
        const h = (v) => v.toString(16).toUpperCase().padStart(4, '0');
        const ha = h(a), hb = h(b), hr = h(res);
        const correct = hr;
        const packed = packOptions(correct, [
          h(a ^ b), h(a & b), h(a | b), h((res ^ 0x0F0F) & 0xFFFF), h((res ^ 0xF000) & 0xFFFF)
        ]);

        const nibbleSteps = [0, 1, 2, 3].map((i) => {
          const da = parseInt(ha[i], 16);
          const db = parseInt(hb[i], 16);
          const dr = parseInt(hr[i], 16);
          const posName = ['Chữ số 1 (MSD)', 'Chữ số 2', 'Chữ số 3', 'Chữ số 4 (LSD)'][i];
          return `${posName}: ${ha[i]} (${toBin(da, 4)}) ${opSym} ${hb[i]} (${toBin(db, 4)}) = ${toBin(dr, 4)} → ${hr[i]}.`;
        });

        const ruleText = op === 'XOR'
          ? 'XOR (⊕): hai bit KHÁC nhau ra 1, GIỐNG nhau ra 0.'
          : op === 'AND'
            ? 'AND (&): chỉ ra 1 khi CẢ HAI bit đều bằng 1.'
            : 'OR (|): ra 1 khi có ÍT NHẤT MỘT bit bằng 1.';

        return {
          genId: 'hex_xor',
          lo: 'L.O.1.1',
          badge: `Hex Bitwise ${op}`,
          stem: `Logic ${op} operation of (${ha})₁₆ & (${hb})₁₆ results in:`,
          options: packed.options,
          answer: packed.answer,
          diagram: null,
          exp: {
            core: `Mỗi chữ số hệ 16 (Hex) tương ứng độc lập với đúng 4 bit nhị phân (1 nibble). Quy tắc ${ruleText}`,
            steps: [
              ...nibbleSteps,
              `Ghép 4 chữ số lại từ trái sang phải: (${ha})₁₆ ${opSym} (${hb})₁₆ = (${correct})₁₆.`
            ],
            tip: `Mẹo trắc nghiệm 3 giây: Đừng vội đổi hết 16 bit! Chỉ cần tính chữ số ĐẦU (${ha[0]} ${opSym} ${hb[0]} = ${hr[0]}) và chữ số CUỐI (${ha[3]} ${opSym} ${hb[3]} = ${hr[3]}) là thường loại ngay được 2–3 đáp án nhiễu!`,
            distractors: `• So sánh nhanh 3 phép toán để tránh bấm nhầm: AND = ${h(a & b)} | OR = ${h(a | b)} | XOR = ${h(a ^ b)}.`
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
        ins[randInt(0, 7)] = '1';
        ins[randInt(0, 7)] = 'd';
        const ms = [];
        const pairLines = [];
        for (let k = 0; k < 8; k++) {
          const even = 2 * k;
          const odd = 2 * k + 1;
          if (ins[k] === '1') {
            ms.push(even, odd);
            pairLines.push(`I${k} (abc=${toBin(k, 3)}) = 1 ⇒ cả d=0 (m${even}) và d=1 (m${odd}) đều = 1 → lấy {${even}, ${odd}}`);
          } else if (ins[k] === "d'") {
            ms.push(even);
            pairLines.push(`I${k} (abc=${toBin(k, 3)}) = d' ⇒ chỉ = 1 khi d=0 → lấy số chẵn {${even}}`);
          } else if (ins[k] === 'd') {
            ms.push(odd);
            pairLines.push(`I${k} (abc=${toBin(k, 3)}) = d ⇒ chỉ = 1 khi d=1 → lấy số lẻ {${odd}}`);
          } else {
            pairLines.push(`I${k} (abc=${toBin(k, 3)}) = 0 ⇒ bỏ cả cặp (${even}, ${odd})`);
          }
        }
        const msStr = `∑m(${ms.join(',')})`;
        const i7to0 = ins.slice().reverse().join(' ');

        if (Math.random() < 0.5) {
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
              core: `Vì S2S1S0 = abc (3 bit cao) và biến còn lại d là bit thấp nhất (LSB), mỗi ngõ vào dữ liệu Ik của IC 74151 điều khiển đúng 1 cặp minterm liên tiếp (m_{2k} ứng với d=0, m_{2k+1} ứng với d=1).`,
              steps: [
                `Bước 1 — Kiểm tra Enable: E' = 0 (tích cực mức thấp) ⇒ MUX hoạt động bình thường, ngõ ra Z = I_{abc}.`,
                `Bước 2 — Quy đổi từng cặp I0..I3: ${pairLines.slice(0, 4).join(' • ')}.`,
                `Bước 3 — Quy đổi từng cặp I4..I7: ${pairLines.slice(4).join(' • ')}.`,
                `Bước 4 — Gom toàn bộ minterm theo thứ tự tăng dần ⇒ Z(a,b,c,d) = ${msStr}.`
              ],
              tip: `Mẹo 3 giây nhìn hình 74151: Nhớ bảng tra 4 ký hiệu — 0 = bỏ; 1 = lấy CẢ HAI (chẵn & lẻ); d' = lấy CHẴN (2k); d = lấy LẺ (2k+1). Quét nhanh I0 (cặp 0,1) và I7 (cặp 14,15) là loại gần hết đáp án nhiễu!`,
              distractors: `• Bẫy hay sai nhất là đảo ngược d với d' (quên rằng d=0 là số chẵn ứng với d', còn d=1 là số lẻ ứng với d).`
            }
          };
        } else {
          const flipOne = () => {
            const c = ins.slice();
            const idx = randInt(0, 7);
            c[idx] = pick(pool.filter((x) => x !== copyOr(c[idx])));
            return 'I7..I0 = ' + c.reverse().join(' ');
          };
          function copyOr(v) { return v; }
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
              core: `Để thiết kế hàm 4 biến bằng MUX 8-to-1 (IC 74151) có S2S1S0 = abc, ta chia 16 minterm thành 8 cặp (2k, 2k+1) tương ứng với I0..I7 rồi so sánh từng cặp với biến d.`,
              steps: [
                `Bước 1 — Chia cặp I0..I3: ${ins.slice(0, 4).map((v, k) => `I${k}(${2 * k},${2 * k + 1})→${v}`).join(' | ')}.`,
                `Bước 2 — Chia cặp I4..I7: ${ins.slice(4).map((v, idx) => `I${idx + 4}(${2 * (idx + 4)},${2 * (idx + 4) + 1})→${v}`).join(' | ')}.`,
                `Bước 3 — Kiểm tra kỹ thứ tự đề hỏi là từ I7 XUỐNG I0 (không phải I0 lên I7!): I7..I0 = ${i7to0}.`
              ],
              tip: `Mẹo 3 giây: Xét ngay cặp lớn nhất (14, 15) để biết I7 = ${ins[7]} và cặp nhỏ nhất (0, 1) để biết I0 = ${ins[0]} → soi đầu & đuôi của 4 đáp án là chốt ngay!`,
              distractors: `• Bẫy kinh điển: viết ngược thành I0..I7 (${ins.join(' ')}) thay vì I7..I0 (${i7to0}), hoặc nhầm giữa d (có lẻ) và d' (có chẵn).`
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
        const fClk = mod * mult;
        const askDuty = Math.random() < 0.5;
        const nBits = mod === 6 ? 3 : 4;
        const bitIdx = mod === 6 ? 2 : pick([2, 3]);
        const bitName = mod === 6 ? 'Q2 (MSB)' : (bitIdx === 3 ? 'Qd (MSB)' : 'Qc');

        const highStates = [];
        const lowStates = [];
        for (let s = 0; s < mod; s++) {
          if ((s >> bitIdx) & 1) highStates.push(`${s}(${toBin(s, nBits)})`);
          else lowStates.push(s);
        }
        const highs = highStates.length;
        const dutyPct = (highs / mod) * 100;
        const dutyStr = Number.isInteger(dutyPct) ? `${dutyPct}%` : `${dutyPct.toFixed(1)}%`;

        if (!askDuty) {
          const fOut = fClk / mod;
          const fullDiv = 1 << (bitIdx + 1);
          const correct = `${fOut} kHz`;
          const packed = packOptions(correct, [
            `${(fClk / fullDiv).toFixed(1).replace(/\.0$/, '')} kHz`,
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
              core: `Bộ đếm MOD-${mod} đếm tuần hoàn đúng ${mod} trạng thái (0 → ${mod - 1}) rồi tự reset về 0. Do đó chu kỳ lặp lại toàn bộ dạng sóng của ${bitName} dài đúng bằng ${mod} chu kỳ clock.`,
              steps: [
                `Bước 1 — Liệt kê trạng thái trong 1 chu kỳ MOD-${mod}: 0, 1, ..., ${mod - 1} (tổng ${mod} xung clock).`,
                `Bước 2 — Kiểm tra các trạng thái mà ${bitName} = 1: gồm ${highs} trạng thái liên tiếp là ${highStates.join(', ')} (tạo thành đúng 1 xung dương duy nhất trong cả chu kỳ ${mod} xung).`,
                `Bước 3 — Tính tần số ngõ ra: f(${bitName}) = f_CLK / MOD = ${fClk} kHz / ${mod} = ${fOut} kHz.`
              ],
              tip: `Mẹo 3 giây cho bộ đếm cắt ngọn (MOD-6, MOD-10, MOD-12): Miễn là bit hỏi chỉ lên mức 1 thành 1 khối duy nhất (MSB luôn thỏa, và Qc của MOD-10/12 cũng chỉ có 1 khối ở 4..7!), tần số LUÔN bằng f_CLK / MOD — không bao giờ chia cho 2^k!`,
              distractors: `• ${(fClk / fullDiv).toFixed(1).replace(/\.0$/, '')} kHz là bẫy chia theo công thức bộ đếm đầy đủ f_CLK / ${fullDiv} (quên rằng bộ đếm bị cắt reset sớm tại ${mod}!).`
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
              core: `Duty Cycle (hệ số lấp đầy) của một ngõ ra bằng tỷ lệ thời gian ở mức cao (HIGH = 1) trên tổng thời gian 1 chu kỳ đếm (MOD = ${mod}).`,
              steps: [
                `Bước 1 — Tổng số trạng thái trong 1 chu kỳ đếm (0 đến ${mod - 1}): MOD = ${mod} trạng thái.`,
                `Bước 2 — Đếm các trạng thái có bit ${bitName} = 1 (trọng số ${1 << bitIdx}): gồm ${highStates.join(', ')} ⇒ có đúng ${highs} trạng thái mức HIGH.`,
                `Bước 3 — Tính Duty Cycle = (Số trạng thái HIGH / MOD) × 100% = (${highs} / ${mod}) × 100% = ${dutyStr}.`
              ],
              tip: `Mẹo 3 giây nhớ các bộ đếm tủ HCMUT: MOD-10 (BCD) → Qd = 2/10 = 20%, Qc = 4/10 = 40%; MOD-6 → Q2 = 2/6 = 33.3%; MOD-12 → Qd = 4/12 = 33.3%, Qc = 4/12 = 33.3%. Chỉ có bộ đếm lũy thừa của 2 (MOD-4, 8, 16) mới cho MSB đối xứng 50%!`,
              distractors: `• Bẫy 50% cực phổ biến vì học sinh tưởng sóng vuông bộ đếm lúc nào cũng đối xứng 50% (chỉ đúng khi số trạng thái = 1 bằng đúng nửa MOD).`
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
          const k = pick([4, 5, 6]);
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
              core: `So sánh số Flip-Flop tối thiểu cho cùng hệ số chia MOD-${mod}: Bộ đếm nhị phân đạt tối đa 2^N trạng thái, còn Johnson counter (Twisted Ring) chỉ đạt 2N trạng thái.`,
              steps: [
                `Bước 1 — Số Flip-Flop của Binary Counter MOD-${mod}: N_bin = ⌈log₂(${mod})⌉ = ${binFF} FF (vì 2^${binFF} = ${mod}).`,
                `Bước 2 — Số Flip-Flop của Johnson Counter MOD-${mod}: vì MOD = 2 × N_john ⇒ N_john = ${mod} / 2 = ${johnFF} FF.`,
                `Bước 3 — Đề hỏi dùng THÊM (EXTRA) bao nhiêu FF: N_extra = N_john − N_bin = ${johnFF} − ${binFF} = ${extra} FF.`
              ],
              tip: `Mẹo 3 giây: Đọc kỹ chữ "EXTRA" (thêm)! Công thức nhanh: Extra = (MOD / 2) − ⌈log₂(MOD)⌉. Ngoài ra nhớ luôn bộ 3: Binary = log₂(M), Johnson = M/2, Ring = M.`,
              distractors: `• ${johnFF} là bẫy chọn tổng số FF của Johnson mà quên trừ đi ${binFF} FF của Binary!\n• ${mod - binFF} là bẫy nhầm Johnson sang Ring Counter (MOD = N).`
            }
          };
        } else {
          const seq = ['0000', '1000', '1100', '1110', '1111', '0111', '0011', '0001'];
          const startIdx = randInt(0, 7);
          const stepsCount = randInt(2, 5);
          const endIdx = (startIdx + stepsCount) % 8;
          const revIdx = (startIdx - stepsCount + 16) % 8;
          const correct = seq[endIdx];
          const packed = packOptions(correct, [
            seq[(endIdx + 1) % 8],
            seq[(endIdx + 7) % 8],
            seq[revIdx],
            seq[(endIdx + 2) % 8]
          ]);

          const pulseTrace = [];
          for (let s = 1; s <= stepsCount; s++) {
            const prev = seq[(startIdx + s - 1) % 8];
            const curr = seq[(startIdx + s) % 8];
            const q0 = prev[3];
            const invQ0 = q0 === '0' ? '1' : '0';
            pulseTrace.push(`Xung n+${s}: từ ${prev} có Q0=${q0} ⇒ nạp Q0'=${invQ0} vào Q3, dịch 3 bit đầu "${prev.slice(0, 3)}" sang phải ⇒ ${curr}.`);
          }

          return {
            genId: 'shift_johnson',
            lo: 'L.O.2.2',
            badge: '4-bit Johnson Stepping',
            stem: `At clock pulse n, a 4-bit Johnson counter (Q3Q2Q1Q0, with Q0 as last FF feeding Q0' back to D3) is at state ${seq[startIdx]}. What is Q3Q2Q1Q0 at pulse n + ${stepsCount}?`,
            options: packed.options,
            answer: packed.answer,
            diagram: 'johnson_4bit',
            exp: {
              core: `Johnson Counter 4-bit là thanh ghi dịch vòng hồi tiếp đảo (Q0' → D3), tạo chu kỳ đúng 2×4 = 8 trạng thái. Mỗi xung clock, toàn bộ bit dịch sang PHẢI 1 vị trí và bit đầu trái Q3 nhận giá trị đảo của Q0.`,
              steps: [
                `Trạng thái ban đầu (xung n): Q3Q2Q1Q0 = ${seq[startIdx]}.`,
                ...pulseTrace,
                `Kết luận: sau ${stepsCount} xung clock (tại n + ${stepsCount}), trạng thái là ${correct}.`
              ],
              tip: `Mẹo dịch Johnson trong 3 giây: Lấy bit CUỐI cùng (Q0), đảo ngược nó rồi đẩy lên ĐẦU trái, đồng thời bỏ bit cuối cũ! (Ví dụ: nếu đang có 1 đi vào thì cứ đẩy dần 1 từ trái qua phải cho tới 1111, rồi lại đẩy dần 0 vào cho tới 0000).`,
              distractors: `• ${seq[revIdx]} là bẫy dịch NGƯỢC chiều (dịch trái thay vì dịch phải).\n• ${seq[(endIdx + 1) % 8]} và ${seq[(endIdx + 7) % 8]} là bẫy đếm lệch ±1 xung clock.`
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
        const table = [
          [1, 1, 1, 1, 1, 1, 0], // 0
          [0, 1, 1, 0, 0, 0, 0], // 1
          [1, 1, 0, 1, 1, 0, 1], // 2
          [1, 1, 1, 1, 0, 0, 1], // 3
          [0, 1, 1, 0, 0, 1, 1], // 4
          [1, 0, 1, 1, 0, 1, 1], // 5
          [0, 0, 1, 1, 1, 1, 1], // 6
          [1, 1, 1, 0, 0, 0, 0], // 7
          [1, 1, 1, 1, 1, 1, 1], // 8
          [1, 1, 1, 0, 0, 1, 1]  // 9
        ];
        const digit = pick([0, 1, 2, 3, 4, 5, 7, 8]);
        const hi = table[digit];
        const segLetters = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
        const loBits = hi.map((b) => 1 - b);
        const loStr = loBits.join('');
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
        const onNames = segLetters.filter((_, i) => hi[i]).join(', ');
        const offNames = segLetters.filter((_, i) => !hi[i]).join(', ') || 'không có (tất cả đều sáng)';
        const detailMap = segLetters.map((s, i) => `${s}'=${loBits[i]}(${hi[i] ? 'Sáng' : 'Tắt'})`).join(' • ');

        return {
          genId: 'seg7_7447',
          lo: 'L.O.2.1',
          badge: `IC 7447 — Digit ${digit}`,
          stem: `How is the decimal digit ${digit} indicated on the active-LOW outputs (a'b'c'd'e'f'g') of a 7447 BCD-to-7-segment decoder?`,
          options: packed.options,
          answer: packed.answer,
          diagram: { type: '7seg', bits: hi, caption: `Digit ${digit} — Segments ${onNames} ON` },
          exp: {
            core: `IC 7447 là bộ giải mã BCD sang LED 7 đoạn loại Common-Anode (cực dương chung) với 7 ngõ ra tích cực MỨC THẤP (Active-LOW): mức 0 = đoạn SÁNG, mức 1 = đoạn TẮT.`,
            steps: [
              `Bước 1 — Nhìn sơ đồ chữ số ${digit}: các đoạn SÁNG là {${onNames}}; các đoạn TẮT là {${offNames}}.`,
              `Bước 2 — Quy đổi theo quy tắc Active-LOW của 7447 (Sáng → 0, Tắt → 1): ${detailMap}.`,
              `Bước 3 — Ghép đủ 7 bit theo thứ tự a'b'c'd'e'f'g' ⇒ ${loStr}.`
            ],
            tip: `Mẹo 3 giây không bao giờ nhầm 7447 vs 7448: Nhớ câu "47 kéo thấp (0 sáng — Common Anode), 48 đẩy cao (1 sáng — Common Cathode)". Với số ${digit}, có ${hi.filter(Boolean).length} đoạn sáng ⇒ đáp án đúng PHẢI chứa đúng ${hi.filter(Boolean).length} số 0!`,
            distractors: `• ${hiStr} là bẫy Active-HIGH (của IC 7448) — đảo ngược hoàn toàn 0 và 1!\n• ${other1} và ${other2} tương ứng với các chữ số khác (${(digit + 3) % 10} và ${(digit + 5) % 10}).`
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
              core: `Đề thi CO1023 thường vẽ khối hộp chỉ ghi mã số "${target.code}" mà không ghi tên chức năng — bạn cần thuộc ngay họ, chân điều khiển và kiểu kích của nó.`,
              steps: [
                `Tên đầy đủ: IC ${target.code} — ${target.name} (Nhóm: ${target.family}).`,
                `Chân & Cấu trúc nhận diện trên sơ đồ: ${target.pins}.`,
                `Mức tích cực: ${target.active} | Kích xung: ${target.trigger}.`
              ],
              tip: `Mẹo ghi nhớ đi thi: ${target.examTip}`,
              distractors: `Phân biệt nhanh các mã nhiễu còn lại:\n${others.map((o) => `• IC ${o.code}: ${o.name}`).join('\n')}`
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
              core: `Đối chiếu mô tả chức năng và sơ đồ chân (${target.pins}) cho thấy đây chính là IC ${target.code} thuộc họ ${target.family}.`,
              steps: [
                `Mã IC chính xác: ${target.code} — ${target.name}.`,
                `Đặc điểm nhận diện chân: ${target.pins}.`,
                `Mức tích cực & Kích xung: ${target.active} | ${target.trigger}.`
              ],
              tip: `Mẹo phân biệt nhanh: ${target.examTip}`,
              distractors: `Đối chiếu các mã IC nhiễu:\n${others.map((o) => `• IC ${o.code}: ${o.name}`).join('\n')}`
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
