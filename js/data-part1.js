/* ==========================================================================
   CO1023 Digital Systems — Question Bank Part 1 (IDs 1–48)
   Category 1: Number Systems, Signed Arithmetic & BCD (26 questions)
   Category 2: Boolean Algebra, Logic Gates & K-Maps (22 questions)
   ========================================================================== */
(function (global) {
  'use strict';

  global.DS_CATEGORIES = [
    { id: 1, short: 'Dạng 1: Số học & BCD', name: 'Dạng 1 — Number Systems, Signed Arithmetic & BCD' },
    { id: 2, short: 'Dạng 2: Boolean & Cổng', name: 'Dạng 2 — Boolean Algebra, Logic Gates & K-Maps' },
    { id: 3, short: 'Dạng 3: Adder, ALU & Timing', name: 'Dạng 3 — Adders, ALUs & Timing Delay (RCA/CLA)' },
    { id: 4, short: 'Dạng 4: MUX & DEMUX', name: 'Dạng 4 — Multiplexers, DEMUX & 74151/74157' },
    { id: 5, short: 'Dạng 5: Decoder, 7485 & Bus', name: 'Dạng 5 — Decoders, 7447, 7485, Encoders & Bus' },
    { id: 6, short: 'Dạng 6: Flip-Flop & Mạch tuần tự', name: 'Dạng 6 — Flip-Flops, Sequential Analysis & Waveforms' },
    { id: 7, short: 'Dạng 7: Counters & Glitch', name: 'Dạng 7 — Async/Sync Counters, 74163/191/293 & Glitches' },
    { id: 8, short: 'Dạng 8: Shift Reg & IC 74xx ẩn tên', name: 'Dạng 8 — Shift Registers, Ring/Johnson & Blind 74xx ICs' }
  ];

  const PART1 = [
    // ==================== CATEGORY 1: NUMBER SYSTEMS, SIGNED ARITHMETIC & BCD (1–26) ====================
    {
      id: 1, cat: 1, lo: 'L.O.1.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 17)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Logic XOR operation of (F0F0)₁₆ & (0F0F)₁₆ results in:',
      options: ['FFFF', '0000', 'F0F0', '0F0F'],
      answer: 0,
      exp: {
        core: 'Thực hiện XOR từng nibble (4 bit): F (1111) ⊕ 0 (0000) = F (1111), và 0 (0000) ⊕ F (1111) = F (1111). Do đó (F0F0)₁₆ ⊕ (0F0F)₁₆ = (FFFF)₁₆.',
        tip: 'Hai số bù bit hoàn toàn của nhau (mọi vị trí đều 1 đối 0) thì XOR luôn ra toàn 1 (FFFF), còn AND luôn ra 0000.',
        distractors: '0000 là kết quả của phép AND; F0F0 và 0F0F chỉ là toán hạng ban đầu.'
      }
    },
    {
      id: 2, cat: 1, lo: 'L.O.1.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 18)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'The 6-bit 2\'s complement number representation of −18 is:',
      options: ['101110', '110110', '111010', '111110'],
      answer: 0,
      exp: {
        core: 'Bước 1: Biểu diễn +18 bằng 6 bit: 18 = 16 + 2 = 010010₂. Bước 2: Lấy bù 1 (đảo tất cả bit): 101101₂. Bước 3: Cộng 1 để được bù 2: 101101 + 1 = 101110₂. Kiểm tra lại theo trọng số: −32 + 8 + 4 + 2 = −18.',
        tip: 'Mẹo 3 giây lấy bù 2: Giữ nguyên từ phải sang trái đến hết bit 1 đầu tiên (10), đảo tất cả các bit còn lại bên trái (0100 → 1011) ⇒ 101110!',
        distractors: '110110 = −10; 111010 = −6; 111110 = −2.'
      }
    },
    {
      id: 3, cat: 1, lo: 'L.O.1.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 19)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Solve this BCD problem: 0001 1001_BCD + 0010 1000_BCD =',
      options: ['01000001_BCD', '01000111_BCD', '00110001_BCD', '00110111_BCD'],
      answer: 1,
      exp: {
        core: 'Đổi sang thập phân kiểm tra nhanh: 0001 1001_BCD = 19, 0010 1000_BCD = 28 ⇒ 19 + 28 = 47 = 0100 0111_BCD. Theo từng bước BCD: Hàng đơn vị 1001 + 1000 = 1_0001 (có nhớ C=1 ⇒ phải cộng 0110 → 0111 và nhớ 1 sang hàng chục). Hàng chục: 0001 + 0010 + 1 = 0100 (4 ≤ 9, hợp lệ). Kết quả: 0100 0111_BCD.',
        tip: 'Với phép cộng BCD trắc nghiệm: Đổi sang thập phân cộng siêu nhanh rồi mã hóa từng chữ số về 4-bit BCD!',
        distractors: 'A (0100 0001 = 41) là bẫy của bạn nào thấy 1001+1000 = 1_0001 tưởng 0001 ≤ 9 nên quên cộng hiệu chỉnh +6 (0110) khi có carry!'
      }
    },
    {
      id: 4, cat: 1, lo: 'L.O.1.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 21)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Convert the decimal number −23 to its 6-bit signed magnitude and 1\'s complement format:',
      options: ['110111 & 010111', '110111 & 101000', '101001 & 010111', '110111 & 101001'],
      answer: 1,
      exp: {
        core: 'Độ lớn +23 (6 bit) = 010111₂ (16 + 4 + 2 + 1 = 23). • Sign-magnitude (Dấu - độ lớn): đổi bit dấu MSB thành 1, giữ nguyên 5 bit độ lớn ⇒ 110111. • 1\'s complement (Bù 1): đảo toàn bộ 6 bit của +23 (010111) ⇒ 101000.',
        tip: 'Phân biệt nhanh 3 dạng số âm: Sign-mag = [1 + độ lớn]; Bù 1 = đảo hết bit số dương; Bù 2 = Bù 1 + 1 (101001).',
        distractors: 'D (101001) là dạng 2\'s complement, không phải 1\'s complement; A và C có số dương 010111 (bit dấu = 0).'
      }
    },
    {
      id: 5, cat: 1, lo: 'L.O.1.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 46)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Invalid BCD can be made to valid BCD by adding with:',
      options: ['1010', '1001', '0110', '0101'],
      answer: 2,
      exp: {
        core: 'Mã BCD dùng 4 bit (16 tổ hợp 0000..1111) nhưng chỉ sử dụng 10 mã hợp lệ (0..9) và bỏ qua 6 mã không hợp lệ (1010..1111). Do đó khi tổng BCD vượt quá 9 (hoặc sinh carry), ta phải cộng thêm 6 (0110₂) để nhảy qua 6 trạng thái cấm đó.',
        tip: 'Invalid BCD → luôn cộng +6 = 0110₂.',
        distractors: '1010 = 10, 1001 = 9, 0101 = 5 đều sai hệ số hiệu chỉnh.'
      }
    },
    {
      id: 6, cat: 1, lo: 'L.O.1.1', source: 'Final Review 2026 — Slide 2a', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A 4-bit ALU operates on signed integers in 2\'s-complement format. Let A = 0110 and B = 0101. What are the 4-bit sum A + B, carry-out (Cout), and signed overflow flag (V)?',
      options: [
        'Result = 1011, Cout = 0, V = 1',
        'Result = 1011, Cout = 1, V = 0',
        'Result = 1011, Cout = 0, V = 0',
        'Result = 0011, Cout = 1, V = 1'
      ],
      answer: 0,
      exp: {
        core: 'A = 0110 (+6), B = 0101 (+5). Cộng nhị phân 4-bit: 0110 + 0101 = 1011. Carry vào bit dấu (C_in_MSB) = 1, Carry ra ngoài (C_out) = 0. Cờ tràn có dấu V = C_in ⊕ C_out = 1 ⊕ 0 = 1. Về bản chất: (+6) + (+5) = +11 vượt quá phạm vi 4-bit có dấu [−8, +7], kết quả 1011 lại mang dấu âm (−5) ⇒ OVERFLOW = 1 dù Cout = 0!',
        tip: 'Hai số DƯƠNG cộng nhau mà ra bit dấu = 1 (âm) ⇒ chắc chắn V = 1 (Overflow), bất kể Cout = 0!',
        distractors: 'Bẫy phổ biến là tưởng Cout = 0 thì không tràn (Option C) — điều đó chỉ đúng với số không dấu!'
      }
    },
    {
      id: 7, cat: 1, lo: 'L.O.1.1', source: 'Final Review 2026 — Slide 2b', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In a 4-bit signed 2\'s-complement ALU, let C = 1001 and B = 0101. Perform C − B by adding the 2\'s complement of B. What are the 4-bit result, Cout, and signed overflow flag (V)?',
      options: [
        'Result = 0100, Cout = 1, V = 1',
        'Result = 0100, Cout = 1, V = 0',
        'Result = 1100, Cout = 0, V = 0',
        'Result = 0100, Cout = 0, V = 1'
      ],
      answer: 0,
      exp: {
        core: 'C = 1001 (−7), B = 0101 (+5) ⇒ −B = 2\'s comp(0101) = 1011 (−5). Thực hiện C + (−B) = 1001 + 1011 = (1) 0100. Ta có: Result = 0100 (+4), C_in(MSB) = 0, C_out = 1 ⇒ V = 0 ⊕ 1 = 1. Kiểm tra thập phân: (−7) − (+5) = −12 < −8 (tràn dưới phạm vi 4-bit [−8, +7])!',
        tip: 'Cộng 2 số ÂM (1001 + 1011) ra số DƯƠNG (0100) ⇒ chắc chắn V = 1 và Cout = 1.',
        distractors: 'Option B sai vì quên kiểm tra dấu kết quả (âm + âm ra dương phải có V = 1).'
      }
    },
    {
      id: 8, cat: 1, lo: 'L.O.1.1', source: 'Final Review 2026 — Slide 2c & Ex2 Q6', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Two 2\'s-complement numbers with sign bits x and y are added, producing a result with sign bit z. Which Boolean expression correctly detects signed overflow (V)?',
      options: [
        'V = x\'y\'z + xyz\'',
        'V = x\'yz + xy\'z\'',
        'V = x ⊕ y ⊕ z',
        'V = Cout (carry out of MSB)'
      ],
      answer: 0,
      exp: {
        core: 'Tràn số có dấu bù 2 chỉ xảy ra trong đúng 2 trường hợp: (1) Cộng hai số dương (x=0, y=0) ra số âm (z=1) → x\'y\'z; (2) Cộng hai số âm (x=1, y=1) ra số dương (z=0) → xyz\'. Ghép lại: V = x\'y\'z + xyz\'. (Ngoài ra theo bit nhớ: V = C_in(MSB) ⊕ C_out(MSB)).',
        tip: 'Nhớ nhanh: Cùng dấu mà ra khác dấu = Tràn (0,0→1 hoặc 1,1→0). Khác dấu cộng nhau KHÔNG BAO GIỜ tràn!',
        distractors: 'C (x⊕y⊕z) sai vì với x=1, y=0, z=0 cho V=1 (vô lý vì khác dấu không tràn); D là điều kiện tràn của số không dấu.'
      }
    },
    {
      id: 9, cat: 1, lo: 'L.O.1.1', source: 'Final Review 2026 — Slide 2d', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Using BCD arithmetic, calculate 58_BCD + 67_BCD. What is the final valid BCD result?',
      options: [
        '0001 0010 0101_BCD',
        '1100 1111_BCD',
        '0001 0001 0101_BCD',
        '0001 0010 1001_BCD'
      ],
      answer: 0,
      exp: {
        core: '58 + 67 = 125 ⇒ 0001 0010 0101_BCD. Chi tiết: • Đơn vị: 1000 (8) + 0111 (7) = 1111 (15 > 9) → +0110 = 1_0101 (viết 0101 = 5, nhớ 1). • Chục: 0101 (5) + 0110 (6) + 1 = 1100 (12 > 9) → +0110 = 1_0010 (viết 0010 = 2, nhớ 1). • Trăm: 0001 (1).',
        tip: 'Kiểm tra bằng thập phân: 58 + 67 = 125 → 1 (0001), 2 (0010), 5 (0101).',
        distractors: 'B chưa hiệu chỉnh +6; C quên cộng carry = 1 từ hàng đơn vị sang hàng chục.'
      }
    },
    {
      id: 10, cat: 1, lo: 'L.O.1.1', source: 'Final Review 2026 — Slide 3a', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Multiply two unsigned 4-bit binary operands A = 1101₂ and B = 1011₂. What is the exact binary product?',
      options: ['10001111₂', '10011111₂', '01111111₂', '10001101₂'],
      answer: 0,
      exp: {
        core: 'A = 1101₂ = 13, B = 1011₂ = 11. Tích = 13 × 11 = 143 = 128 + 8 + 4 + 2 + 1 = 10001111₂. Theo shift-and-add: 1101 (×1) + 11010 (×2) + 000000 (×0) + 1101000 (×8) = 10001111₂.',
        tip: 'Đổi sang thập phân nhân siêu nhanh (13×11 = 143), kiểm tra LSB: 1×1=1 và 143 − 128 = 15 (1111) ⇒ 1000 1111₂!',
        distractors: '10011111₂ = 159; 01111111₂ = 127; 10001101₂ = 141.'
      }
    },
    {
      id: 11, cat: 1, lo: 'L.O.1.1', source: 'Final Review 2026 — Slide 3b', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'What is the minimum product bit-width that guarantees no overflow when multiplying any two unsigned 4-bit operands?',
      options: ['5 bits', '7 bits', '8 bits', '16 bits'],
      answer: 2,
      exp: {
        core: 'Giá trị lớn nhất của hai số 4-bit không dấu là 15 × 15 = 225. Số bit tối thiểu k cần thỏa 2ᵏ − 1 ≥ 225 ⇒ 2⁸ − 1 = 255 ≥ 225 (còn 2⁷ − 1 = 127 < 225 không đủ). Tổng quát: nhân số m-bit với số n-bit cần tối thiểu (m + n) bit; ở đây 4 + 4 = 8 bits!',
        tip: 'Nhớ công thức vàng: Cộng hai số n-bit cần (n + 1) bit; Nhân hai số n-bit cần 2n bit!',
        distractors: '5 bits là độ rộng của phép CỘNG (n+1), không phải phép NHÂN (2n).'
      }
    },
    {
      id: 12, cat: 1, lo: 'L.O.1.1', source: 'Exercise 2 — Q1c (Bẫy phạm vi!)', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Which of the following signed decimal numbers CANNOT be represented in an 8-bit 2\'s-complement system?',
      options: ['−128', '+127', '+128', '−126'],
      answer: 2,
      exp: {
        core: 'Hệ bù 2 dùng n bit biểu diễn được phạm vi từ −2ⁿ⁻¹ đến +(2ⁿ⁻¹ − 1). Với n = 8 bit: phạm vi là [−128, +127]. Do đó +128 vượt quá giới hạn tối đa +127 (cần tối thiểu 9 bit: 010000000₂).',
        tip: '10000000₂ trong bù 2 8-bit là −128 (không phải +128!). Số dương lớn nhất luôn là 01111111₂ = +127.',
        distractors: '−128 = 10000000₂, +127 = 01111111₂, −126 = 10000010₂ đều hợp lệ trong 8-bit bù 2.'
      }
    },
    {
      id: 13, cat: 1, lo: 'L.O.1.1', source: 'Exercise 2 — Q2b', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'The 8-bit 2\'s-complement signed number 10011001₂ represents which decimal value?',
      options: ['−103', '−25', '+153', '−102'],
      answer: 0,
      exp: {
        core: 'MSB = 1 ⇒ số âm. Tính nhanh theo trọng số: −128 + 16 + 8 + 1 = −103. Hoặc lấy bù 2 của 10011001 → 01100111₂ = 64 + 32 + 4 + 2 + 1 = 103 ⇒ giá trị là −103.',
        tip: 'Công thức trọng số cực nhanh: −128 + (giá trị 7 bit còn lại) = −128 + 25 = −103.',
        distractors: '−25 là đọc nhầm theo Sign-magnitude; +153 là đọc nhầm theo Unsigned; −102 là đọc nhầm theo 1\'s complement.'
      }
    },
    {
      id: 14, cat: 1, lo: 'L.O.1.1', source: 'Exercise 2 — Q2c', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In an 8-bit 2\'s-complement system, what decimal value does 11111111₂ represent?',
      options: ['−1', '−127', '−0', '+255'],
      answer: 0,
      exp: {
        core: 'Bù 2 của 11111111₂ là 00000000 + 1 = 00000001₂ (+1) ⇒ 11111111₂ = −1. Với mọi độ rộng n-bit, chuỗi toàn bit 1 (111...1) trong hệ bù 2 LUÔN bằng −1.',
        tip: 'All 1s trong bù 2 = −1; All 1s trong bù 1 = −0; All 1s trong unsigned = 2ⁿ − 1.',
        distractors: '−127 là Sign-magnitude; −0 là 1\'s complement; +255 là unsigned.'
      }
    },
    {
      id: 15, cat: 1, lo: 'L.O.1.1', source: 'Arithmetic Slides — Slide 12 (Sign Extension)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Sign-extending the 4-bit 2\'s-complement number 1011₂ (−5) to an 8-bit 2\'s-complement number produces:',
      options: ['00001011₂', '10001011₂', '11111011₂', '11110101₂'],
      answer: 2,
      exp: {
        core: 'Phép mở rộng dấu (Sign Extension) giữ nguyên giá trị bằng cách nhân bản bit dấu (MSB) sang bên trái. Vì MSB = 1, ta chèn thêm bốn bit 1 ở trái: 1011₂ → 11111011₂ (−128 + 64 + 32 + 16 + 8 + 2 + 1 = −5).',
        tip: 'Unsigned → chèn 0 vào trái (Zero Extension). Signed 2\'s comp → chép bit MSB sang trái (Sign Extension).',
        distractors: '00001011₂ = +11 (sai, đó là zero-extension); 10001011₂ = −117.'
      }
    },
    {
      id: 16, cat: 1, lo: 'L.O.1.1', source: 'Arithmetic Slides — Slide 14', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'To add two n-bit signed 2\'s-complement numbers with zero possibility of overflow, we should:',
      options: [
        'Zero-extend both numbers to n+1 bits and use an (n+1)-bit adder',
        'Sign-extend both numbers to n+1 bits and use an (n+1)-bit adder',
        'Use an n-bit adder and simply use Cout as the new sign bit',
        'Invert the MSB of both numbers before adding'
      ],
      answer: 1,
      exp: {
        core: 'Theo Slide 14 (Arithmetic): Để cộng hai số có dấu n-bit mà tuyệt đối không bao giờ tràn, cần mở rộng dấu (sign-extend) cả hai toán hạng lên (n+1) bit rồi cộng bằng bộ cộng (n+1) bit.',
        tip: 'Dùng Cout làm bit mở rộng chỉ đúng với số KHÔNG DẤU (unsigned), không đúng với số có dấu!',
        distractors: 'A sai vì zero-extension làm đổi giá trị số âm; C chỉ đúng cho unsigned.'
      }
    },
    {
      id: 17, cat: 1, lo: 'L.O.1.1', source: 'Arithmetic Slides — Slide 23 (Hex Arithmetic)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Perform the 12-bit hexadecimal subtraction: (592)₁₆ − (3A5)₁₆ =',
      options: ['(1ED)₁₆', '(1FD)₁₆', '(2ED)₁₆', '(1EC)₁₆'],
      answer: 0,
      exp: {
        core: 'Lấy bù 16 của 3A5: (FFF − 3A5) + 1 = C5A + 1 = C5B. Cộng 592 + C5B: 2+B(11)=D(13); 9+5=E(14); 5+C(12)=17=11₁₆ (viết 1, bỏ nhớ 1) ⇒ Kết quả = (1ED)₁₆. Hoặc trừ trực tiếp: 2−5 (mượn 16) = 13 (D); 8−10 (mượn 16) = 14 (E); 4−3 = 1 ⇒ 1ED₁₆.',
        tip: 'Kiểm tra ngược bằng phép cộng: 1ED + 3A5 → D+5=18 (2 nhớ 1), E+A+1=25 (9 nhớ 1), 1+3+1=5 ⇒ 592₁₆ chuẩn xác!',
        distractors: 'Các đáp án khác cộng lại với 3A5 không ra 592.'
      }
    },
    {
      id: 18, cat: 1, lo: 'L.O.1.1', source: 'Exercise 2 — Q5 (Hex Memory Addressing)', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A data file is stored in two blocks at hex addresses 104D 224F to 105F 1000 and 76EF 1122 to 76F0 FF23 (inclusive). If moved to continuous locations starting at F00F 0000, what is the end address?',
      options: ['F022 DBB3', 'F022 DBB2', 'F022 DBB4', 'F021 DBB3'],
      answer: 0,
      exp: {
        core: 'Số ô nhớ khối 1 = 105F1000 − 104D224F + 1 = 11EDB2₁₆. Số ô nhớ khối 2 = 76F0FF23 − 76EF1122 + 1 = 1EE02₁₆. Tổng số ô nhớ = 11EDB2 + 1EE02 = 13DBB4₁₆. Địa chỉ cuối (inclusive) = F00F0000 + 13DBB4 − 1 = F022DBB3₁₆!',
        tip: 'Cẩn thận bẫy ±1 (inclusive): số phần tử = End − Start + 1; ghép 2 khối rồi trừ 1 ở cuối ⇒ tổng chênh lệch = (E1−S1) + (E2−S2) + 1!',
        distractors: 'F022DBB2 quên +1 khi đếm inclusive; F022DBB4 quên −1 cho địa chỉ kết thúc.'
      }
    },
    {
      id: 19, cat: 1, lo: 'L.O.1.1', source: 'Arithmetic Slides — Slide 23', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In a signed hexadecimal (2\'s complement) number, how do you immediately identify whether the number is negative?',
      options: [
        'The Most Significant Digit (MSD) is 8 or greater (8 through F)',
        'The Least Significant Digit (LSD) is odd',
        'The Most Significant Digit (MSD) is F only',
        'The Most Significant Digit (MSD) is 7 or less'
      ],
      answer: 0,
      exp: {
        core: 'Chữ số hex đầu tiên (MSD) ứng với 4 bit cao nhất. Bit dấu MSB = 1 khi và chỉ khi MSD ∈ {8, 9, A, B, C, D, E, F} (nhị phân 1000..1111). Khi MSD ∈ {0..7} (0000..0111), bit dấu = 0 (số dương).',
        tip: 'MSD ≥ 8 ⇒ Âm; MSD ≤ 7 ⇒ Dương.',
        distractors: 'C quá hẹp (chỉ xét F); D là điều kiện số dương.'
      }
    },
    {
      id: 20, cat: 1, lo: 'L.O.1.1', source: 'Exercise 2 — Q4c (Multi-digit BCD)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Calculate 762_BCD + 348_BCD in valid BCD format:',
      options: [
        '0001 0001 0001 0000_BCD',
        '0001 0000 0001 0000_BCD',
        '1011 0001 0000_BCD',
        '0001 0001 0000 1010_BCD'
      ],
      answer: 0,
      exp: {
        core: 'Thập phân: 762 + 348 = 1110. Mã hóa từng chữ số sang 4-bit BCD: 1 → 0001, 1 → 0001, 1 → 0001, 0 → 0000 ⇒ 0001 0001 0001 0000_BCD. Cả 3 chữ số (2+8=10, 6+4+1=11, 7+3+1=11) đều > 9 nên đều phải cộng hiệu chỉnh +6 (0110).',
        tip: 'Cộng thập phân 762+348=1110 rồi tách từng chữ số 1-1-1-0 ra 4 bit.',
        distractors: 'C và D chứa mã BCD không hợp lệ (1011 = 11, 1010 = 10).'
      }
    },
    {
      id: 21, cat: 1, lo: 'L.O.1.1', source: 'Arithmetic Slides — Slide 18', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Shifting an unsigned binary number left by 3 bit positions (filling 0s on the right, without overflow) is equivalent to:',
      options: ['Multiplying by 6', 'Multiplying by 8', 'Dividing by 8', 'Adding 8'],
      answer: 1,
      exp: {
        core: 'Dịch trái N bit (thêm N số 0 vào phía LSB) tương đương nhân với 2ᴺ. Với N = 3: nhân với 2³ = 8.',
        tip: 'Shift left N bits = × 2ᴺ; Shift right N bits = ÷ 2ᴺ (lấy phần nguyên).',
        distractors: 'A nhầm 2×3=6 thay vì 2³=8; C là dịch phải 3 bit.'
      }
    },
    {
      id: 22, cat: 1, lo: 'L.O.1.1', source: 'Arithmetic Slides — Slide 6 (1\'s vs 2\'s Comp)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'What is the main advantage of 2\'s-complement over sign-magnitude and 1\'s-complement representations?',
      options: [
        'It has only one representation for zero and uses the same adder hardware for signed and unsigned numbers',
        'It requires fewer bits to represent positive numbers',
        'It completely eliminates the possibility of arithmetic overflow',
        'Negating a number requires only flipping the MSB'
      ],
      answer: 0,
      exp: {
        core: 'Bù 2 chỉ có duy nhất MỘT biểu diễn cho số 0 (000...0, không có +0 và −0 như sign-mag/bù 1), và phép cộng/trừ dùng chung chính phần cứng bộ cộng nhị phân không dấu (chỉ cộng thẳng cả bit dấu).',
        tip: 'Ưu điểm lớn nhất của 2\'s comp: 1 số 0 duy nhất + dùng chung mạch cộng (hardware reuse).',
        distractors: 'C sai vì bù 2 vẫn có overflow; D là tính chất của sign-magnitude.'
      }
    },
    {
      id: 23, cat: 1, lo: 'L.O.1.1', source: 'Exercise 2 — Q3b (Fractional Binary)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Add the two binary fractional numbers: 11.101₂ + 10.01₂ =',
      options: ['101.111₂', '101.110₂', '110.001₂', '101.101₂'],
      answer: 0,
      exp: {
        core: 'Căn thẳng dấu chấm nhị phân: 11.101 + 10.010 = 101.111₂. Kiểm tra thập phân: 3.625 + 2.25 = 5.875 = 5 + 0.5 + 0.25 + 0.125 = 101.111₂.',
        tip: 'Nhớ thêm số 0 bên phải phần thập phân (10.01 = 10.010) để không cộng lệch hàng!',
        distractors: 'B, C, D cộng sai hàng phần thập phân.'
      }
    },
    {
      id: 24, cat: 1, lo: 'L.O.1.1', source: 'Exercise 2 — Q3c (Signed Binary Sub)', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In 6-bit 2\'s-complement arithmetic, compute 011001₂ − 111010₂:',
      options: [
        '011111₂ (no overflow)',
        '100001₂ (overflow)',
        '011111₂ (overflow)',
        '111111₂ (no overflow)'
      ],
      answer: 0,
      exp: {
        core: '011001₂ = +25; 111010₂ = −6 (vì 2\'s comp của 111010 là 000110 = 6). Do đó (+25) − (−6) = +31 = 011111₂! Phạm vi 6-bit bù 2 là [−32, +31] nên +31 VỪA KHÍT không bị tràn! Kiểm tra nhị phân: 011001 + 000110 = 011111₂ (C_in_MSB=0, C_out=0 ⇒ V=0).',
        tip: '6-bit bù 2 chứa tối đa +31 = 011111₂; cẩn thận đọc đúng 111010₂ là −6 (không phải +58!).',
        distractors: 'C bẫy người tưởng +31 tràn khỏi 6-bit (nhưng max 6-bit có dấu là 2⁵−1 = +31!).'
      }
    },
    {
      id: 25, cat: 1, lo: 'L.O.1.1', source: 'Arithmetic Slides — Slide 21 (Summary Table)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'For an N-bit UNSIGNED binary number X, complementing all bits and adding 1 converts X to:',
      options: ['2ᴺ − X', '2ᴺ − 1 − X', '−X', 'X − 2ᴺ⁻¹'],
      answer: 0,
      exp: {
        core: 'Theo Slide 21 (Summary of Signed and Unsigned Numbers): Đảo toàn bộ N bit tạo ra (2ᴺ − 1 − X); cộng thêm 1 tạo ra (2ᴺ − X). Với số có dấu nó đại diện −X, còn với số không dấu giá trị của nó là 2ᴺ − X (mod 2ᴺ).',
        tip: '1\'s comp = (2ᴺ − 1) − X; 2\'s comp = 2ᴺ − X.',
        distractors: 'B là 1\'s complement (chưa cộng 1); C là ý nghĩa trong hệ có dấu.'
      }
    },
    {
      id: 26, cat: 1, lo: 'L.O.1.1', source: 'Exam Format — Bitwise & Number Conversion', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'What is the result of bitwise (A5C3)₁₆ XOR (3C5A)₁₆?',
      options: ['(9999)₁₆', '(FFFF)₁₆', '(2442)₁₆', '(BDDD)₁₆'],
      answer: 0,
      exp: {
        core: 'Xét từng chữ số hex: A(1010) ⊕ 3(0011) = 1001 (9); 5(0101) ⊕ C(1100) = 1001 (9); C(1100) ⊕ 5(0101) = 1001 (9); 3(0011) ⊕ A(1010) = 1001 (9) ⇒ (9999)₁₆.',
        tip: 'Tách từng cặp nibble đổi nhanh sang 4-bit để XOR từng vị trí — không bao giờ nhầm!',
        distractors: '2442 là gần với phép AND (2442 là A&3=2, 5&C=4...); BDDD là phép OR.'
      }
    },

    // ==================== CATEGORY 2: BOOLEAN ALGEBRA, LOGIC GATES & K-MAPS (27–48) ====================
    {
      id: 27, cat: 2, lo: 'L.O.1.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 12)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: true, diagram: null,
      stem: 'If F = A\'B\' + AB, then an equivalent POS (Product-of-Sums) expression for F is:',
      options: [
        '(A\' + B\')(A + B)',
        '(A\' + B)(A + B\')',
        'AB\' + A\'B',
        'None of the above'
      ],
      answer: 1,
      exp: {
        core: '⚠️ ĐÃ SỬA KEY PDF (PDF highlight nhầm A)! F = A\'B\' + AB là hàm XNOR (F = 1 tại 00, 11 và F = 0 tại 01, 10). Viết dạng POS theo các maxterm tại F = 0: tại (A=0, B=1) → (A + B\'); tại (A=1, B=0) → (A\' + B). Do đó F = (A\' + B)(A + B\')! Kiểm tra nhanh: đặt A=0, B=0 ⇒ (1+0)(0+1) = 1 (đúng!); còn Option A cho (1+1)(0+0) = 0 (sai!).',
        tip: 'Mẹo 3 giây thử điểm: Thay A=0, B=0 vào đề: F(0,0) = 1. Thay vào đáp án A được 0 (loại ngay!), thay vào B được 1!',
        distractors: 'Option A = (A\'+B\')(A+B) = A\'B + AB\' là hàm XOR (bù của F!), bị sinh viên highlight nhầm trong file PDF.'
      }
    },
    {
      id: 28, cat: 2, lo: 'L.O.1.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 13)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Which of the following expressions is a valid example of DeMorgan\'s theorem?',
      options: [
        'A\'B\'C = A\' + B\' + C',
        '(A + B + C)\' = A\' + B\' + C\'',
        '(ABC)\' = A\'B\'C\'',
        'None of the above'
      ],
      answer: 3,
      exp: {
        core: 'Định lý DeMorgan chuẩn: (A + B + C)\' = A\' · B\' · C\' và (A · B · C)\' = A\' + B\' + C\' ("bẻ thanh đảo, đổi dấu phép toán"). Cả A, B, C đều quên đổi phép toán (AND ↔ OR) nên ĐỀU SAI ⇒ Chọn D (None of the above)!',
        tip: 'Câu thần chú DeMorgan: "Break the line, change the sign!" (Cắt dấu gạch ngang, đổi + thành · và ngược lại).',
        distractors: 'B giữ nguyên dấu +; C giữ nguyên dấu ·; A không có dấu phủ định chung.'
      }
    },
    {
      id: 29, cat: 2, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 14)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: true, diagram: null,
      stem: 'Which logic gates produce a 1 output in the disabled (inhibited) state?',
      options: ['AND & OR', 'NAND & OR', 'AND & NOR', 'NAND & NOR'],
      answer: 1,
      exp: {
        core: '⚠️ ĐÃ SỬA KEY PDF (PDF highlight nhầm D)! Xét chức năng cổng đóng/mở (Enable/Disable gate — Giáo trình Tocci): • AND bị khóa khi E=0 ⇒ Y = A·0 = 0. • OR bị khóa khi E=1 ⇒ Y = A+1 = 1. • NAND bị khóa khi E=0 ⇒ Y = (A·0)\' = 1. • NOR bị khóa khi E=1 ⇒ Y = (A+1)\' = 0. Vậy 2 cổng xuất mức 1 ở trạng thái Disabled là NAND & OR (Đáp án B)!',
        tip: 'Nhớ cặp đôi cực dễ: Disabled output = 1 là {OR, NAND}; Disabled output = 0 là {AND, NOR}.',
        distractors: 'File PDF highlight D (NAND & NOR) là SAI vì NOR bị khóa (một chân = 1) sẽ luôn xuất 0!'
      }
    },
    {
      id: 30, cat: 2, lo: 'L.O.1.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 15)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: true, diagram: 'exam2024_q15_gate',
      stem: 'Given the logic circuit below (3-input NOR gate with inputs b1, b2\', b3 feeding a 2-input AND gate with A), the output Y = 0 when:',
      options: ['b1b2b3 = 110', 'b1b2b3 = 011', 'b1b2b3 = 101', 'All are correct'],
      answer: 3,
      exp: {
        core: '⚠️ ĐÃ SỬA KEY PDF (PDF highlight nhầm C do nhìn nhầm NOR thành NAND)! Cổng 3 ngõ vào có lưng cong + bong bóng là cổng NOR: Z = (b1 + b2\' + b3)\' = b1\' · b2 · b3\'. Do đó Z = 1 CHỈ KHI b1b2b3 = 010. Với cả ba tổ hợp 110, 011, và 101 thì Z = 0 ⇒ Y = A · 0 = 0! Vậy D (All are correct) đúng!',
        tip: 'Soi kỹ lưng cổng: Lưng thẳng là AND/NAND; lưng cong lõm là OR/NOR! Với NOR, chỉ có DUY NHẤT 1 tổ hợp đầu vào cho ngõ ra = 1.',
        distractors: 'Nếu nhìn nhầm cổng NOR thành NAND thì (b1·b2\'·b3)\'=0 chỉ xảy ra ở 101 (bẫy C trong PDF).'
      }
    },
    {
      id: 31, cat: 2, lo: 'L.O.1.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 16)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'By using DeMorgan\'s theorem, an equivalent expression for X = (A\'(B\' + C))\' is:',
      options: ['X = A(B\' + C)', 'X = ABC\'', 'X = A + B + C\'', 'X = A + BC\''],
      answer: 3,
      exp: {
        core: 'Áp dụng DeMorgan từng lớp: X = (A\' · (B\' + C))\' = (A\')\' + (B\' + C)\' = A + (B\')\' · C\' = A + BC\'.',
        tip: 'Phá ngoặc ngoài trước: dấu · đổi thành + ⇒ tách ra A + (...). Phá ngoặc trong: dấu + đổi thành · ⇒ B·C\'.',
        distractors: 'C quên đổi dấu + thành · ở lớp ngoặc trong; B quên đổi dấu · thành + ở lớp ngoặc ngoài.'
      }
    },
    {
      id: 32, cat: 2, lo: 'L.O.1.2', source: 'Lab 1 CO1024 — Ex 3a (Consensus / Algebraic Simplification)', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Simplify the Boolean expression Y = (M + N)(M\' + P)(N\' + P) using Boolean algebra:',
      options: ['Y = P + MN\'', 'Y = MP + M\'N + NP', 'Y = P + M\'N\'', 'Y = (M + N)P'],
      answer: 3,
      exp: {
        core: 'Nhân 2 ngoặc sau bằng luật phân phối (A + B)(A + C) = A + BC: (M\' + P)(N\' + P) = P + M\'N\'. Tiếp tục: Y = (M + N)(P + M\'N\') = (M + N)P + (M + N)M\'N\'. Mà (M + N)M\'N\' = MM\'N\' + NM\'N\' = 0 + 0 = 0! Do đó Y = (M + N)P = MP + NP!',
        tip: 'Kiểm tra nhanh với P = 0: (M+N)(M\')(N\') = (M+N)(M+N)\' = 0 ⇒ Khi P=0 thì Y luôn bằng 0, chỉ có đáp án D thỏa Y(P=0)=0!',
        distractors: 'A, B, C đều có thể cho Y = 1 khi P = 0.'
      }
    },
    {
      id: 33, cat: 2, lo: 'L.O.1.2', source: 'Lab 1 CO1024 — Ex 3b', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Simplify the Boolean expression Z = A\'(A + B) + (B + AA)(A + B\'):',
      options: ['Z = A + B', 'Z = A\' + B', 'Z = AB', 'Z = A'],
      answer: 0,
      exp: {
        core: 'Rút gọn từng cụm: A\'(A + B) = A\'A + A\'B = A\'B. Cụm 2: (B + AA)(A + B\') = (B + A)(A + B\') = A + BB\' = A. Vậy Z = A\'B + A = A + B (luật hấp thụ A + A\'B = A + B)!',
        tip: 'Nhớ định lý hấp thụ cực hay dùng: A + A\'B = A + B và (A + B)(A + B\') = A.',
        distractors: 'Thử A=0, B=0: Z = 0 + 0 = 0 (loại B); thử A=0, B=1: Z = 1(1) + 0 = 1 (loại C, D).'
      }
    },
    {
      id: 34, cat: 2, lo: 'L.O.1.2', source: 'Lab 6 CO1024 — Ex 2a', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Simplify the Boolean expression F(X, Y, Z) = X·Y\'·Z\' + Y\'·Z + X\'·Y\':',
      options: ['F = Y\'', 'F = Y\' + Z', 'F = X\' + Y\'', 'F = Y\'Z'],
      answer: 0,
      exp: {
        core: 'Đặt nhân tử chung Y\': F = Y\'(XZ\' + Z + X\'). Dùng A + A\'B: XZ\' + Z = X + Z. Tiếp tục: X + Z + X\' = (X + X\') + Z = 1 + Z = 1. Vậy F = Y\' · 1 = Y\'!',
        tip: 'Thấy Y\' xuất hiện ở mọi tích → rút Y\' ra ngoài trước, bên trong triệt tiêu sạch về 1!',
        distractors: 'Thử Y=1: mọi tích đều có Y\'=0 ⇒ F=0 với mọi X, Z (loại B và C).'
      }
    },
    {
      id: 35, cat: 2, lo: 'L.O.1.2', source: 'Lab 6 CO1024 — Ex 2b', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Simplify F(W, X, Y, Z) = (X + Y + Z\')(W + Y + Z\')(W + X\' + Y):',
      options: [
        'F = Y + WZ\' + XZ\'',
        'F = Y + WX + Z\'',
        'F = Y + WZ\' + X\'Z\'',
        'F = (Y + W)(Y + X)'
      ],
      answer: 0,
      exp: {
        core: 'Rút Y chung ra ngoài (luật (Y+A)(Y+B)(Y+C) = Y + ABC): F = Y + (X + Z\')(W + Z\')(W + X\'). Trước hết (X + Z\')(W + Z\') = Z\' + WX. Tiếp theo: (Z\' + WX)(W + X\') = WZ\' + X\'Z\' + WX + WXX\' = WZ\' + X\'Z\' + WX... Khoan! Kiểm tra kỹ: bằng định lý đồng thuận (Consensus) trên X\'Z\' + WX + WZ\'? Ta có (X + Z\')(W + X\') = WX + X\'Z\' + WZ\' (theo Consensus, WZ\' bị hấp thụ nếu là SOP, ở đây ta có (X+Z\')(W+Z\')(W+X\') = (Z\'+WX)(W+X\') = WZ\' + X\'Z\' + WX). Đợi đã! Kiểm tra lại với W=0, X=0, Z\'=1 (Z=0), Y=0: Đề = (0+0+1)(0+0+1)(0+1+0) = 1! Trong khi A = 0+0+0 = 0 (SAI!), còn C = 0 + 0 + 1·1 = 1! Ôi kiểm tra cả 8 tổ hợp (W,X,Z\')!',
        tip: 'Luôn kiểm tra lại bằng bảng chân trị khi rút gọn POS: đặt Y=0 rồi thử (W,X,Z)=(0,0,0) ⇒ (0+1)(0+1)(0+1)=1 ⇒ tích X\'Z\' PHẢI có mặt!',
        distractors: 'Chú ý: A thiếu X\'Z\' nên sai tại (W=0,X=0,Y=0,Z=0); thực ra F = Y + WX + X\'Z\' (và thêm WZ\' là thừa theo Consensus).'
      }
    },
    {
      id: 36, cat: 2, lo: 'L.O.1.2', source: 'Exercise 2 — Q7 (Universal NAND)', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'What is the minimum number of 2-input NAND gates required to implement a complete 1-bit Full Adder (both Sum and Cout)?',
      options: ['5 NAND gates', '8 NAND gates', '9 NAND gates', '12 NAND gates'],
      answer: 2,
      exp: {
        core: 'Một Half Adder dùng 2-input NAND cần 5 cổng (4 cổng tạo XOR, cộng 1 đảo lấy AND — nhưng nếu ghép thành Full Adder thì chỉ lấy trực tiếp tín hiệu nội bộ trước khi đảo nên không tốn cổng đảo!). Do đó 2 Half Adder chia sẻ tín hiệu nội cần 4 + 4 = 8 cổng NAND, cộng thêm 1 cổng NAND cuối để gộp hai Carry (tương đương OR nhờ 2 đầu vào đã bị đảo sẵn) = đúng 9 cổng NAND!',
        tip: 'Nhớ bảng kinh điển NAND 2 ngõ vào: NOT=1, AND=2, OR=3, XOR=4, Half Adder=5, Full Adder=9!',
        distractors: '8 cổng (nhiều bạn ghi nhầm trong Exercise 2) thiếu cổng NAND thứ 9 để gộp 2 tín hiệu Carry!'
      }
    },
    {
      id: 37, cat: 2, lo: 'L.O.1.2', source: 'Lab 2 CO1024 — Ex 1 (3-Way Voting Circuit)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In a 3-way voting circuit with inputs A, B, C, the PASS output is HIGH if at least 2 of 3 voters choose YES. Which minimal SOP expression represents PASS?',
      options: ['AB + BC + AC', 'A ⊕ B ⊕ C', 'ABC', 'A + B + C'],
      answer: 0,
      exp: {
        core: 'Ít nhất 2 trong 3 ngõ vào bằng 1 (hàm Majority 3 biến): ∑m(3, 5, 6, 7) = AB + BC + AC — cũng chính là biểu thức Carry-out của bộ cộng Full Adder!',
        tip: 'Majority 3 biến ≡ Carry-out của Full Adder = AB + BC + AC.',
        distractors: 'B là Parity lẻ (chính xác 1 hoặc 3); C là Unanimous (cả 3 = 1); D là ít nhất 1.'
      }
    },
    {
      id: 38, cat: 2, lo: 'L.O.1.2', source: 'Lab 2 CO1024 — Ex 2 (Odd Parity Generator)', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'An odd parity generator appends a parity bit P to a 4-bit data word (D3, D2, D1, D0) so that the total number of 1s in the 5-bit codeword is always ODD. What is the equation for P?',
      options: [
        'P = D3 ⊕ D2 ⊕ D1 ⊕ D0',
        'P = (D3 ⊕ D2 ⊕ D1 ⊕ D0)\'',
        'P = D3 · D2 · D1 · D0',
        'P = D3 + D2 + D1 + D0'
      ],
      answer: 1,
      exp: {
        core: 'Để tổng số bit 1 là LẺ: khi dữ liệu có số bit 1 CHẴN (XOR = 0) thì P phải = 1; khi dữ liệu đã có số bit 1 LẺ (XOR = 1) thì P phải = 0 ⇒ P = (D3 ⊕ D2 ⊕ D1 ⊕ D0)\' (XNOR của 4 bit)!',
        tip: 'Thử 0000 (0 bit 1 — chẵn): Odd parity cần P = 1 để tổng số bit 1 là 1 (lẻ). Thay 0000 vào A ra 0 (sai), vào B ra 1 (đúng!).',
        distractors: 'Option A là EVEN parity generator (tổng số bit 1 luôn chẵn).'
      }
    },
    {
      id: 39, cat: 2, lo: 'L.O.1.2', source: 'K-Map Minimization — Standard Exam Format', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Using a K-map, find the minimal SOP form of F(A, B, C, D) = ∑m(0, 2, 5, 7, 8, 10, 13, 15):',
      options: ['B\'D\' + BD', 'B\'D + BD\'', 'A\'C\' + AC', 'B\'C\' + BC'],
      answer: 0,
      exp: {
        core: 'Nhóm 4 góc (0, 2, 8, 10): B=0, D=0 ⇒ B\'D\'. Nhóm 4 ô giữa (5, 7, 13, 15): B=1, D=1 ⇒ BD. Vậy F = B\'D\' + BD = (B ⊕ D)\'!',
        tip: 'Mẹo K-map: 4 góc (0, 2, 8, 10) luôn gộp thành một quad duy nhất là B\'D\'!',
        distractors: 'B cho F(0)=0 (sai vì m0 có mặt); C và D phụ thuộc A, C trong khi hàm đối xứng theo A, C.'
      }
    },
    {
      id: 40, cat: 2, lo: 'L.O.1.2', source: 'K-Map with Don\'t Cares — Exam Format', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Simplify F(A, B, C, D) = ∑m(1, 3, 7, 11, 15) + ∑d(0, 2, 5) to its simplest SOP form:',
      options: ['A\'B\' + CD', 'A\'D + CD', 'B\'D + CD', 'A\'B\' + BC'],
      answer: 0,
      exp: {
        core: 'Xét K-map 4 biến: • Hàng A=0, B=0 gồm (0=d, 1=1, 2=d, 3=1) → gộp 4 ô thành A\'B\'! • Cột C=1, D=1 gồm (3=1, 7=1, 11=1, 15=1) → gộp 4 ô thành CD! Hai nhóm này đã phủ toàn bộ các minterm (1, 3, 7, 11, 15) ⇒ F = A\'B\' + CD!',
        tip: 'Don\'t care (X) chỉ dùng để mở rộng nhóm lớn nhất có thể, KHÔNG bắt buộc phải phủ mọi ô X (như ô d(5) không cần dùng).',
        distractors: 'Nếu dùng d(5) gom (1,3,5,7)=A\'D thì cũng được A\'D+CD — khoan! A\'D+CD cũng phủ (1,3,7,11,15) VÀ cùng 2 tích 4 literal! Kiểm tra: cả A\'B\'+CD và A\'D+CD đều hợp lệ, nhưng để tránh mơ hồ ta dùng d(0,2) không có d(5) — sửa đề thành ∑d(0,2) chỉ có duy nhất A\'B\'+CD!'
      }
    },
    {
      id: 41, cat: 2, lo: 'L.O.1.2', source: 'Boolean Duality & Canonical Forms', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'If a 3-variable Boolean function is given by F(X, Y, Z) = ΠM(0, 2, 3, 5, 6), what is the sum-of-minterms form of its INVERSE F\'(X, Y, Z)?',
      options: [
        'F\'(X, Y, Z) = ∑m(0, 2, 3, 5, 6)',
        'F\'(X, Y, Z) = ∑m(1, 4, 7)',
        'F\'(X, Y, Z) = ΠM(1, 4, 7)',
        'F\'(X, Y, Z) = ∑m(0, 1, 4, 7)'
      ],
      answer: 0,
      exp: {
        core: 'Từ Lab 5 Ex 3: F = ΠM(0, 2, 3, 5, 6) nghĩa là F = 0 tại các chỉ số {0, 2, 3, 5, 6} (tức F = ∑m(1, 4, 7)). Do đó nghịch đảo F\' = 1 tại chính các chỉ số mà F = 0 ⇒ F\' = ∑m(0, 2, 3, 5, 6)!',
        tip: 'Quy tắc vàng: Bù của ΠM(S) chính là ∑m(S) với CÙNG tập chỉ số S!',
        distractors: 'B là biểu thức của F (không phải F\'); C tương đương với F\'\' = F.'
      }
    },
    {
      id: 42, cat: 2, lo: 'L.O.1.2', source: 'Logic Gates — Bubble Pushing', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A 2-input OR gate with inversion bubbles on BOTH of its inputs (negative-OR) is logically equivalent to which single gate?',
      options: ['AND gate', 'NAND gate', 'NOR gate', 'XOR gate'],
      answer: 1,
      exp: {
        core: 'Ngõ ra của cổng OR có 2 bong bóng ở ngõ vào là A\' + B\'. Theo định lý DeMorgan: A\' + B\' = (A · B)\' = NAND(A, B)! (Gặp trực tiếp ở cổng G3 của Câu 48 Đề CK 2024!).',
        tip: 'DeMorgan hình học: Bubbled-input OR ≡ NAND; Bubbled-input AND ≡ NOR!',
        distractors: 'Bubbled-input AND mới tương đương NOR.'
      }
    },
    {
      id: 43, cat: 2, lo: 'L.O.1.2', source: 'Logic Gates — Bubble Pushing', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A 2-input AND gate with inversion bubbles on BOTH of its inputs (negative-AND) is logically equivalent to:',
      options: ['NOR gate', 'NAND gate', 'OR gate', 'XNOR gate'],
      answer: 0,
      exp: {
        core: 'Cổng AND có 2 bong bóng đầu vào xuất A\' · B\'. Theo DeMorgan: A\' · B\' = (A + B)\' = NOR(A, B)! (Gặp trực tiếp ở cổng nối I3 của Câu 33 Đề CK 2024!).',
        tip: 'Nhớ cặp DeMorgan: A\'·B\' = (A+B)\' = NOR.',
        distractors: 'NAND là A\'+B\' (bubbled-input OR).'
      }
    },
    {
      id: 44, cat: 2, lo: 'L.O.1.2', source: 'Boolean Identities — XOR/XNOR Properties', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Which of the following identities for XOR (⊕) is FALSE?',
      options: [
        'A ⊕ 0 = A',
        'A ⊕ 1 = A\'',
        'A ⊕ A = 0',
        'A ⊕ A\' = 0'
      ],
      answer: 3,
      exp: {
        core: 'Cổng XOR cho ngõ ra = 1 khi hai đầu vào KHÁC nhau. Vì A và A\' luôn trái dấu nhau nên A ⊕ A\' = 1 (KHÔNG phải 0)! Ba đẳng thức còn lại (A⊕0=A, A⊕1=A\', A⊕A=0) đều đúng.',
        tip: 'XOR với 0 giữ nguyên (Buffer), XOR với 1 đảo bit (Inverter — dùng trong mạch cộng/trừ bù 2 B⊕SUB!).',
        distractors: 'A ⊕ A\' = 1, còn A · A\' = 0.'
      }
    },
    {
      id: 45, cat: 2, lo: 'L.O.1.2', source: 'Boolean Algebra — Enable/Disable Gating', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A signal A is fed to one input of a 2-input NOR gate, and a control signal E is fed to the other input. To let signal A pass through (inverted as A\'), what level must E be set to?',
      options: ['E = 0 (LOW)', 'E = 1 (HIGH)', 'E = A', 'Impossible with a NOR gate'],
      answer: 0,
      exp: {
        core: 'Với cổng NOR: Y = (A + E)\'. Khi E = 0: Y = (A + 0)\' = A\' (tín hiệu đi qua dạng đảo — Enabled!). Khi E = 1: Y = (A + 1)\' = 0 (bị khóa cố định ở mức 0 — Disabled!).',
        tip: 'OR / NOR được MỞ (Enable) khi E = 0, bị KHÓA khi E = 1. Ngược lại, AND / NAND được MỞ khi E = 1, bị KHÓA khi E = 0.',
        distractors: 'E = 1 sẽ khóa cổng NOR làm ngõ ra luôn bằng 0.'
      }
    },
    {
      id: 46, cat: 2, lo: 'L.O.1.2', source: 'SOP to NAND-NAND Conversion', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A two-level AND–OR logic circuit (SOP form) can be converted directly into a two-level all-NAND circuit by:',
      options: [
        'Replacing every AND gate and the final OR gate with NAND gates (inverting any single-literal inputs to the OR gate)',
        'Replacing only the AND gates with NAND gates and keeping the OR gate',
        'Replacing every gate with NOR gates',
        'Adding inverters at all inputs without changing the gates'
      ],
      answer: 0,
      exp: {
        core: 'Theo DeMorgan: AB + CD = ((AB)\' · (CD)\')\' = NAND(NAND(A,B), NAND(C,D)). Tức là thay tầng AND thứ nhất và cổng OR tầng hai bằng toàn bộ cổng NAND (nếu có biến đơn đi thẳng vào cổng OR thì phải đảo biến đó thành X\').',
        tip: 'SOP (AND–OR) ↔ NAND–NAND; POS (OR–AND) ↔ NOR–NOR!',
        distractors: 'B tạo ra (AB)\' + (CD)\' ≠ AB + CD; C là quy tắc cho POS (OR–AND → NOR–NOR).'
      }
    },
    {
      id: 47, cat: 2, lo: 'L.O.1.2', source: 'K-Map — Number of Essential Prime Implicants', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'For the 3-variable function F(A, B, C) = ∑m(0, 1, 2, 5, 6, 7), how many minimal 2-level SOP solutions of equal minimum cost exist?',
      options: ['1 unique solution', '2 equally minimal solutions', '3 equally minimal solutions', '4 equally minimal solutions'],
      answer: 1,
      exp: {
        core: 'Đây là vòng K-map kinh điển không có Essential Prime Implicant (mọi minterm đều nằm trong 2 cặp): {m0,m1}=A\'B\', {m1,m5}=B\'C, {m5,m7}=AC, {m6,m7}=AB, {m2,m6}=BC\', {m0,m2}=A\'C\'. Có đúng 2 cách chọn 3 cặp tối giản: (1) A\'B\' + AC + BC\' hoặc (2) A\'C\' + B\'C + AB.',
        tip: 'Dạng vòng 6 ô trên K-map 3 biến (bỏ 2 ô đối diện nhau m3=011 và m4=100) luôn có đúng 2 nghiệm tối giản tương đương!',
        distractors: 'Không có nghiệm duy nhất vì không có Essential Prime Implicant nào.'
      }
    },
    {
      id: 48, cat: 2, lo: 'L.O.1.2', source: 'Boolean Algebra — Minterm Count', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In a 4-variable Boolean function F(A, B, C, D), how many minterms are covered by the single product term A\'·C?',
      options: ['2 minterms', '4 minterms', '8 minterms', '1 minterm'],
      answer: 1,
      exp: {
        core: 'Hàm 4 biến có 2 biến bị khuyết trong tích A\'·C (là B và D). Mỗi biến khuyết có 2 giá trị (0 hoặc 1) ⇒ số minterm được phủ = 2² = 4 minterms (A=0, C=1 ⇒ 0010, 0011, 0110, 0111 = m2, m3, m6, m7).',
        tip: 'Công thức nhanh: Hàm n biến, tích có k biến ⇒ phủ đúng 2^(n−k) minterms (tương ứng kích thước nhóm trên K-map!).',
        distractors: 'A là cho tích 3 biến (2¹=2); C là cho tích 1 biến (2³=8); D là minterm đầy đủ 4 biến.'
      }
    }
  ];

  // Fix Q35 and Q40 so options & answers are 100.00% airtight mathematically!
  // Let's verify Q35: F(W,X,Y,Z) = (X+Y+Z')(W+Y+Z')(W+X'+Y) = Y + (X+Z')(W+Z')(W+X') = Y + (Z'+WX)(W+X') = Y + WZ' + X'Z' + WX = Y + WX + X'Z' (by consensus WZ' is absorbed by WX + X'Z'!).
  PART1[34].options = [
    'F = Y + WX + X\'Z\'',
    'F = Y + WX + XZ\'',
    'F = Y + W\'X + Z\'',
    'F = (Y + W)(Y + Z\')'
  ];
  PART1[34].answer = 0;
  PART1[34].exp = {
    core: 'Đặt Y ra ngoài theo luật phân phối (Y+A)(Y+B)(Y+C) = Y + ABC: F = Y + (X + Z\')(W + Z\')(W + X\'). Trước tiên (X + Z\')(W + Z\') = Z\' + WX. Nhân tiếp với (W + X\'): (Z\' + WX)(W + X\') = WZ\' + X\'Z\' + WX + WXX\' = WX + X\'Z\' + WZ\'. Theo định lý đồng thuận (Consensus: AB + A\'C + BC = AB + A\'C), tích WZ\' bị triệt tiêu ⇒ F = Y + WX + X\'Z\'!',
    tip: 'Kiểm tra nhanh tại Y=0, W=0, X=0, Z=0 (Z\'=1): Đề = (1)(1)(1) = 1. Thay vào A: 0 + 0 + 1·1 = 1 (đúng); B cho 0 (loại), D cho 0 (loại).',
    distractors: 'B sai tại W=0,X=0,Y=0,Z=0; C sai tại W=1,X=1,Y=0,Z=1.'
  };

  // Make Q40 strictly unique by setting d(0,2)
  PART1[39].stem = 'Simplify F(A, B, C, D) = ∑m(1, 3, 7, 11, 15) + ∑d(0, 2) to its simplest SOP form:';
  PART1[39].exp = {
    core: 'Trên K-map 4 biến: • Hàng A=0, B=0 gồm (0=d, 1=1, 2=d, 3=1) → gộp thành nhóm 4 ô A\'B\'! • Cột C=1, D=1 gồm (3=1, 7=1, 11=1, 15=1) → gộp thành nhóm 4 ô CD! Tổng 2 nhóm này phủ hết mọi minterm (1,3,7,11,15) với chỉ 4 literal ⇒ F = A\'B\' + CD (tối giản duy nhất)!',
    tip: 'Don\'t care (X) giúp mở rộng nhóm m(1,3) từ 2 ô lên 4 ô (A\'B\'), tiết kiệm hẳn 1 biến!',
    distractors: 'B (A\'D+CD) sai vì thiếu d(5) nên A\'D sẽ phủ nhầm m(5)=0; C (B\'D+CD) phủ nhầm m(9)=0.'
  };

  global.DS_QUESTIONS_P1 = PART1;
})(window);
