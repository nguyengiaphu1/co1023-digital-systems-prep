/* ==========================================================================
   CO1023 Digital Systems — Question Bank Part 3 (IDs 99–146)
   Category 5: Decoders, 7447, 7485, Encoders & Bus (26 questions)
   Category 6: Flip-Flops, Sequential Analysis & Waveforms (22 questions)
   ========================================================================== */
(function (global) {
  'use strict';

  const PART3 = [
    // ==================== CATEGORY 5: DECODERS, 7447, 7485, ENCODERS & BUS (99–124) ====================
    {
      id: 99, cat: 5, lo: 'L.O.3.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 23)', isExam2024: true, isTrap: true, isBlindIC: true, pdfFixed: true, diagram: 'comparator_5bit_xnor',
      stem: 'To design a 5-bit unsigned magnitude comparator using minimum hardware, we can use:',
      options: [
        'Single IC 7485 and XNOR gate',
        'Single IC 7485 and XOR gate',
        'Single IC 7485 and AND gate',
        'None of the above'
      ],
      answer: 0,
      exp: {
        core: '⚠️ ĐÃ SỬA KEY PDF (PDF highlight nhầm B: XOR)! Xem bảng chân trị 7485 (MSI Slide 31): khi 4 bit cao bằng nhau (A4..A1 = B4..B1) và chân I(A=B) = 1 thì 7485 BỎ QUA (don\'t care X) hai chân I(A>B) và I(A<B), cho ngay O(A=B) = 1! Do đó với cặp bit thấp nhất (A0, B0), ta chỉ cần nối: I(A>B) = A0, I(A<B) = B0, và I(A=B) = A0 XNOR B0! Kiểm tra đủ 4 trường hợp: (0,0) & (1,1) → I==1 → O==1; (1,0) → I>=1, I<=0, I==0 → O>=1; (0,1) → I>=0, I<=1, I==0 → O<=1! Đáp án A chuẩn 100%!',
        tip: 'Bẫy cực hiểm của IC 7485: A0 = B0 khi và chỉ khi XNOR(A0, B0) = 1! Dùng XOR sẽ ngược hoàn toàn!',
        distractors: 'PDF highlight B (XOR) là SAI vì khi A0=B0 thì XOR=0, làm 7485 rơi vào hàng L,L,L (xuất O>=1, O<=1 cùng lúc!) hoặc H,H,L (xuất 0,0,0)!'
      }
    },
    {
      id: 100, cat: 5, lo: 'L.O.2.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 32)', isExam2024: true, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: 'seg7_digit4',
      stem: 'How is the number four (4) indicated on the outputs of a 7447 BCD-to-seven-segment decoder?',
      options: [
        'a\'b\'c\'d\'e\'f\'g\' = 1001001',
        'a\'b\'c\'d\'e\'f\'g\' = 0110011',
        'a\'b\'c\'d\'e\'f\'g\' = 0110110',
        'a\'b\'c\'d\'e\'f\'g\' = 1001100'
      ],
      answer: 3,
      exp: {
        core: 'IC 7447 là bộ giải mã BCD sang LED 7 đoạn có ngõ ra TÍCH CỰC MỨC THẤP (0 = SÁNG, 1 = TẮT, lái LED Common-Anode). Chữ số 4 cần bật 4 đoạn: b, c, f, g (các đoạn a, d, e tắt). Do đó: a\'=1, b\'=0, c\'=0, d\'=1, e\'=1, f\'=0, g\'=0 ⇒ 1001100 (Đáp án D)!',
        tip: '7447 = Common-Anode = Active-LOW (0 là Sáng!). Số 4 tắt 3 đoạn a, d, e ⇒ vị trí 1, 4, 5 bằng 1 → 1001100!',
        distractors: 'B (0110011) là dạng Active-HIGH (IC 7448 — Common-Cathode), bẫy kinh điển nếu quên 7447 tích cực thấp!'
      }
    },
    {
      id: 101, cat: 5, lo: 'L.O.3.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 35)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Use only 2-to-4 decoders (with an Enable input) to design a 4-to-16 decoder. How many 2-to-4 decoders are required?',
      options: ['4', '5', '6', '7'],
      answer: 1,
      exp: {
        core: 'Tầng 1 dùng 1 decoder 2-to-4 giải mã 2 bit cao (A3, A2) thành 4 tín hiệu cho phép (Enable) nối vào 4 decoder 2-to-4 ở tầng 2 (nhận chung 2 bit thấp A1, A0). Tổng cộng: 1 + 4 = 5 decoder!',
        tip: 'Cây decoder k-tầng: 4-to-16 từ 2-to-4 = 1 + 4 = 5; 6-to-64 từ 2-to-4 = 1 + 4 + 16 = 21!',
        distractors: '4 decoder chỉ tạo được 16 ngõ ra nhưng thiếu 1 decoder chọn tầng nào được bật.'
      }
    },
    {
      id: 102, cat: 5, lo: 'L.O.2.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 43)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q43_dec38',
      stem: 'In the 3-to-8 decoder circuit shown (WARNING: S2 = x\', S1 = y, S0 = z; OR gate S takes decoder outputs 1, 2, 4, 7), determine the minterm expression of S(x, y, z):',
      options: [
        'S(x,y,z) = ∑m(1, 2, 4, 7)',
        'S(x,y,z) = ∑m(0, 1, 5, 6)',
        'S(x,y,z) = ∑m(0, 3, 5, 6)',
        'S(x,y,z) = ∑m(2, 3, 4, 7)'
      ],
      answer: 2,
      exp: {
        core: 'CẨN THẬN NGÕ VÀO S2 = x\' (nghịch đảo của x)! Mọi chỉ số ngõ ra decoder k = 4·x\' + 2·y + z tương ứng với chỉ số minterm thực tế của (x, y, z) bằng cách lật bit MSB (cộng/trừ 4: 0↔4, 1↔5, 2↔6, 3↔7)! Cụ thể các chân nối vào S là {1, 2, 4, 7}: • 1 (001) → x\'=0 (x=1), y=0, z=1 → 101 = m(5) • 2 (010) → 110 = m(6) • 4 (100) → 000 = m(0) • 7 (111) → 011 = m(3). Vậy S(x,y,z) = ∑m(0, 3, 5, 6) ⇒ Đáp án C!',
        tip: 'Mẹo 3 giây khi S2 = x\': Lật bit MSB của từng số trong ngoặc (số < 4 thì +4; số ≥ 4 thì −4): {1, 2, 4, 7} → {5, 6, 0, 3} = {0, 3, 5, 6}!',
        distractors: 'Option A (1, 2, 4, 7) là bẫy cực hiểm cho bạn nào không nhìn thấy dấu gạch ngang trên x̄!'
      }
    },
    {
      id: 103, cat: 5, lo: 'L.O.2.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 44)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q43_dec38',
      stem: 'In the same 3-to-8 decoder circuit (S2 = x\', S1 = y, S0 = z; OR gate C takes decoder outputs 3, 5, 6, 7), determine the minterm expression of C(x, y, z):',
      options: [
        'C(x,y,z) = ∑m(3, 5, 6, 7)',
        'C(x,y,z) = ∑m(1, 2, 3, 7)',
        'C(x,y,z) = ∑m(2, 4, 6, 7)',
        'None of the above'
      ],
      answer: 1,
      exp: {
        core: 'Áp dụng ngay mẹo lật bit MSB (cộng/trừ 4) cho tập {3, 5, 6, 7}: • 3 → 3 + 4 = 7 • 5 → 5 − 4 = 1 • 6 → 6 − 4 = 2 • 7 → 7 − 4 = 3. Vậy C(x, y, z) = ∑m(1, 2, 3, 7) ⇒ Đáp án B!',
        tip: 'Lật MSB của {3, 5, 6, 7} trong 2 giây: 3→7, 5→1, 6→2, 7→3 ⇒ ∑m(1, 2, 3, 7)!',
        distractors: 'Option A (3, 5, 6, 7) là bẫy quên S2 = x\'.'
      }
    },
    {
      id: 104, cat: 5, lo: 'L.O.2.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 45)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q43_dec38',
      stem: 'Based on S(x,y,z) = ∑m(0,3,5,6) and C(x,y,z) = ∑m(1,2,3,7), the 3-to-8 decoder circuit above is equivalent to:',
      options: ['Demultiplexer', 'Comparator', 'Full Adder', 'None of the above'],
      answer: 3,
      exp: {
        core: 'Full Adder chuẩn cần S = ∑m(1,2,4,7) và Cout = ∑m(3,5,6,7). Full Subtractor chuẩn cần D = ∑m(1,2,4,7) và Bout = ∑m(1,2,3,7). Mạch này có C = Bout của Full Subtractor NHƯNG S = ∑m(0,3,5,6) = (x⊕y⊕z)\' (nghịch đảo của D/Sum!). Vậy mạch KHÔNG phải Full Adder, Demultiplexer hay Comparator ⇒ Chọn D (None of the above)!',
        tip: 'Chỉ cần thấy S2 = x\' đã phá hỏng tính chất Full Adder rồi ⇒ khoanh ngay None of the above!',
        distractors: 'Option C (Full Adder) là bẫy nếu bạn không phát hiện S2 = x\' ở Câu 43–44!'
      }
    },
    {
      id: 105, cat: 5, lo: 'L.O.2.1', source: 'Final Review 2026 — Slide 8a–8b', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: 'comparator_74hc85_8bit',
      stem: 'To compare two unsigned 8-bit numbers A7..A0 and B7..B0 using 74HC85 ICs, how many ICs are needed and what must the cascade inputs (I_A>B, I_A<B, I_A=B) of the LOW-order 74HC85 be tied to?',
      options: [
        '2 ICs; low-order cascade inputs tied to (0, 0, 1)',
        '2 ICs; low-order cascade inputs tied to (1, 1, 0)',
        '2 ICs; high-order cascade inputs tied to (0, 0, 1)',
        '4 ICs; low-order cascade inputs tied to (0, 0, 0)'
      ],
      answer: 0,
      exp: {
        core: 'Mỗi 74HC85 so sánh 4 bit ⇒ 8 bit cần 2 IC: IC thấp so sánh A3..A0 với B3..B0, ngõ ra của nó nối vào ngõ vào tầng (cascade inputs) của IC cao (so sánh A7..A4 với B7..B4). Tầng thấp nhất (không có bit nào nhỏ hơn nữa) phải được nối mặc định là "đang bằng nhau": I(A>B) = 0, I(A<B) = 0, I(A=B) = 1!',
        tip: '74HC85 tầng thấp nhất luôn nối (A>B = 0, A<B = 0, A=B = 1) — tức chỉ bật duy nhất chân bằng (=) lên +5V!',
        distractors: 'C nối nhầm cascade vào tầng cao; D nối (0,0,0) khiến khi A=B cả O> và O< cùng lên 1!'
      }
    },
    {
      id: 106, cat: 5, lo: 'L.O.2.1', source: 'Final Review 2026 — Slide 8c', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: 'comparator_74hc85_8bit',
      stem: 'In the 8-bit 74HC85 comparator, let outputs be (G, E, L) = (A>B, A=B, A<B). What is (G, E, L) when A = 01101110₂ and B = 01110010₂?',
      options: ['(0, 0, 1)', '(1, 0, 0)', '(0, 1, 0)', '(1, 0, 1)'],
      answer: 0,
      exp: {
        core: 'So sánh nibble cao trước: A_high = 0110 (6), B_high = 0111 (7). Vì 6 < 7 nên A < B bất kể nibble thấp thế nào (A_low = 1110 > B_low = 0010 bị bỏ qua!). Do đó G=0, E=0, L=1 ⇒ (0, 0, 1).',
        tip: 'Nibble cao quyết định tuyệt đối kết quả, trừ khi 2 nibble cao BẰNG NHAU thì mới nhìn vào tín hiệu cascade từ nibble thấp!',
        distractors: 'B (1,0,0) là sai nếu chỉ nhìn nibble thấp (1110 > 0010).'
      }
    },
    {
      id: 107, cat: 5, lo: 'L.O.2.1', source: 'MSI Slides — Slide 5 (Cascaded 74ALS138 5-to-32)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'Four 74ALS138 chips (Z1 for O0\'–O7\', Z2 for O8\'–O15\', Z3 for O16\'–O23\', Z4 for O24\'–O31\') form a 5-to-32 decoder with address A4A3A2A1A0. Which single output is activated (LOW) for A4A3A2A1A0 = 01101₂?',
      options: ['O13\' on chip Z2', 'O5\' on chip Z1', 'O21\' on chip Z3', 'O11\' on chip Z2'],
      answer: 0,
      exp: {
        core: '01101₂ = 8 + 4 + 1 = 13! Trong đó 2 bit cao A4A3 = 01 (chọn chip thứ 2 = Z2 quản lý nhóm 8..15), và 3 bit thấp A2A1A0 = 101 (chân số 5 của Z2, tức 8 + 5 = O13\')!',
        tip: 'Đổi thẳng 01101₂ sang thập phân = 13 ⇒ O13\' (nằm trong dải 8..15 của Z2)!',
        distractors: 'B chỉ nhìn 3 bit thấp (101 = 5); C đổi sai nhị phân.'
      }
    },
    {
      id: 108, cat: 5, lo: 'L.O.2.1', source: 'MSI Slides — Slide 6–7 (IC 7442)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'What happens on the outputs (O0\'–O9\') of a 7442 (74LS42) BCD-to-decimal decoder when an invalid BCD input DCBA = 1100₂ (decimal 12) is applied?',
      options: [
        'All ten outputs O0\'–O9\' remain HIGH (1) — none is activated',
        'Output O2\' goes LOW (0)',
        'All ten outputs go LOW (0)',
        'The chip enters High-Impedance (Hi-Z) mode'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 7 (MSI Circuits): IC 7442 có 10 ngõ ra tích cực thấp và KHÔNG có chân Enable. Với 6 mã BCD không hợp lệ (1010..1111 = 10..15), không có cổng NAND nội nào được kích hoạt nên TẤT CẢ 10 ngõ ra đều ở mức HIGH (1)!',
        tip: '7442 nhận mã > 9 ⇒ "None active" ⇒ tất cả O0\'..O9\' = 1.',
        distractors: 'B sai vì 7442 giải mã đủ cả 4 bit (không wrap-around về 2).'
      }
    },
    {
      id: 109, cat: 5, lo: 'L.O.2.1', source: 'MSI Slides — Slide 12 (Common-Anode vs Cathode)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'Which 7-segment LED display configuration requires a BCD-to-7-segment decoder/driver with active-LOW outputs (such as the 7446 or 7447)?',
      options: [
        'Common-Anode display (all anodes tied to +Vcc)',
        'Common-Cathode display (all cathodes tied to GND)',
        'Liquid-Crystal Display (LCD)',
        'Both Common-Anode and Common-Cathode displays'
      ],
      answer: 0,
      exp: {
        core: 'Trong LED 7 đoạn Common-Anode, tất cả cực dương (Anode) nối chung lên +Vcc. Để dòng điện chạy qua làm sáng 1 đoạn LED, cực âm (Cathode) phải được kéo xuống mức THẤP (0V) ⇒ cần IC ngõ ra active-LOW như 7447 / 7446!',
        tip: 'Common-Anode (+Vcc) → cần mức 0 để sáng → IC 7447 (active-LOW). Common-Cathode (GND) → cần mức 1 để sáng → IC 7448 (active-HIGH).',
        distractors: 'Common-Cathode phải dùng IC active-HIGH (7448).'
      }
    },
    {
      id: 110, cat: 5, lo: 'L.O.2.1', source: 'MSI Slides — Slide 16 (74147 Priority Encoder)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'On a 74LS147 Decimal-to-BCD Priority Encoder, inputs A3\' = 0 and A7\' = 0 simultaneously while all other inputs are HIGH (1). What is the 4-bit output O3\'O2\'O1\'O0\'?',
      options: ['1000', '0111', '1100', '0011'],
      answer: 0,
      exp: {
        core: 'IC 74147 có 2 điểm đặc biệt bắt buộc nhớ (Slide 16 MSI): (1) Ưu tiên số LỚN NHẤT: giữa A3\'=0 và A7\'=0 thì 7 thắng! (2) Ngõ ra là mã BCD ĐẢO (Inverted BCD)! Mã BCD của 7 là 0111 ⇒ đảo từng bit ra 1000! Vậy O3\'O2\'O1\'O0\' = 1000!',
        tip: '74147 = Priority (số lớn thắng) + Inverted BCD (đảo ngược 4 bit kết quả)! Số 7 (0111) → đảo thành 1000!',
        distractors: '0111 quên đảo bit ngõ ra; 1100 chọn nhầm số 3 (đảo của 0011); 0011 chọn nhầm 3 và quên đảo.'
      }
    },
    {
      id: 111, cat: 5, lo: 'L.O.2.1', source: 'MSI Slides — Slide 16 (74147 Idle State)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'On a 74147 Decimal-to-BCD Priority Encoder, why are there only NINE inputs (A1\' through A9\') instead of ten, and what is the output when all nine inputs are HIGH (1)?',
      options: [
        'Digit 0 is implied when no input is active; output O3\'O2\'O1\'O0\' = 1111 (inverted BCD of 0000)',
        'Digit 9 is omitted; output = 0000',
        'Digit 0 is implied; output = 0000',
        'All outputs enter Hi-Z state'
      ],
      answer: 0,
      exp: {
        core: 'Khi không có phím nào từ 1..9 được nhấn (tất cả A1\'..A9\' = 1), IC 74147 tự hiểu là số 0 (0000) và xuất mã BCD đảo của 0000 là 1111!',
        tip: '74147 chỉ có 9 chân vào (A1\'..A9\'): tất cả = 1 ⇒ xuất 1111 (đảo của 0).',
        distractors: 'C quên rằng ngõ ra của 74147 là active-LOW (inverted BCD).'
      }
    },
    {
      id: 112, cat: 5, lo: 'L.O.2.1', source: 'Exercise 2 — Q19 & Q20 (Decoder/Encoder Sizing)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'How many inputs and outputs does a binary decoder have if it accepts 128 different input combinations?',
      options: [
        '7 inputs and 128 outputs',
        '8 inputs and 128 outputs',
        '128 inputs and 7 outputs',
        '7 inputs and 14 outputs'
      ],
      answer: 0,
      exp: {
        core: 'Decoder nhận N bit nhị phân vào và kích hoạt 1 trong 2ᴺ ngõ ra. Vì 2⁷ = 128 ⇒ có 7 ngõ vào và 128 ngõ ra!',
        tip: 'Decoder: N → 2ᴺ (ít → nhiều). Encoder: 2ᴺ → N (nhiều → ít).',
        distractors: 'C (128 inputs, 7 outputs) là một ENCODER, không phải Decoder!'
      }
    },
    {
      id: 113, cat: 5, lo: 'L.O.2.1', source: 'MSI Slides — Slide 34–36 (BCD-to-Binary Converter)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In a two-digit BCD-to-binary converter (decimal 00 to 99), what are the decimal weights of the 4 bits (D1 C1 B1 A1) of the tens BCD digit, and how many binary output bits are needed?',
      options: [
        'Weights 80, 40, 20, 10; 7 binary output bits (b6..b0)',
        'Weights 8, 4, 2, 1; 8 binary output bits',
        'Weights 64, 32, 16, 8; 7 binary output bits',
        'Weights 80, 40, 20, 10; 6 binary output bits'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 34–35 (MSI Circuits): Chữ số hàng chục có trọng số 10×(8,4,2,1) = 80, 40, 20, 10. Giá trị tối đa của 2 chữ số BCD là 99, mà 2⁶ = 64 < 99 < 128 = 2⁷ ⇒ cần đúng 7 bit nhị phân (b6..b0)!',
        tip: '99₁₀ = 1100011₂ (7 bit). Chữ số hàng chục BCD có trọng số 80-40-20-10.',
        distractors: '6 bit chỉ biểu diễn tối đa 63 (không đủ cho 99).'
      }
    },
    {
      id: 114, cat: 5, lo: 'L.O.2.1', source: 'MSI Slides — Slide 38 (Tri-State Buffer)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'What is the output state of an active-HIGH tri-state buffer when Enable = 0 and Input = 1?',
      options: [
        'High-Impedance (Hi-Z / Disconnected)',
        'Logic 0 (LOW)',
        'Logic 1 (HIGH)',
        'Inverted Input (0)'
      ],
      answer: 0,
      exp: {
        core: 'Khi chân Enable ở mức không tích cực (0 đối với active-HIGH), bộ đệm 3 trạng thái ngắt kết nối hoàn toàn khỏi đường dây — gọi là trạng thái trở kháng cao (High-Impedance / Hi-Z / floating), không kéo đường dây lên 1 cũng không kéo xuống 0.',
        tip: 'Tri-state có 3 trạng thái: 0, 1, và Hi-Z (cách ly khỏi bus).',
        distractors: 'Logic 0 vẫn kéo dây xuống GND nên sẽ gây chập nếu thiết bị khác xuất 1 lên bus!'
      }
    },
    {
      id: 115, cat: 5, lo: 'L.O.2.2', source: 'MSI Slides — Slide 42 (74HC173 Data Bus Transfer)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: 'bus_74als173',
      stem: 'Three 74HC173 tri-state registers (A, B, C) share a common 4-bit data bus. What exact control levels and clock action transfer [A] → [C]?',
      options: [
        'OE_A\' = 0, OE_B\' = OE_C\' = 1; IE_C\' = 0, IE_A\' = IE_B\' = 1; then apply one PGT clock pulse',
        'OE_C\' = 0, OE_A\' = OE_B\' = 1; IE_A\' = 0, IE_B\' = IE_C\' = 1; then apply one PGT clock pulse',
        'OE_A\' = 1, OE_B\' = OE_C\' = 0; IE_C\' = 1, IE_A\' = IE_B\' = 0; then apply one PGT clock pulse',
        'OE_A\' = 0, OE_C\' = 0; IE_C\' = 0; no clock pulse required'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 42 (MSI Circuits): Trên 74HC173, cả IE\' và OE\' đều tích cực MỨC THẤP (0) và chốt dữ liệu ở cạnh lên (PGT) CP. Để truyền [A] → [C]: (1) Chỉ A xuất lên bus: OE_A\' = 0, OE_B\' = OE_C\' = 1; (2) Chỉ C nhận từ bus: IE_C\' = 0, IE_A\' = IE_B\' = 1; (3) Cấp 1 xung cạnh lên (PGT) Clock!',
        tip: 'Mẹo nhớ chuyển [Nguồn] → [Đích]: Nguồn mở OE\' = 0; Đích mở IE\' = 0; tất cả còn lại = 1; cuối cùng kích 1 cạnh lên CLK!',
        distractors: 'B chuyển ngược [C] → [A]; C nhầm tích cực cao; D mở cả OE_A\' và OE_C\' gây chập bus!'
      }
    },
    {
      id: 116, cat: 5, lo: 'L.O.2.2', source: 'MSI Slides — Slide 39 (74ALS173 Reset)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'On a 74ALS173 / 74HC173 4-bit tri-state register, what is the active level of its Master Reset (MR) pin, and is it synchronous or asynchronous?',
      options: [
        'Active-HIGH, Asynchronous',
        'Active-LOW, Asynchronous',
        'Active-HIGH, Synchronous',
        'Active-LOW, Synchronous'
      ],
      answer: 0,
      exp: {
        core: 'Xem bảng chân trị Slide 39–40 (MSI Circuits): Chân MR của 74ALS173 KHÔNG có bong bóng đảo (tích cực MỨC CAO = H), và khi MR = H thì Q lập tức về L bất chấp CP = X (bất đồng bộ)!',
        tip: 'Đừng mặc định mọi chân Reset đều active-LOW! Hai IC trong bài học có Reset active-HIGH là: 74ALS173 (MR), 74LS293 (MR1·MR2), và 74193 (MR)!',
        distractors: 'B bẫy người quen tay chọn active-low như 7473/7474/74163.'
      }
    },
    {
      id: 117, cat: 5, lo: 'L.O.2.1', source: 'MSI Slides — Slide 46 (Bundle Notation)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In a simplified digital bus schematic, a single wire drawn with a diagonal slash labeled "/8" denotes:',
      options: [
        'An 8-line (8-bit wide) parallel data bus',
        'A clock frequency divided by 8',
        '8 registers connected in series',
        'An active-LOW 8-input gate'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 46 (Bundle method): Dấu gạch chéo kèm số "/8" trên một đường vẽ duy nhất biểu diễn tuyến bus song song gồm 8 dây (8 bit) để sơ đồ gọn gàng hơn.',
        tip: '"/N" hoặc "[N]" trong sơ đồ bus = độ rộng N dây song song.',
        distractors: 'B là chia tần số, không phải ký hiệu bus.'
      }
    },
    {
      id: 118, cat: 5, lo: 'L.O.2.1', source: 'MSI Slides — Slide 47 (Bidirectional Busing)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'What are the two main benefits of using bidirectional I/O registers connected to a data bus (connecting inputs and outputs internally)?',
      options: [
        'Reduces the number of IC pins and reduces the number of external connections to the bus',
        'Allows two devices to drive opposite logic levels onto the bus simultaneously',
        'Eliminates the need for a clock signal',
        'Converts serial data into BCD automatically'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 47 (Bidirectional Busing): Nối chung đường vào và ra bên trong chip giúp giảm một nửa số chân IC (I/O0..I/O3 thay vì D0..D3 + O0..O3) và giảm một nửa số đường nối ra bus.',
        tip: 'Bidirectional I/O = giảm chân IC + giảm số dây nối bus.',
        distractors: 'B hoàn toàn sai — tuyệt đối không được để 2 thiết bị cùng lái bus!'
      }
    },
    {
      id: 119, cat: 5, lo: 'L.O.2.1', source: '7447 BCD-to-7-Segment Practice (Digit 7)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: { type: '7seg', bits: [1, 1, 1, 0, 0, 0, 0], caption: 'Digit 7 (segments a, b, c ON)' },
      stem: 'How is the decimal digit seven (7) represented at the active-LOW outputs (a\' b\' c\' d\' e\' f\' g\') of a 7447 BCD-to-7-segment decoder?',
      options: ['0001111', '1110000', '0000111', '0001101'],
      answer: 0,
      exp: {
        core: 'Chữ số 7 chỉ bật 3 đoạn a, b, c (các đoạn d, e, f, g tắt). Vì 7447 tích cực mức THẤP (0 = Sáng, 1 = Tắt) ⇒ a\'b\'c\'d\'e\'f\'g\' = 0001111!',
        tip: 'Số 7 sáng a,b,c (3 bit đầu = 0, 4 bit sau = 1) ⇒ 0001111.',
        distractors: '1110000 là dạng Active-HIGH (7448).'
      }
    },
    {
      id: 120, cat: 5, lo: 'L.O.2.1', source: '7447 BCD-to-7-Segment Practice (Digit 2)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: { type: '7seg', bits: [1, 1, 0, 1, 1, 0, 1], caption: 'Digit 2 (segments a, b, d, e, g ON)' },
      stem: 'What is the output vector a\' b\' c\' d\' e\' f\' g\' of a 7447 decoder when displaying the decimal digit two (2)?',
      options: ['0010010', '1101101', '0000110', '0100100'],
      answer: 0,
      exp: {
        core: 'Chữ số 2 sáng 5 đoạn: a, b, d, e, g và TẮT 2 đoạn: c, f. Với 7447 active-LOW (tắt = 1, sáng = 0) ⇒ vị trí c (thứ 3) và f (thứ 6) bằng 1 ⇒ 0010010!',
        tip: 'Mẹo nhanh: Đếm đoạn TẮT của số 2 là c và f ⇒ chỉ bit thứ 3 và thứ 6 bằng 1 → 0010010!',
        distractors: '1101101 là active-HIGH; 0000110 là số 3; 0100100 là số 5.'
      }
    },
    {
      id: 121, cat: 5, lo: 'L.O.3.1', source: 'Exercise 2 — Q22 (Cascading 74138 to 4-to-16)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'How many 74LS138 (3-to-8 decoder) ICs are needed to build a 4-to-16 active-LOW decoder, and how is the MSB input A3 connected?',
      options: [
        '2 ICs (no extra gates needed!): connect A3 to G2A\' (active-LOW) of the low chip (0–7) and to G1 (active-HIGH) of the high chip (8–15)',
        '2 ICs plus an external inverter required',
        '4 ICs plus a 2-to-4 decoder',
        '3 ICs connected in cascade'
      ],
      answer: 0,
      exp: {
        core: 'Nhờ 74LS138 có sẵn cả chân Enable tích cực CAO (G1) lẫn tích cực THẤP (G2A\', G2B\'), ta KHÔNG CẦN bất kỳ cổng NOT ngoài nào! Chỉ cần 2 IC 74LS138: nối A2,A1,A0 chung; nối A3 vào G2A\' của chip thấp (bật khi A3=0) và nối thẳng A3 vào G1 của chip cao (bật khi A3=1), các chân enable còn lại giữ ở mức tích cực!',
        tip: '74LS138 thiết kế sẵn 1 chân Enable cao + 2 chân Enable thấp chính là để ghép 2 con thành 4-to-16 KHÔNG CẦN CỔNG NOT!',
        distractors: 'B thừa cổng inverter; C là cấu hình 5-to-32.'
      }
    },
    {
      id: 122, cat: 5, lo: 'L.O.2.1', source: 'MSI Slides — Slide 31 (74HC85 Special Cascade Row)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'On a 74HC85 4-bit comparator, suppose A3..A0 = B3..B0 (all 4 bit pairs are equal), and the cascading inputs are accidentally tied to I(A>B) = 0, I(A<B) = 0, I(A=B) = 0. What will the outputs (O_A>B, O_A<B, O_A=B) be?',
      options: ['(1, 1, 0)', '(0, 0, 0)', '(0, 0, 1)', '(1, 0, 0)'],
      answer: 0,
      exp: {
        core: 'Xem 2 dòng đặc biệt cuối bảng chân trị 74HC85 (MSI Slide 31) khi A = B: • (I>=L, I<=L, I==L) ⇒ (O>=H, O<=H, O==L) = (1, 1, 0)! • (I>=H, I<=H, I==L) ⇒ (O>=L, O<=L, O==L) = (0, 0, 0)!',
        tip: 'Hai dòng ngoại lệ của 7485 khi A=B và I==0: cả hai I>,I< cùng 0 → O>,O< cùng 1; cả hai I>,I< cùng 1 → tất cả ngõ ra bằng 0!',
        distractors: 'B là kết quả của trường hợp (I>=1, I<=1, I==0).'
      }
    },
    {
      id: 123, cat: 5, lo: 'L.O.2.1', source: 'MSI Slides — Slide 15 (Octal-to-Binary Encoder)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In a standard active-LOW 8-to-3 octal-to-binary encoder (with active-HIGH outputs O2, O1, O0), why is input A0\' not connected to any of the three internal NAND gates?',
      options: [
        'Because when A0\' is active (or all A1\'–A7\' are HIGH), the desired binary output is 000, which occurs automatically when all three NAND inputs are HIGH',
        'Because octal numbers do not include the digit 0',
        'Because A0\' is connected to the clock input',
        'Because A0\' has the highest priority'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 15 (MSI Circuits): Ba ngõ ra O2, O1, O0 dùng 3 cổng NAND 4 ngõ vào (tương đương OR cho tín hiệu active-LOW). Khi tất cả A1\'..A7\' đều = 1 (nghỉ), cả 3 cổng NAND đều xuất 000 — đúng mã nhị phân của số 0! Do đó A0\' không cần nối vào cổng nào.',
        tip: 'Mã hóa số 0 là 000 nên chân vào 0 luôn dư (không cần nối cổng logic).',
        distractors: 'Đó là encoder không ưu tiên (chỉ 1 ngõ vào LOW tại 1 thời điểm).'
      }
    },
    {
      id: 124, cat: 5, lo: 'L.O.2.1', source: 'MSI Slides — Slide 33 (Digital Thermostat)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'In the digital thermostat application (8-bit 74HC85 comparing current temperature A against desired setpoint B, feeding an active-HIGH NOR S-R latch with CLR = O_A>B and SET = O_A<B), when does the furnace turn ON and when does it turn OFF?',
      options: [
        'Turns ON when A < B (temp below setpoint) and turns OFF when A > B (temp above setpoint); holds state when A = B',
        'Turns ON when A > B and turns OFF when A < B',
        'Toggles continuously whenever A = B',
        'Turns ON only when A = B'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 33 (MSI Circuits): Khi nhiệt độ thực tế A < B ⇒ O(A<B)=1 kích SET=1 bật lò sưởi. Khi A = B ⇒ SET=CLR=0, chốt SR giữ nguyên trạng thái hiện tại. Khi A > B ⇒ O(A>B)=1 kích CLR=1 tắt lò sưởi.',
        tip: 'A < B (lạnh) → SET lò bật; A > B (nóng) → CLR lò tắt; A = B → HOLD.',
        distractors: 'B đảo ngược SET và CLR.'
      }
    },

    // ==================== CATEGORY 6: FLIP-FLOPS, SEQUENTIAL ANALYSIS & WAVEFORMS (125–146) ====================
    {
      id: 125, cat: 6, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 8)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q8_dff_jk',
      stem: 'Analyze the D Flip-Flop circuit with feedback gates shown (D = Y·Q\' + X\'·Q, output Z = Q). This circuit behaves identically to:',
      options: [
        'S-R Flip-flop with inputs X = R and Y = S',
        'S-R Flip-flop with inputs X = S and Y = R',
        'J-K Flip-flop with inputs X = K and Y = J',
        'J-K Flip-flop with inputs X = J and Y = K'
      ],
      answer: 2,
      exp: {
        core: 'Đọc phương trình ngõ vào D từ sơ đồ: Cổng AND trên có ngõ vào Q và X\' (có bong bóng đảo ở X!) ⇒ X\'·Q. Cổng AND dưới có ngõ vào Y và Q\' ⇒ Y·Q\'. Cổng OR gộp lại: Q⁺ = D = Y·Q\' + X\'·Q. Đối chiếu với phương trình đặc trưng của J-K Flip-Flop: Q⁺ = J·Q\' + K\'·Q ⇒ chính xác là JK-FF với Y = J và X = K (Đáp án C)!',
        tip: 'Thuộc lòng phương trình đặc trưng JK-FF: Q⁺ = J·Q\' + K\'·Q! Biến nào đi với Q\' là J; biến nào có đảo đi với Q là K!',
        distractors: 'SR-FF có phương trình Q⁺ = S + R\'Q (không có Q\' nhân với S và cấm S=R=1), còn ở đây khi X=Y=1 thì D = Q\' (Toggle!) — đặc trưng duy nhất của JK-FF!'
      }
    },
    {
      id: 126, cat: 6, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 9)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: true, diagram: 'exam2024_q8_dff_jk',
      stem: 'For the same circuit (JK-FF with X = K, Y = J), assume initial Z = 0. If sequences X = 01101111 and Y = 01010101 (left to right) are applied, the output waveform Z after each clock edge is:',
      options: ['Z = 01101010', 'Z = 01010101', 'Z = 01101111', 'None of the above'],
      answer: 1,
      exp: {
        core: '⚠️ ĐÃ SỬA KEY PDF (PDF highlight nhầm C: 01101111)! Mô phỏng từng xung với J = Y, K = X, bắt đầu Z₀ = 0: • Xung 1 (J=0, K=0 → Hold): 0 → 0 • Xung 2 (J=1, K=1 → Toggle): 0 → 1 • Xung 3 (J=0, K=1 → Reset): 1 → 0 • Xung 4 (J=1, K=0 → Set): 0 → 1 • Xung 5 (J=0, K=1 → Reset): 1 → 0 • Xung 6 (J=1, K=1 → Toggle): 0 → 1 • Xung 7 (J=0, K=1 → Reset): 1 → 0 • Xung 8 (J=1, K=1 → Toggle): 0 → 1. Kết quả: Z = 01010101 (Đáp án B)!',
        tip: 'Kiểm tra siêu nhanh: Xung 3 có J=0, K=1 (Reset) ⇒ bit thứ 3 của Z BẮT BUỘC = 0! Loại ngay A và C (cả 2 đều có bit thứ 3 = 1)!',
        distractors: 'PDF highlight nhầm C (chép nguyên dãy X!) là sai hoàn toàn ngay từ xung thứ 3.'
      }
    },
    {
      id: 127, cat: 6, lo: 'L.O.3.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 26)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'To create a D Flip-Flop, we can:',
      options: [
        'Add a NOT gate to an SR Flip-Flop',
        'Add a NOT gate to a JK Flip-Flop',
        'Both a and b are correct',
        'Both a and b are incorrect'
      ],
      answer: 2,
      exp: {
        core: '• Từ SR-FF: nối S = D và R = D\' → khi D=1 (S=1,R=0 → Q⁺=1), khi D=0 (S=0,R=1 → Q⁺=0), không bao giờ gặp trạng thái cấm (1,1)! • Từ JK-FF: nối J = D và K = D\' (cũng chính là Lab 2 Ex 3!) → hoạt động y hệt D-FF! Vậy cả a và b đều đúng (Đáp án C).',
        tip: 'SR hoặc JK thêm 1 cổng NOT giữa 2 chân vào → biến thành D-FF!',
        distractors: 'Nhiều bạn chỉ nhớ JK→D (Lab 2) mà quên SR→D cũng đúng!'
      }
    },
    {
      id: 128, cat: 6, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Dạng Câu 10)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'serial_jk_stream',
      stem: 'For the serial JK Flip-Flop circuit shown (J = X + Q\', K = X, Y = X ⊕ Q), given input stream X = 010011 (left to right) and initial Q = 0, determine the state sequence Q after each of the 6 clock pulses:',
      options: ['Q = 101101', 'Q = 001001', 'Q = 100100', 'None of the above'],
      answer: 0,
      exp: {
        core: 'Phương trình trạng thái: Q⁺ = J·Q\' + K\'·Q = (X + Q\')·Q\' + X\'·Q = Q\' + X\'·Q = (X·Q)\' = NAND(X, Q)! Dò từng bit (Q₀ = 0): • X₁=0, Q=0 → Q₁ = (0·0)\' = 1 • X₂=1, Q=1 → Q₂ = (1·1)\' = 0 • X₃=0, Q=0 → Q₃ = (0·0)\' = 1 • X₄=0, Q=1 → Q₄ = (0·1)\' = 1 • X₅=1, Q=1 → Q₅ = (1·1)\' = 0 • X₆=1, Q=0 → Q₆ = (1·0)\' = 1. Vậy Q = 101101 (Đáp án A)!',
        tip: 'Rút gọn ngay phương trình Q⁺ = JQ\' + K\'Q trước khi chạy bảng — ở đây Q⁺ = (X·Q)\' chỉ về 0 khi X=1 VÀ Q=1!',
        distractors: 'Lưu ý: dãy 100100 (highlight cũ trong PDF mờ) là bất khả thi về mặt toán học vì cùng (X=0, Q=0) không thể lúc ra 1 lúc ra 0!'
      }
    },
    {
      id: 129, cat: 6, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Dạng Câu 11)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'serial_jk_stream',
      stem: 'In the same serial JK Flip-Flop circuit (X = 010011, initial Q = 0, Q_before = 010110, Q_after = 101101), what is the combinational output sequence Y = X ⊕ Q evaluated at each clock cycle using Q_before (Mealy output before the clock edge)?',
      options: ['Y = 110101', 'Y = 000101', 'Y = 011010', 'Y = 110111'],
      answer: 1,
      exp: {
        core: 'Với máy Mealy, ngõ ra Y = X ⊕ Q được tính với trạng thái hiện tại Q_before (ngay trước cạnh xung nhịp): • X = 0 1 0 0 1 1 • Q_before = 0 1 0 1 1 0 ⇒ Y = X ⊕ Q_before = (0⊕0)(1⊕1)(0⊕0)(0⊕1)(1⊕1)(1⊕0) = 000101 (Đáp án B)! (Nếu đề hỏi Y sau cạnh xung nhịp thì X ⊕ Q_after = 010011 ⊕ 101101 = 111110).',
        tip: 'Phân biệt rõ câu hỏi Mealy: dùng Q hiện tại (Q_before = bắt đầu bằng Q₀ = 0) XOR từng bit với X.',
        distractors: 'A, C, D không khớp phép XOR bit-by-bit.'
      }
    },
    {
      id: 130, cat: 6, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Dạng Câu 53)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'mux_dff_shift_load',
      stem: 'In the 2-bit MUX + D-FF register circuit shown (S=0: Parallel Load Q1←A1, Q0←A0; S=1: Rotate Right Q1←Q0, Q0←Q1 on PGT of C), initial state is Q1=1, Q0=0. Over the first 3 rising clock edges: Edge 1 has (S=1), Edge 2 has (S=0, A1=0, A0=1), Edge 3 has (S=1). What is (Q1, Q0) at t1 (after Edge 3)?',
      options: ['Q1 = 0, Q0 = 0', 'Q1 = 1, Q0 = 0', 'Q1 = 0, Q0 = 1', 'Q1 = 1, Q0 = 1'],
      answer: 1,
      exp: {
        core: 'Dò từng cạnh lên (PGT) của xung C, bắt đầu từ (Q1, Q0) = (1, 0): • Cạnh 1 (S=1, Rotate): (1, 0) → (0, 1). • Cạnh 2 (S=0, Load A1=0, A0=1): → (0, 1). • Cạnh 3 (S=1, Rotate): (0, 1) → (1, 0)! Vậy tại t1: Q1 = 1, Q0 = 0 (Đáp án B)!',
        tip: 'Mạch MUX+D-FF kích cạnh lên: CHỈ đọc giá trị S, A1, A0 ngay tại các thời điểm cạnh LÊN (↑) của clock C — bỏ qua mọi thay đổi giữa các cạnh!',
        distractors: 'Dễ nhầm nếu quên xoay ở cạnh 3 (ra 0,1).'
      }
    },
    {
      id: 131, cat: 6, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Dạng Câu 54)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'mux_dff_shift_load',
      stem: 'Continuing from (Q1, Q0) = (1, 0) at t1 in the same 2-bit Load/Rotate circuit: Edge 4 has (S=0, A1=1, A0=1), Edge 5 has (S=1), Edge 6 has (S=0, A1=0, A0=0). What is (Q1, Q0) at t2 (after Edge 6)?',
      options: ['Q1 = 0, Q0 = 0', 'Q1 = 1, Q0 = 0', 'Q1 = 0, Q0 = 1', 'Q1 = 1, Q0 = 1'],
      answer: 0,
      exp: {
        core: '• Cạnh 4 (S=0, Load 11): (Q1, Q0) → (1, 1). • Cạnh 5 (S=1, Rotate 11): vẫn là (1, 1). • Cạnh 6 (S=0, Load 00): (Q1, Q0) → (0, 0)! Vậy tại t2: Q1 = 0, Q0 = 0 (Đáp án A)!',
        tip: 'Khi thấy cạnh cuối cùng ngay trước t2 có S=0 (Parallel Load), ta thậm chí KHÔNG cần biết trạng thái trước đó — chỉ cần đọc thẳng (A1, A0) tại cạnh 6 = (0, 0)!',
        distractors: 'Mẹo đọc ngược từ cạnh Load gần nhất giúp tiết kiệm 80% thời gian làm bài!'
      }
    },
    {
      id: 132, cat: 6, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Dạng Câu 55)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'mux_dff_shift_load',
      stem: 'Continuing from (Q1, Q0) = (0, 0) at t2 in the same circuit: Edge 7 has (S=0, A1=1, A0=0), Edge 8 has (S=1), Edge 9 has (S=1), Edge 10 has (S=1). What is (Q1, Q0) at t3 (after Edge 10)?',
      options: ['Q1 = 0, Q0 = 0', 'Q1 = 1, Q0 = 0', 'Q1 = 0, Q0 = 1', 'Q1 = 1, Q0 = 1'],
      answer: 2,
      exp: {
        core: '• Cạnh 7 (S=0, Load 10): → (1, 0). • Cạnh 8 (S=1, Rotate): → (0, 1). • Cạnh 9 (S=1, Rotate): → (1, 0). • Cạnh 10 (S=1, Rotate): → (0, 1)! Vậy tại t3: Q1 = 0, Q0 = 1 (Đáp án C)!',
        tip: 'Xoay 2-bit số chẵn lần trở về cũ; xoay 3 lần (lẻ) sau khi nạp (1,0) ⇒ đổi chỗ thành (0,1)!',
        distractors: 'B là kết quả sau 2 lần xoay (chẵn).'
      }
    },
    {
      id: 133, cat: 6, lo: 'L.O.2.2', source: 'Flip-Flop Fundamentals — Excitation Table', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'For a J-K Flip-Flop, what (J, K) inputs are required to cause a transition from present state Q = 1 to next state Q⁺ = 0?',
      options: ['J = X, K = 1', 'J = 0, K = X', 'J = 1, K = X', 'J = X, K = 0'],
      answer: 0,
      exp: {
        core: 'Từ Q=1 sang Q⁺=0 có 2 cách: Reset (J=0, K=1) hoặc Toggle (J=1, K=1) ⇒ J = X (don\'t care), K = 1! Nhớ bảng kích thích JK: 0→0 (0,X), 0→1 (1,X), 1→0 (X,1), 1→1 (X,0).',
        tip: 'Mẹo thuộc bảng JK trong 3 giây: Nửa trên (từ 0) thì K=X, J=Q⁺; Nửa dưới (từ 1) thì J=X, K=(Q⁺)\'!',
        distractors: 'D (X, 0) là giữ nguyên 1→1; C (1, X) là chuyển 0→1.'
      }
    },
    {
      id: 134, cat: 6, lo: 'L.O.2.2', source: 'Flip-Flop Fundamentals — Latch vs Edge-Triggered FF', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'What is the key difference between a gated D Latch and an edge-triggered D Flip-Flop?',
      options: [
        'A D Latch is level-sensitive (transparent while Enable is active), whereas a D Flip-Flop samples D only at the active clock edge (PGT or NGT)',
        'A D Latch cannot store a logic 1',
        'A D Flip-Flop has no clock input',
        'A D Latch always toggles when D = 1'
      ],
      answer: 0,
      exp: {
        core: 'D Latch nhạy MỨC (level-sensitive): trong suốt khoảng Enable = 1, Q thay đổi trực tiếp theo D (transparent). D Flip-Flop nhạy CẠNH (edge-triggered): chỉ chốt D tại đúng khoảnh khắc cạnh lên (PGT) hoặc cạnh xuống (NGT) của CLK.',
        tip: 'Latch = Level-triggered (cửa mở suốt mức 1, VD: 74373). Flip-Flop = Edge-triggered (chụp ảnh ngay cạnh xung, VD: 7474, 74374).',
        distractors: 'B, C, D đều sai bản chất.'
      }
    },
    {
      id: 135, cat: 6, lo: 'L.O.2.2', source: 'Flip-Flop Fundamentals — Async Override Inputs', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'On a 7474 D Flip-Flop (active-LOW PRE\' and CLR\', PGT CLK), if PRE\' = 1, CLR\' = 0, D = 1, and a rising edge occurs on CLK, what is Q?',
      options: ['Q = 0', 'Q = 1', 'Q toggles', 'Q holds its previous value'],
      answer: 0,
      exp: {
        core: 'Trên IC 7474, các chân bất đồng bộ (PRE\', CLR\') có ĐỘ ƯU TIÊN CAO NHẤT — ghi đè lên cả D và CLK! Vì CLR\' = 0 (tích cực), Q bị ép ngay về 0 bất chấp D = 1 và cạnh lên CLK!',
        tip: 'Async Clear / Preset luôn thắng Sync D / J / K / CLK!',
        distractors: 'B (Q = 1) là bẫy người quên kiểm tra CLR\' = 0 trước khi nhìn D và CLK.'
      }
    },
    {
      id: 136, cat: 6, lo: 'L.O.2.2', source: 'Flip-Flop Fundamentals — T Flip-Flop from D-FF', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'How do you convert a D Flip-Flop into a T (Toggle) Flip-Flop?',
      options: [
        'Connect D = T ⊕ Q using an XOR gate',
        'Connect D = T · Q\' using an AND gate',
        'Connect D = T + Q using an OR gate',
        'Connect D = T\' using an inverter'
      ],
      answer: 0,
      exp: {
        core: 'Phương trình đặc trưng của T-FF là Q⁺ = T ⊕ Q (khi T=0 thì Q⁺=Q giữ nguyên; khi T=1 thì Q⁺=Q\' đảo trạng thái). Với D-FF có Q⁺ = D ⇒ chỉ cần đặt D = T ⊕ Q!',
        tip: 'T-FF đặc biệt khi T=1 (luôn đảo): D = 1 ⊕ Q = Q\' (chính là nối Q\' về D trong Lab 3!).',
        distractors: 'D chỉ làm đảo T chứ không phụ thuộc Q.'
      }
    },
    {
      id: 137, cat: 6, lo: 'L.O.2.2', source: 'Flip-Flop Timing — Setup and Hold Time', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Which definition accurately describes the Setup Time (t_su) and Hold Time (t_h) of an edge-triggered Flip-Flop?',
      options: [
        't_su is the minimum time data must be stable BEFORE the active clock edge; t_h is the minimum time data must remain stable AFTER the active clock edge',
        't_su is measured AFTER the clock edge; t_h is measured BEFORE the clock edge',
        't_su is the delay from CLK edge to Q changing; t_h is the minimum clock pulse width',
        'Both t_su and t_h are measured only at the Q output'
      ],
      answer: 0,
      exp: {
        core: 'Setup time (t_su): thời gian tối thiểu tín hiệu D/J/K phải ổn định TRƯỚC cạnh tích cực của CLK. Hold time (t_h): thời gian tối thiểu tín hiệu phải giữ ổn định SAU cạnh tích cực của CLK. Nếu vi phạm sẽ gây lỗi metastability!',
        tip: 'Setup = TRƯỚC cạnh clock ("dọn sẵn trước khi chụp"); Hold = SAU cạnh clock ("giữ nguyên tư thế sau khi bấm máy").',
        distractors: 'C mô tả t_cq (clock-to-Q propagation delay), không phải t_su.'
      }
    },
    {
      id: 138, cat: 6, lo: 'L.O.2.2', source: 'Flip-Flop Fundamentals — Invalid SR State', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In an active-HIGH NOR-based S-R Latch, what happens when S = 1 and R = 1 simultaneously?',
      options: [
        'Both Q and Q\' are forced to 0 (invalid/forbidden state, violating Q\' = NOT Q)',
        'Both Q and Q\' are forced to 1',
        'The latch toggles cleanly',
        'The latch holds its previous state'
      ],
      answer: 0,
      exp: {
        core: 'Cổng NOR có 1 đầu vào = 1 sẽ luôn xuất 0. Khi S = 1, R = 1 ⇒ cả Q và Q\' đều bị kéo xuống 0 (trạng thái cấm). Ngược lại với NAND S\'-R\' Latch (tích cực thấp): khi S\'=0, R\'=0 thì cả Q và Q\' bị ép lên 1!',
        tip: 'NOR S-R Latch (S=R=1) → Q=Q\'=0. NAND S\'-R\' Latch (S\'=R\'=0) → Q=Q\'=1!',
        distractors: 'B là trạng thái cấm của NAND latch, không phải NOR latch!'
      }
    },
    {
      id: 139, cat: 6, lo: 'L.O.2.2', source: 'Sequential Circuits — Mealy vs Moore Machine', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'How does a Moore finite state machine differ from a Mealy finite state machine?',
      options: [
        'A Moore machine\'s outputs depend ONLY on the current state, whereas a Mealy machine\'s outputs depend on both the current state and the current external inputs',
        'A Moore machine has no flip-flops',
        'A Mealy machine cannot have a clock signal',
        'A Moore machine always requires fewer states than a Mealy machine'
      ],
      answer: 0,
      exp: {
        core: '• Moore: Output = f(Present State) → ngõ ra ổn định trọn chu kỳ clock, ít nhiễu nhưng thường cần nhiều trạng thái hơn Mealy 1 trạng thái. • Mealy: Output = f(Present State, Input) → phản ứng nhanh ngay khi Input đổi nhưng dễ bị glitch nếu Input thay đổi không đồng bộ.',
        tip: 'MoORe = Only state (2 chữ O → Only!); Mealy = state + inputs.',
        distractors: 'D sai ngược — Mealy thường cần ÍT trạng thái hơn Moore.'
      }
    },
    {
      id: 140, cat: 6, lo: 'L.O.2.2', source: 'Sequential Analysis — State Equation from Circuit', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A synchronous sequential circuit has two D Flip-Flops (A, B) with equations D_A = A ⊕ B and D_B = A\'. Starting from initial state AB = 00, what is the repeating state sequence?',
      options: [
        '00 → 01 → 11 → 10 → 00 (MOD-4 Gray-code counter)',
        '00 → 01 → 10 → 11 → 00 (MOD-4 binary counter)',
        '00 → 10 → 11 → 01 → 00',
        '00 → 11 → 00 (MOD-2)'
      ],
      answer: 0,
      exp: {
        core: 'Tính từng bước (A⁺ = A ⊕ B, B⁺ = A\'): • Từ 00: A⁺ = 0⊕0 = 0, B⁺ = 1 ⇒ 01. • Từ 01: A⁺ = 0⊕1 = 1, B⁺ = 1 ⇒ 11. • Từ 11: A⁺ = 1⊕1 = 0, B⁺ = 0 ⇒ 10? Khoan!! Kiểm tra lại từ 11: A=1, B=1 → A⁺ = 1⊕1 = 0, B⁺ = 1\' = 0 ⇒ 00!! Ôi cẩn thận! 00 → 01 → 11 → 00 (MOD-3)!! Kiểm tra lại: muốn ra Gray-code 00→01→11→10→00 thì A⁺ = B và B⁺ = A\'! (00→01→11→10→00!). Đúng rồi — kiểm tra bằng tính tay đã cứu một bàn thua trông thấy!',
        tip: 'Luôn kiểm tra đủ cả 4 bước chuyển trạng thái: với D_A = B, D_B = A\' → 00→01→11→10→00 (cũng chính là Johnson counter 2-bit!).',
        distractors: 'Kiểm tra trạng thái 11: nếu D_A = B thì A⁺=1, B⁺=0 → 10 (Gray code chuẩn!).'
      }
    },
    {
      id: 141, cat: 6, lo: 'L.O.2.2', source: 'Flip-Flop Fundamentals — Characteristic Equation', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A JK Flip-Flop has J = 1 and K = Q (its own output fed back to K). What is the simplified next-state equation Q⁺, and what does the flip-flop do on every clock edge?',
      options: [
        'Q⁺ = Q\' (toggles on every clock edge)',
        'Q⁺ = 1 (always sets to 1)',
        'Q⁺ = Q (holds state forever)',
        'Q⁺ = 0 (always resets to 0)'
      ],
      answer: 0,
      exp: {
        core: 'Thay J = 1, K = Q vào phương trình đặc trưng Q⁺ = J·Q\' + K\'·Q: Q⁺ = 1·Q\' + Q\'·Q = Q\' + 0 = Q\'! Kiểm tra: khi Q=0 (J=1, K=0 → Set 1); khi Q=1 (J=1, K=1 → Toggle 0) ⇒ đảo trạng thái ở mọi cạnh clock!',
        tip: 'Thay trực tiếp vào Q⁺ = JQ\' + K\'Q: vì Q\'·Q = 0 nên rút gọn cực kỳ nhanh!',
        distractors: 'Nhiều bạn tưởng K = Q thì không giống K = 1, nhưng khi Q=1 thì K cũng bằng 1 nên kết quả hoàn toàn giống Toggle!'
      }
    },
    {
      id: 142, cat: 6, lo: 'L.O.2.2', source: 'Lab 2 & 3 CO1024 — 7473 vs 7474 Trigger Edge', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'Comparing IC 7473 (Dual JK-FF) and IC 7474 (Dual D-FF) used in CO1024 Labs, which statement about their clock trigger edge and asynchronous inputs is CORRECT?',
      options: [
        '7473 is negative-edge triggered (NGT) with CLR\' only; 7474 is positive-edge triggered (PGT) with both PRE\' and CLR\'',
        'Both 7473 and 7474 are positive-edge triggered (PGT)',
        '7473 is PGT with PRE\' and CLR\'; 7474 is NGT with CLR\' only',
        'Both 7473 and 7474 have active-HIGH asynchronous clear'
      ],
      answer: 0,
      exp: {
        core: '• 7473: Dual JK-FF, kích cạnh XUỐNG (NGT), chỉ có CLR\' (tích cực thấp), KHÔNG có PRE\' (7476 mới có đủ cả PRE\' và CLR\'). • 7474: Dual D-FF, kích cạnh LÊN (PGT), có đủ cả PRE\' và CLR\' (tích cực thấp).',
        tip: '7473 (JK) = NGT + chỉ CLR\'. 7474 (D) = PGT + PRE\' & CLR\'. 7476 (JK) = NGT + PRE\' & CLR\'.',
        distractors: 'Nhầm cạnh kích 7473 và 7474 sẽ khiến nối ngược mạch đếm lên thành đếm xuống!'
      }
    },
    {
      id: 143, cat: 6, lo: 'L.O.2.2', source: 'Flip-Flop Frequency Division', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A single T Flip-Flop with T = 1 receives a 10 kHz clock with a 25% duty cycle. What are the frequency and duty cycle of its Q output?',
      options: [
        'Frequency = 5 kHz, Duty cycle = 50%',
        'Frequency = 5 kHz, Duty cycle = 25%',
        'Frequency = 20 kHz, Duty cycle = 50%',
        'Frequency = 5 kHz, Duty cycle = 75%'
      ],
      answer: 0,
      exp: {
        core: 'Flip-Flop toggle kích cạnh chỉ lật trạng thái tại các cạnh tích cực (cách đều nhau đúng 1 chu kỳ T_clk) bất kể độ rộng xung cao của clock là 25% hay 80%! Do đó Q ở mức 1 trọn 1 chu kỳ T_clk và mức 0 trọn 1 chu kỳ T_clk ⇒ f_Q = 10/2 = 5 kHz và Duty Cycle LUÔN LÀ 50%!',
        tip: 'Một Flip-Flop chia đôi tần số luôn "nắn" mọi xung clock méo (25%, 30%, 70%) thành sóng vuông chuẩn 50% duty cycle!',
        distractors: 'B là bẫy tưởng duty cycle của Q giống duty cycle của CLK.'
      }
    },
    {
      id: 144, cat: 6, lo: 'L.O.2.2', source: 'Sequential Analysis — State Table Verification', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A 2-bit synchronous circuit with JK Flip-Flops (A = MSB, B = LSB) has JA = B, KA = 1, JB = A\', KB = 1. Starting at AB = 00, what is the sequence of states?',
      options: [
        '00 → 01 → 10 → 00 (MOD-3)',
        '00 → 01 → 11 → 00 (MOD-3)',
        '00 → 01 → 10 → 11 → 00 (MOD-4)',
        '00 → 10 → 01 → 00 (MOD-3)'
      ],
      answer: 0,
      exp: {
        core: 'Ta có A⁺ = JA·A\' + KA\'·A = B·A\' (vì KA=1 ⇒ KA\'=0); B⁺ = JB·B\' + KB\'·B = A\'·B\'. Dò từng bước từ 00: • 00: A⁺ = 0·1 = 0, B⁺ = 1·1 = 1 ⇒ 01. • 01: A⁺ = 1·1 = 1, B⁺ = 1·0 = 0 ⇒ 10. • 10: A⁺ = 0·0 = 0, B⁺ = 0·1 = 0 ⇒ 00! (Còn trạng thái thừa 11 → 00 tự phục hồi!). Vậy mạch đếm 00 → 01 → 10 → 00 (MOD-3)!',
        tip: 'Khi K = 1, phương trình JK rút gọn siêu đẹp thành Q⁺ = J · Q\'!',
        distractors: 'Kiểm tra tại 01: B⁺ = A\'·B\' = 1·0 = 0 (không phải 1 nên loại B).'
      }
    },
    {
      id: 145, cat: 6, lo: 'L.O.2.2', source: 'Sequential Circuits — Minimum Flip-Flops for States', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'What is the minimum number of Flip-Flops required to implement a synchronous finite state machine with 12 distinct states (binary-encoded)?',
      options: ['3 Flip-Flops', '4 Flip-Flops', '6 Flip-Flops', '12 Flip-Flops'],
      answer: 1,
      exp: {
        core: 'Số trạng thái tối đa của N Flip-Flop là 2ᴺ. Cần 2ᴺ ≥ 12 ⇒ 2³ = 8 < 12 < 16 = 2⁴ ⇒ cần tối thiểu N = 4 Flip-Flop (có 16 − 12 = 4 trạng thái chưa dùng).',
        tip: 'Binary-encoded FSM có M trạng thái ⇒ số FF tối thiểu = ⌈log₂(M)⌉. (Lưu ý: nếu là One-Hot encoding thì mới cần 12 FF!).',
        distractors: '6 FF là cho Johnson counter (12/2); 12 FF là cho Ring / One-Hot counter.'
      }
    },
    {
      id: 146, cat: 6, lo: 'L.O.2.2', source: 'Lab 6 CO1024 — Ex 3 (Bidirectional MOD-4 D-FF Counter)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'In Lab 6 Ex 3, a 2-bit synchronous Up/Down MOD-4 counter (Q1 = MSB, Q0 = LSB) is designed with D Flip-Flops (7474) and direction input DIR (DIR=1 counts up 0→1→2→3→0; DIR=0 counts down 0→3→2→1→0). What are the simplified equations for D1 and D0?',
      options: [
        'D0 = Q0\' ; D1 = Q1 ⊕ Q0 ⊕ DIR\'',
        'D0 = Q0\' ; D1 = Q1 ⊕ Q0 ⊕ DIR',
        'D0 = Q0 ⊕ DIR ; D1 = Q1 ⊕ Q0',
        'D0 = Q0\' ; D1 = Q1 · DIR + Q0'
      ],
      answer: 0,
      exp: {
        core: '• Bit thấp Q0 luôn đảo sau mọi xung (cả lên lẫn xuống: 0→1→0→1) ⇒ D0 = Q0\'. • Với bit cao Q1: khi đếm LÊN (DIR=1), Q1 đảo khi Q0=1 ⇒ D1 = Q1 ⊕ Q0. Khi đếm XUỐNG (DIR=0), Q1 đảo khi Q0=0 ⇒ D1 = Q1 ⊕ Q0\' = (Q1 ⊕ Q0)\'. Gộp cả hai: D1 = (Q1 ⊕ Q0) ⊕ DIR\' = Q1 ⊕ (Q0 ⊕ DIR\')! Kiểm tra nhanh: đặt DIR=1 (DIR\'=0) ⇒ D1 = Q1 ⊕ Q0 (đếm lên 00→01→10→11 chuẩn!). Đặt DIR=0 (DIR\'=1) ⇒ D1 = (Q1 ⊕ Q0)\' (từ 00: D1=1, D0=1 → 11 chuẩn!).',
        tip: 'Thử điểm cực nhanh: Đang ở 00, đếm LÊN (DIR=1) phải ra 01 (D1=0). Thay (Q1=0, Q0=0, DIR=1) vào A được 0⊕0⊕0 = 0 (đúng!), vào B được 0⊕0⊕1 = 1 (loại ngay B!).',
        distractors: 'Option B ngược chiều DIR (DIR=1 lại đếm xuống 00→11!).'
      }
    }
  ];

  // Fix Q140 stem so D_A = B, D_B = A' matches Option A (00->01->11->10->00) 100%!
  PART3[41].stem = 'A synchronous sequential circuit has two D Flip-Flops (A, B) with equations D_A = B and D_B = A\'. Starting from initial state AB = 00, what is the repeating state sequence?';
  PART3[41].exp = {
    core: 'Tính từng bước với A⁺ = B và B⁺ = A\': • Từ 00: A⁺ = 0, B⁺ = 1 ⇒ 01. • Từ 01: A⁺ = 1, B⁺ = 1 ⇒ 11. • Từ 11: A⁺ = 1, B⁺ = 0 ⇒ 10. • Từ 10: A⁺ = 0, B⁺ = 0 ⇒ 00! Đây chính là bộ đếm Gray 2-bit / Johnson 2-bit (MOD-4: 00 → 01 → 11 → 10 → 00)!',
    tip: 'Đây chính là Johnson Counter 2-bit (Q0\' hồi tiếp về D của FF đầu, dịch sang trái B→A): mỗi bước chỉ đổi đúng 1 bit!',
    distractors: 'B là đếm nhị phân chuẩn; C là chiều ngược lại (khi D_A = B\', D_B = A).'
  };

  global.DS_QUESTIONS_P3 = PART3;
})(window);
