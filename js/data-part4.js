/* ==========================================================================
   CO1023 Digital Systems — Question Bank Part 4 (IDs 147–200)
   Category 7: Counters, 74163/191/293 & Glitches (30 questions)
   Category 8: Shift Registers, Ring/Johnson & Blind 74xx IC Mastery (24 questions)
   ========================================================================== */
(function (global) {
  'use strict';

  const PART4 = [
    // ==================== CATEGORY 7: COUNTERS, IC COUNTERS & GLITCHES (147–176) ====================
    {
      id: 147, cat: 7, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 1)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q1_counter',
      stem: 'Given the 4-bit asynchronous up-counter with J = K = 1, NGT clocks (Qa→CLK_B, Qb→CLK_C, Qc→CLK_D), and exact-1010 decode feeding active-low CLR\' (f_CLK = 160 kHz), determine the MOD of this counter:',
      options: ['MOD-10', 'MOD-16', 'MOD-12', 'None of the above'],
      answer: 0,
      exp: {
        core: 'Mạch là bộ đếm LÊN bất đồng bộ 4-bit (các FF kích cạnh xuống NGT và nối Q → CLK tầng kế tiếp). Mạch cổng tổ hợp phía trên giải mã đúng trạng thái QdQcQbQa = 1010₂ (= 10) để kích CLR\' = 0 xóa ngay về 0000. Do đó bộ đếm đi qua 10 trạng thái hợp lệ (0000 đến 1001) ⇒ MOD-10!',
        tip: 'Bộ đếm lên xóa tại trạng thái X = 1010₂ (10) ⇒ đếm 0..9 ⇒ MOD-10!',
        distractors: 'MOD-16 không có mạch xóa; MOD-12 xóa ở 1100 (12).'
      }
    },
    {
      id: 148, cat: 7, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 2)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q1_counter',
      stem: 'For the same MOD-10 counter, assume the initial state QdQcQbQa = 0000. After 6 clock pulses, what is QdQcQbQa?',
      options: ['0011', '0100', '0101', '0110'],
      answer: 3,
      exp: {
        core: 'Đếm lên từ 0000 (0) qua 6 xung clock: 0 → 1 → 2 → 3 → 4 → 5 → 6 = 0110₂ (Đáp án D)!',
        tip: '(0 + 6) mod 10 = 6 = 0110₂.',
        distractors: '0101 là sau 5 xung; 0100 là sau 4 xung.'
      }
    },
    {
      id: 149, cat: 7, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 3)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q1_counter',
      stem: 'For the same MOD-10 counter (which decodes ONLY the exact 4-bit state 1010 to trigger CLR\'), assume the initial state is QdQcQbQa = 1110 (decimal 14). After 6 clock pulses, what is QdQcQbQa?',
      options: ['0011', '0100', '0101', '0110'],
      answer: 1,
      exp: {
        core: 'SIÊU BẪY CÂU 3 ĐỀ 2024! Vì mạch dùng đủ 4 bit để giải mã RIÊNG trạng thái 1010 (10), nên khi khởi tạo ở 1110 (14 ≠ 1010), CLR\' KHÔNG bị kích hoạt! Bộ đếm tiếp tục đếm lên bình thường: • Ban đầu: 1110 (14) • Xung 1: 1111 (15) • Xung 2: 0000 (0 — tràn vòng 4-bit) • Xung 3: 0001 (1) • Xung 4: 0010 (2) • Xung 5: 0011 (3) • Xung 6: 0100 (4)! Đáp án B (0100)!',
        tip: 'Phân biệt cực kỳ quan trọng: Nếu dùng cổng 2 ngõ vào NAND(Qd, Qb) thì 1110 bị xóa tức thì về 0000 → sau 6 xung ra 0110. Nhưng ở đề 2024 có 3 cổng giải mã đủ 4 bit cho riêng 1010 nên 1110 đi qua 15 rồi quay về 0 → (14 + 6) mod 16 = 4 = 0100!',
        distractors: 'Option D (0110) là bẫy cho bạn nào tưởng 1110 bị xóa ngay về 0000.'
      }
    },
    {
      id: 150, cat: 7, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 4)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q1_counter',
      stem: 'For the same MOD-10 counter with input clock frequency f_CLK = 160 kHz, what is the frequency of the Qc output?',
      options: ['10 kHz', '16 kHz', '20 kHz', 'None of the above'],
      answer: 1,
      exp: {
        core: 'Liệt kê giá trị bit Qc trong trọn 1 chu kỳ MOD-10 (0..9): 0000(0), 0001(0), 0010(0), 0011(0), 0100(1), 0101(1), 0110(1), 0111(1), 1000(0), 1001(0). Ta thấy trong 10 xung CLK, Qc chỉ tạo đúng 1 xung (lên 1 ở trạng thái 4, xuống 0 ở trạng thái 8)! Do đó chu kỳ của Qc bằng đúng 10·T_CLK ⇒ f_Qc = 160 kHz / 10 = 16 kHz (Đáp án B)!',
        tip: 'ĐỪNG lấy 160 / 8 = 20 kHz! Quy tắc chia 2^(k+1) CHỈ đúng với bộ đếm đủ MOD-2ᴺ! Với MOD-10, cả Qd lẫn Qc đều lặp đúng 1 lần mỗi 10 xung ⇒ cùng tần số 160/10 = 16 kHz!',
        distractors: '20 kHz (160/8) là bẫy quên mạch bị reset tại 10; 10 kHz là của MOD-16 (160/16).'
      }
    },
    {
      id: 151, cat: 7, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 5)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q1_counter',
      stem: 'For the same MOD-10 counter, what is the duty cycle of the Qc output?',
      options: ['50%', '40%', '20%', 'None of the above'],
      answer: 1,
      exp: {
        core: 'Trong 10 trạng thái (0..9), bit Qc ở mức HIGH (1) tại đúng 4 trạng thái: 4 (0100), 5 (0101), 6 (0110), 7 (0111). Do đó Duty Cycle của Qc = 4 / 10 = 40% (Đáp án B)!',
        tip: 'Công thức Duty Cycle bất bại: (Số trạng thái bit đó = 1) / MOD × 100%! Ở MOD-10: Duty(Qd) = 2/10 = 20%, Duty(Qc) = 4/10 = 40%, Duty(Qb) = 4/10 = 40%, Duty(Qa) = 5/10 = 50%!',
        distractors: '20% là duty cycle của Qd (chỉ bằng 1 ở trạng thái 8 và 9); 50% là của Qa (hoặc MOD-16).'
      }
    },
    {
      id: 152, cat: 7, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 24)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'If a 3-bit counter counts in binary from 000 to 111 and has a clock input of 64 Hz, what is the frequency of the output signal after the last flip-flop?',
      options: ['2 Hz', '4 Hz', '8 Hz', '16 Hz'],
      answer: 2,
      exp: {
        core: 'Bộ đếm 3-bit từ 000 đến 111 có MOD = 2³ = 8. Tần số ngõ ra FF cuối cùng: f_out = f_CLK / MOD = 64 Hz / 8 = 8 Hz (Đáp án C)!',
        tip: 'f_last = f_CLK / MOD = 64 / 2³ = 8 Hz.',
        distractors: '16 Hz là FF thứ 2 (64/4); 4 Hz là của bộ đếm 4-bit (64/16).'
      }
    },
    {
      id: 153, cat: 7, lo: 'L.O.3.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 36)', isExam2024: true, isTrap: true, isBlindIC: true, pdfFixed: true, diagram: 'exam2024_q36_163_85',
      stem: 'In the 74ALS163 + 74HC85 circuit shown (c3c2c1c0 = 0011 = 3 loaded via LOAD\' = (QD · QC)\', CLR\' = 1, ENT = ENP = 1), what is the counting range of the 74ALS163?',
      options: [
        'To count from 0 to 15',
        'To count from 0 to 11',
        'To count from 3 to 11',
        'To count from 3 to 12'
      ],
      answer: 3,
      exp: {
        core: '⚠️ ĐÃ SỬA KEY PDF (PDF highlight nhầm C: 3 to 11)! Cổng NAND 2 ngõ vào nối QD và QC nên LOAD\' = 0 khi QDQC = 11 ⇒ trạng thái đầu tiên đạt được từ 3 là 1100₂ = 12! Vì 74ALS163 có chân LOAD\' ĐỒNG BỘ (Synchronous Load — Slide 28 & 33 Counters), trạng thái 12 KHÔNG bị xóa tức thì mà ĐƯỢC GIỮ TRỌN 1 CHU KỲ CLOCK, sau đó tới cạnh lên CLK tiếp theo mới nạp lại 0011 (3)! Do đó bộ đếm đếm từ 3 đến 12 (10 trạng thái: 3,4,5,6,7,8,9,10,11,12) ⇒ Đáp án D! (Điều này cũng khớp 100% với Câu 38: 6/10 = 60% và Câu 39: 3/10 = 30%!)',
        tip: 'BẮT BUỘC PHÂN BIỆT: 74ALS163 (Sync LOAD\') giữ luôn số 12 ⇒ đếm 3..12 (10 trạng thái). Nếu đề thay bằng 74ALS191 (Async LOAD\') thì số 12 bị xóa tức thì ⇒ mới là 3..11 (9 trạng thái)!',
        distractors: 'Option C (3 to 11) là bẫy nhầm 74ALS163 (Sync Load) với 74ALS191 (Async Load) — sinh viên trong file PDF đã mắc đúng bẫy này!'
      }
    },
    {
      id: 154, cat: 7, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 37)', isExam2024: true, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: 'exam2024_q36_163_85',
      stem: 'In the same 74ALS163 + 74HC85 circuit (c = 0011 = 3, B = d = 0110 = 6; X = O_A>B, Y = O_A<B, Z = O_A=B), assume at clock n, LOAD\' is activated. What is the value of XYZ after n+2 clock pulses?',
      options: ['XYZ = 100', 'XYZ = 011', 'XYZ = 010', 'XYZ = 001'],
      answer: 2,
      exp: {
        core: 'Tại thời điểm n: LOAD\' = 0 (bộ đếm đang ở trạng thái 12 = 1100). • Xung n+1: 74ALS163 nạp đồng bộ giá trị c = 0011 (3). • Xung n+2: đếm tăng lên 0100 (4). So sánh A = 4 với B = d = 6 trên 74HC85: A < B ⇒ X (A>B) = 0, Y (A<B) = 1, Z (A=B) = 0 ⇒ XYZ = 010 (Đáp án C)! (Ngay cả nếu hiểu n là lúc đã nạp xong 3 thì n+2 là 5, vẫn < 6 nên vẫn là 010!).',
        tip: 'A = 4 < B = 6 ⇒ chỉ chân Y = O(A<B) lên 1 ⇒ XYZ = 010.',
        distractors: '100 là A > B; 001 là A = B; 011 không thể xảy ra khi tầng thấp nối (0,0,1).'
      }
    },
    {
      id: 155, cat: 7, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 38)', isExam2024: true, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: 'exam2024_q36_163_85',
      stem: 'In the same 74ALS163 + 74HC85 circuit (counter cycles through 10 states: 3, 4, 5, 6, 7, 8, 9, 10, 11, 12; comparator reference d = 6), determine the duty cycle of X = O(A>B):',
      options: ['70%', '60%', '30%', 'None of the above'],
      answer: 1,
      exp: {
        core: 'Tổng số trạng thái trong 1 chu kỳ đếm = 10 (từ 3 đến 12). Ngõ ra X = O(A>B) = 1 khi A > 6, tức tại 6 trạng thái: {7, 8, 9, 10, 11, 12}. Do đó Duty Cycle của X = 6 / 10 = 60% (Đáp án B)!',
        tip: 'Đếm số lượng trong {3..12}: lớn hơn 6 có 6 số (7..12 → 60%), bằng 6 có 1 số (6 → 10%), nhỏ hơn 6 có 3 số (3,4,5 → 30%). Tổng 60+10+30 = 100%!',
        distractors: '70% là nếu đếm nhầm cả dấu bằng (A ≥ 6); 30% là duty cycle của Y.'
      }
    },
    {
      id: 156, cat: 7, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 39)', isExam2024: true, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: 'exam2024_q36_163_85',
      stem: 'In the same 74ALS163 + 74HC85 circuit (counting 3 to 12, d = 6), determine the duty cycle of Y = O(A<B):',
      options: ['70%', '60%', '30%', 'None of the above'],
      answer: 2,
      exp: {
        core: 'Ngõ ra Y = O(A<B) = 1 khi A < 6, tức tại đúng 3 trạng thái: {3, 4, 5} trong tổng số 10 trạng thái (3..12). Vậy Duty Cycle của Y = 3 / 10 = 30% (Đáp án C)!',
        tip: 'Nhỏ hơn 6 gồm {3, 4, 5} = 3 trạng thái trên 10 ⇒ 30%.',
        distractors: '60% là của X (A > B).'
      }
    },
    {
      id: 157, cat: 7, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 47)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q47_glitch',
      stem: 'In the 2-bit asynchronous D-FF up-counter shown (NGT CLK, DA=QA\', DB=QB\', QA drives CLK_B), let the initial state be QBQA = 11. Determine QBQA after 3 clock cycles:',
      options: ['QBQA = 00', 'QBQA = 01', 'QBQA = 10', 'QBQA = 11'],
      answer: 2,
      exp: {
        core: 'Mạch là bộ đếm LÊN bất đồng bộ 2-bit (NGT + QA → CLK_B): 00 → 01 → 10 → 11 → 00. Bắt đầu từ 11: • Xung 1: 00 • Xung 2: 01 • Xung 3: 10 ⇒ QBQA = 10 (Đáp án C)!',
        tip: '(3 + 3) mod 4 = 2 = 10₂.',
        distractors: '00 là sau 1 xung; 01 là sau 2 xung.'
      }
    },
    {
      id: 158, cat: 7, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 48)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q47_glitch',
      stem: 'In the same circuit, G1 = NAND(QA, QB), G2 = NAND(QA\', QB\'), and G3 is a bubbled-input OR gate (equivalent to NAND) combining G1 and G2. Determine the output X:',
      options: ['X = QA + QB', 'X = QA·QB', 'X = QA ⊕ QB', 'X = (QA ⊕ QB)\''],
      answer: 3,
      exp: {
        core: 'G1 = (QA·QB)\', G2 = (QA\'·QB\')\'. Cổng G3 là OR có bong bóng ở 2 ngõ vào: X = G1\' + G2\' = QA·QB + QA\'·QB\' = (QA ⊕ QB)\' (XNOR — Đáp án D)!',
        tip: 'Hai bong bóng gặp nhau ở dây nối G1→G3 và G2→G3 triệt tiêu nhau ⇒ mạch biến thẳng thành AND–OR của (QA·QB + QA\'·QB\') = XNOR!',
        distractors: 'C là XOR (thiếu dấu phủ định).'
      }
    },
    {
      id: 159, cat: 7, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 49)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q47_glitch',
      stem: 'For the same 2-bit ripple up-counter with output X = (QA ⊕ QB)\', in which transition does X exhibit a decoding GLITCH (brief spurious pulse)?',
      options: [
        'QBQA goes from 11 to 10',
        'QBQA goes from 01 to 10',
        'QBQA goes from 00 to 11',
        'QBQA goes from 10 to 01'
      ],
      answer: 1,
      exp: {
        core: 'Trong bộ đếm lên bất đồng bộ (ripple), các chuyển trạng thái hợp lệ là 00→01→10→11→00. Xét chuyển 01 → 10: • Trước cạnh: 01 ⇒ X = XNOR(0,1) = 0. • Do QA đổi trước (1→0), trong khoảng trễ t_pd của FF B, mạch lướt qua trạng thái giả 00! Tại 00 ⇒ X = XNOR(0,0) = 1! • Sau t_pd, QB lật 0→1 đạt trạng thái 10 ⇒ X tụt lại về 0! Vậy X xuất hiện xung nhiễu (Glitch 0→1→0) đúng ở chuyển 01 → 10 (Đáp án B)! (Lưu ý: tại 11→00, trạng thái giả là 10 cho X=0 nhưng X đang chuyển từ 1→1, ủa khoan: tại 11→00, 11→10→00 cũng có glitch 1→0→1 nhưng 11→00 không nằm trong 4 đáp án!).',
        tip: 'Glitch trong Ripple Counter chỉ xảy ra ở bước có ≥ 2 bit cùng đổi (01→10 qua 00, hoặc 11→00 qua 10)! Nhìn 4 đáp án chỉ có B (01→10) là bước đếm lên có 2 bit đổi!',
        distractors: 'A, C, D thậm chí không phải các bước chuyển trạng thái hợp lệ của bộ đếm lên 2-bit!'
      }
    },
    {
      id: 160, cat: 7, lo: 'L.O.3.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 50)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q50_fsm',
      stem: 'Using the 3-bit state diagram shown (A = MSB, C = LSB; 000→001→010→011→100→000, with 111→100, 101→010, 110→010), design with JK Flip-Flops in the SIMPLEST SOP form. What are JA and KA?',
      options: [
        'JA = C·B + A ; KA = (C·B)\'',
        'JA = C·B·A\' ; KA = C\' + B\'',
        'JA = C·B ; KA = C\' + B\'',
        'None of the above'
      ],
      answer: 2,
      exp: {
        core: 'Lập bảng kích thích cho bit A (MSB): • Khi A=0: 000→0 (JA=0), 001→0 (0), 010→0 (0), 011→1 (JA=1). Với A=1 thì JA = X. Nhóm 2 ô (011, 111) trên K-map ⇒ JA = B·C! • Khi A=1: 100→0 (KA=1), 101→0 (1), 110→0 (1), 111→1 (KA=0). Với A=0 thì KA = X. Trên K-map chỉ có đúng ô (111) bằng 0 (còn lại 1 hoặc X) ⇒ KA = B\' + C\'! Đáp án C (JA = C·B; KA = C\' + B\') là dạng SOP TỐI GIẢN NHẤT!',
        tip: 'Cẩn thận bẫy Option A: JA = CB + A cũng đúng bảng chân trị (nhờ don\'t care ở A=1) nhưng KHÔNG tối giản, và KA = (C·B)\' không phải dạng SOP!',
        distractors: 'A không tối giản và (CB)\' không ở dạng SOP; B chưa rút gọn A\' nhờ don\'t care.'
      }
    },
    {
      id: 161, cat: 7, lo: 'L.O.3.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 51)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q50_fsm',
      stem: 'For the same 3-bit state diagram (A = MSB, C = LSB), determine the simplest SOP forms of JB and KB:',
      options: [
        'JB = KB = C',
        'JB = KB = C\'',
        'JB = C + B ; KB = C + B\'',
        'JB = A ; KB = C'
      ],
      answer: 0,
      exp: {
        core: 'Xét bit B (bit giữa): • Khi B=0: 000→0 (JB=0), 001→1 (JB=1), 100→0 (JB=0), 101→1 (JB=1). Thấy ngay JB = C! • Khi B=1: 010→1 (KB=0), 011→0 (KB=1), 110→1 (KB=0), 111→0 (KB=1). Thấy ngay KB = C! Vậy JB = KB = C (Đáp án A)!',
        tip: 'Kiểm tra siêu nhanh: B luôn đổi khi C=1 và giữ nguyên khi C=0 ⇒ hoạt động như T-FF với T = C ⇒ JB = KB = C!',
        distractors: 'B đảo ngược (C\'); C không tối giản.'
      }
    },
    {
      id: 162, cat: 7, lo: 'L.O.3.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 52)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q50_fsm',
      stem: 'For the same 3-bit state diagram (A = MSB, C = LSB), determine the simplest SOP forms of JC and KC:',
      options: [
        'JC = A ; KC = A\'',
        'JC = A\' ; KC = 1',
        'JC = A\'·C\' ; KC = 1',
        'JC = (A + C)\' ; KC = A\' + C'
      ],
      answer: 1,
      exp: {
        core: 'Xét bit C (LSB): • Khi C=0: 000→1 (JC=1), 010→1 (JC=1), 100→0 (JC=0), 110→0 (JC=0). Với C=1 thì JC=X ⇒ JC = A\'! • Khi C=1: 001→0 (KC=1), 011→0 (KC=1), 101→0 (KC=1), 111→0 (KC=1). Tất cả ô C=1 đều bằng 1 (còn C=0 là X) ⇒ KC = 1! Vậy JC = A\'; KC = 1 (Đáp án B)!',
        tip: 'Mọi trạng thái lẻ (C=1) đều chuyển sang trạng thái chẵn (C⁺=0) ⇒ KC = 1 ngay lập tức!',
        distractors: 'C chưa rút gọn C\' nhờ don\'t care (không phải dạng tối giản nhất!).'
      }
    },
    {
      id: 163, cat: 7, lo: 'L.O.2.2', source: 'Final Review 2026 — Slide 5 (MOD-6 Ripple Counter)', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: 'mod6_ripple_glitch',
      stem: 'An asynchronous MOD-6 up-counter uses 3 NGT JK Flip-Flops (J=K=1, active-low CLR\') with NAND(Q2, Q1) driving CLR\'. If f_CLK = 24 kHz, what are the frequency and ideal duty cycle of Q2 (MSB)?',
      options: [
        'f_Q2 = 4 kHz, Duty cycle = 33.3% (1/3)',
        'f_Q2 = 4 kHz, Duty cycle = 50%',
        'f_Q2 = 3 kHz, Duty cycle = 33.3%',
        'f_Q2 = 6 kHz, Duty cycle = 50%'
      ],
      answer: 0,
      exp: {
        core: 'Trạng thái hợp lệ của MOD-6: 000(0), 001(1), 010(2), 011(3), 100(4), 101(5) → [110 xóa tức thì về 000]. • Tần số Q2 = f_CLK / MOD = 24 kHz / 6 = 4 kHz. • Q2 = 1 chỉ ở 2 trạng thái (100 và 101) trong tổng 6 trạng thái ⇒ Duty cycle = 2/6 = 1/3 ≈ 33.3%!',
        tip: 'MOD-6: Q2 sáng ở 4 và 5 (2/6 = 33.3%); Q1 sáng ở 2 và 3 (2/6 = 33.3% + 1 gai glitch tại 6!); Q0 sáng ở 1,3,5 (3/6 = 50%)!',
        distractors: 'B nhầm duty cycle = 50%; C chia nhầm cho 8 (24/8 = 3 kHz).'
      }
    },
    {
      id: 164, cat: 7, lo: 'L.O.2.2', source: 'Final Review 2026 — Slide 5c (Transient Glitch)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'mod6_ripple_glitch',
      stem: 'In the asynchronous MOD-6 up-counter (resetting at 110 via NAND(Q2, Q1) → CLR\'), during the transition from count 5 (101) to count 0 (000), which flip-flop output exhibits a brief HIGH transient spike (glitch)?',
      options: ['Q1', 'Q0', 'Q2', 'None of the outputs'],
      answer: 0,
      exp: {
        core: 'Tại count 5 (Q2Q1Q0 = 101): xung thứ 6 làm Q0 rơi 1→0 → kích cạnh xuống cho Q1 nhảy 0→1 → mạch vào trạng thái tạm thời 110! Khi Q2=1 và Q1=1, cổng NAND tụt xuống 0 kích CLR\' xóa toàn bộ về 000, kéo Q1 tụt ngay từ 1 về 0! Do đó Q1 xuất hiện gai xung dương ngắn (0→1→0), còn ngõ ra NAND xuất hiện gai xung âm (1→0→1)!',
        tip: 'Xem hình Slide 9 (Counters & Registers): ở MOD-6, đường B (Q1) luôn có gai nhọn ở các xung 6, 12, 18...!',
        distractors: 'Q2 vốn đã đang ở mức 1 từ count 4 nên chỉ rơi 1→0 (không có gai dương).'
      }
    },
    {
      id: 165, cat: 7, lo: 'L.O.2.2', source: 'Counters Slides — Slide 33 (74ALS163 vs 74ALS191)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: 'counter_163_vs_191',
      stem: 'Both a 74ALS163 and a 74ALS191 are wired identically to load 0001 (1) via a NAND gate detecting 1100 (12) connected to LOAD\'. What MOD counters do the 74ALS163 and 74ALS191 produce, respectively?',
      options: [
        '74ALS163 → MOD-12 (0001 to 1100); 74ALS191 → MOD-11 (0001 to 1011, with 1100 temporary)',
        '74ALS163 → MOD-11; 74ALS191 → MOD-12',
        'Both produce MOD-12',
        'Both produce MOD-11'
      ],
      answer: 0,
      exp: {
        core: 'Slide 33 (Counters & Registers) — VÍ DỤ KINH ĐIỂN RA THI! • 74ALS163 có LOAD\' ĐỒNG BỘ ⇒ giữ trạng thái 1100 (12) trọn 1 chu kỳ rồi mới nạp 0001 ⇒ 12 trạng thái (1..12) = MOD-12! • 74ALS191 có LOAD\' BẤT ĐỒNG BỘ ⇒ vừa chạm 1100 (12) lập tức nạp 0001 ngay ⇒ 11 trạng thái ổn định (1..11) = MOD-11!',
        tip: 'Sync Load (74160–163): TÍNH CẢ trạng thái giải mã! Async Load (74190–191, 74193): KHÔNG TÍNH trạng thái giải mã (nó chỉ là glitch)!',
        distractors: 'B đảo ngược Sync và Async giữa 163 và 191.'
      }
    },
    {
      id: 166, cat: 7, lo: 'L.O.2.2', source: 'Counters Slides — Slide 28 (74ALS160–163 Family)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'Which exact pair of ICs in the 74ALS160–74ALS163 family are MOD-16 binary counters, and which one of that pair has SYNCHRONOUS clear?',
      options: [
        '74ALS161 and 74ALS163 are MOD-16; 74ALS163 has Synchronous Clear',
        '74ALS160 and 74ALS162 are MOD-16; 74ALS162 has Synchronous Clear',
        '74ALS161 and 74ALS163 are MOD-16; 74ALS161 has Synchronous Clear',
        '74ALS162 and 74ALS163 are MOD-16; 74ALS163 has Asynchronous Clear'
      ],
      answer: 0,
      exp: {
        core: 'Bảng vàng 4 anh em 74160–74163 (Slide 28): • Chẵn (160, 162) = MOD-10 (BCD); Lẻ (161, 163) = MOD-16 (Binary)! • Nhóm nhỏ (160, 161) = Async CLR\'; Nhóm lớn (162, 163) = Sync CLR\'! • CẢ 4 CON ĐỀU CÓ SYNC LOAD\' và PGT CLK!',
        tip: 'Mẹo thuộc 160-161-162-163 trong 3 giây: LẺ = 16 (161, 163), CHẴN = 10 (160, 162); Hai em đầu (60,61) = Async CLR, Hai anh sau (62,63) = Sync CLR!',
        distractors: 'B và C đảo ngược chẵn/lẻ và async/sync.'
      }
    },
    {
      id: 167, cat: 7, lo: 'L.O.2.2', source: 'Counters Slides — Slide 30 (74HC160–163 ENT vs ENP)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'A 74HC160 decade counter is currently at its terminal count 1001 (9) with ENT = 1 and ENP = 1 (so RCO = 1). What happens to RCO if ENP is pulled LOW (0) while ENT stays HIGH (1)?',
      options: [
        'Counting stops, and RCO REMAINS HIGH (1) because ENP does not affect RCO',
        'Counting stops, and RCO immediately drops to LOW (0)',
        'The counter continues counting normally',
        'The counter asynchronously clears to 0000'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 30 (Counters & Registers): Chân RCO = (Terminal Count) · ENT! Do đó kéo ENT = 0 mới kéo RCO về 0 (dùng để nối tầng cascade qua RCO → ENT), còn kéo ENP = 0 chỉ dừng đếm chứ KHÔNG ảnh hưởng RCO!',
        tip: 'RCO chỉ phụ thuộc ENT (Enable Trickle), KHÔNG phụ thuộc ENP (Enable Parallel)!',
        distractors: 'B là lỗi nhầm vai trò của ENP và ENT.'
      }
    },
    {
      id: 168, cat: 7, lo: 'L.O.2.2', source: 'Counters Slides — Slide 31–32 (74ALS190/191)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'On a 74ALS190 / 74ALS191 synchronous Up/Down counter, what control levels on LOAD\', CTEN\', and D/U\' make the chip COUNT UP on rising clock edges?',
      options: [
        'LOAD\' = 1, CTEN\' = 0, D/U\' = 0',
        'LOAD\' = 1, CTEN\' = 0, D/U\' = 1',
        'LOAD\' = 1, CTEN\' = 1, D/U\' = 0',
        'LOAD\' = 0, CTEN\' = 0, D/U\' = 0'
      ],
      answer: 0,
      exp: {
        core: 'Theo bảng chân trị Slide 31 (74ALS190–191): • LOAD\' = 1 (không nạp) • CTEN\' = 0 (active-LOW count enable!) • D/U\' = 0 là COUNT UP (chữ U có dấu gạch ngang nên tích cực thấp!), còn D/U\' = 1 là COUNT DOWN!',
        tip: 'Cẩn thận ký hiệu D/Ū trên 74190/191: 0 = UP, 1 = DOWN (ngược với Up/Down̄ trên Slide 24 là 1 = UP, 0 = DOWN!).',
        distractors: 'B làm chip đếm XUỐNG; C tắt đếm (No change); D nạp bất đồng bộ (Async Load).'
      }
    },
    {
      id: 169, cat: 7, lo: 'L.O.2.2', source: 'Counters Slides — Slide 15–16 (74LS293)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: 'ic_74ls293_block',
      stem: 'To wire a 74LS293 IC as a MOD-10 (decade) ripple counter with a 10 kHz clock on CP0\', which external connections are required and what is the frequency at Q3?',
      options: [
        'Connect Q0 → CP1\', Q3 → MR1, Q1 → MR2; f_Q3 = 1 kHz',
        'Connect Q0 → CP1\', Q3 → MR1, Q2 → MR2; f_Q3 = 1 kHz',
        'Connect Q0 → CP1\', MR1 = MR2 = 0; f_Q3 = 625 Hz',
        'Connect Q3 → CP1\', Q2 → MR1, Q0 → MR2; f_Q3 = 1 kHz'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 15–16 (Counters & Registers): (1) Nối Q0 → CP1\' để ghép MOD-2 và MOD-8 thành bộ đếm 4-bit. (2) Muốn MOD-10, reset tại 1010₂ (Q3=1, Q1=1). Vì MR1 và MR2 nối vào cổng NAND nội (tích cực CAO cả 2), ta nối Q3 → MR1 và Q1 → MR2! (3) f_Q3 = 10 kHz / 10 = 1 kHz!',
        tip: '74LS293 có 2 chân reset MR1, MR2 tích cực CAO (AND nhau): MOD-10 (1010) nối Q3, Q1; MOD-12 (1100) nối Q3, Q2; MOD-16 nối MR1=MR2=GND!',
        distractors: 'B (Q3, Q2 → 1100) tạo ra MOD-12; C tạo ra MOD-16 (625 Hz).'
      }
    },
    {
      id: 170, cat: 7, lo: 'L.O.2.2', source: 'Counters Slides — Slide 6 & 20 (Ripple vs Sync F_max)', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A 4-bit ripple counter and a 4-bit synchronous counter both use Flip-Flops with t_pd(FF) = 25 ns (and the sync counter uses AND gates with t_pd(AND) = 10 ns). Compare their maximum clock frequencies F_max:',
      options: [
        'Ripple: F_max = 10 MHz ; Sync: F_max ≈ 28.57 MHz',
        'Ripple: F_max = 40 MHz ; Sync: F_max = 10 MHz',
        'Ripple: F_max = 28.57 MHz ; Sync: F_max = 10 MHz',
        'Both have F_max = 10 MHz'
      ],
      answer: 0,
      exp: {
        core: '• Ripple Counter (Slide 6): T_min = N × t_pd = 4 × 25 = 100 ns ⇒ F_max = 1 / 100 ns = 10 MHz! • Synchronous Counter (Slide 20): T_min = t_pd(FF) + t_pd(AND) = 25 + 10 = 35 ns (không nhân N!) ⇒ F_max = 1000 / 35 ≈ 28.57 MHz!',
        tip: 'Ripple trễ cộng dồn N × t_pd(FF). Sync chỉ trễ 1×t_pd(FF) + 1×t_pd(AND) nên chạy nhanh hơn nhiều khi N lớn!',
        distractors: 'B đảo ngược tốc độ giữa Ripple và Sync.'
      }
    },
    {
      id: 171, cat: 7, lo: 'L.O.2.2', source: 'Exercise 2 — Q9 (MOD & Counting Range)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A binary counter is pulsed by an 8.192 MHz clock signal, and the output frequency from the last flip-flop is 4 kHz. What are the MOD number and the counting range?',
      options: [
        'MOD = 2048; range 0 to 2047 (11 Flip-Flops)',
        'MOD = 2048; range 0 to 2048 (11 Flip-Flops)',
        'MOD = 1024; range 0 to 1023 (10 Flip-Flops)',
        'MOD = 4096; range 0 to 4095 (12 Flip-Flops)'
      ],
      answer: 0,
      exp: {
        core: 'MOD = f_CLK / f_out = 8,192,000 Hz / 4,000 Hz = 2048 = 2¹¹ ⇒ cần 11 Flip-Flop, dải đếm từ 0 đến (2048 − 1) = 2047!',
        tip: 'Nhớ: MOD-M luôn đếm từ 0 đến M − 1 (đừng nhầm 0 đến M!).',
        distractors: 'B ghi sai dải 0..2048 (đó là 2049 trạng thái!).'
      }
    },
    {
      id: 172, cat: 7, lo: 'L.O.2.2', source: 'Counters Slides — Slide 11 (Decade vs BCD)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'What is the precise difference between a "Decade counter" and a "BCD counter"?',
      options: [
        'A decade counter is ANY MOD-10 counter regardless of state sequence, whereas a BCD counter specifically counts in binary from 0000 to 1001',
        'A BCD counter has 16 states, whereas a decade counter has 10 states',
        'A decade counter must be asynchronous, whereas a BCD counter must be synchronous',
        'There is no difference; the terms are 100% synonymous for every sequence'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 11 (Counters & Registers): Mọi bộ đếm có 10 trạng thái phân biệt (bất kể thứ tự, kể cả Johnson MOD-10) đều là Decade counter. BCD counter là tập con đặc biệt của Decade counter đếm đúng chuỗi nhị phân 0000 → 1001.',
        tip: 'Mọi BCD counter đều là Decade counter, nhưng KHÔNG phải mọi Decade counter đều là BCD counter!',
        distractors: 'D là hiểu nhầm phổ biến.'
      }
    },
    {
      id: 173, cat: 7, lo: 'L.O.3.2', source: 'Lab 3 CO1024 — Ex 1 & Ex 2 (PGT 7474 Ripple Counter)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'To design a MOD-16 asynchronous UP counter using ONLY positive-edge-triggered (PGT) D Flip-Flops (7474 ICs, no extra gates), how must each stage be wired?',
      options: [
        'Connect Q\' → D on every FF, and connect Q\' of each lower FF to the CLK of the next higher FF',
        'Connect Q\' → D on every FF, and connect Q of each lower FF to the CLK of the next higher FF',
        'Connect Q → D on every FF, and connect Q\' to the next CLK',
        'Connect all CLK inputs together to the master clock'
      ],
      answer: 0,
      exp: {
        core: 'Bẫy cực lớn từ Lab 3 (7474 là PGT — cạnh LÊN)! Muốn đếm LÊN, tầng trên phải lật khi tầng dưới rơi từ 1 → 0 (tức lúc Q\' nhảy LÊN 0 → 1!). Vì 7474 kích cạnh LÊN, ta PHẢI nối Q\' tầng dưới vào CLK tầng trên! (Nếu nối Q vào CLK cạnh lên sẽ thành bộ đếm XUỐNG!).',
        tip: 'Quy tắc vàng Ripple Counter: NGT + Q→CLK = UP; PGT + Q\'→CLK = UP! (Cùng dấu: NGT đi với Q, PGT đi với Q\' để đếm LÊN!).',
        distractors: 'Option B tạo ra bộ đếm XUỐNG (Down counter) vì 7474 là cạnh lên!'
      }
    },
    {
      id: 174, cat: 7, lo: 'L.O.2.2', source: 'Final Review 2026 — Slide 4 (Sync Counter 3..10)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'To design a synchronous counter with the repeating sequence 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10 → 3 (with all invalid states going to 3), how many JK Flip-Flops are required, and what is the counter\'s MOD?',
      options: [
        '4 JK Flip-Flops; MOD-8',
        '3 JK Flip-Flops; MOD-8',
        '4 JK Flip-Flops; MOD-10',
        '4 JK Flip-Flops; MOD-11'
      ],
      answer: 0,
      exp: {
        core: 'Chuỗi gồm 8 trạng thái hợp lệ {3,4,5,6,7,8,9,10} ⇒ MOD = 8. Tuy nhiên giá trị lớn nhất cần biểu diễn trực tiếp là số 10 (1010₂) đòi hỏi 4 bit ⇒ bắt buộc dùng 4 JK Flip-Flop (có 8 trạng thái không sử dụng)!',
        tip: 'Số FF phụ thuộc GIÁ TRỊ LỚN NHẤT (10 > 7 ⇒ 4 FF), còn MOD phụ thuộc SỐ TRẠNG THÁI trong chu trình (8 trạng thái ⇒ MOD-8)!',
        distractors: 'B (3 FF) chỉ biểu diễn tối đa đến 7 (111₂), không thể chứa 8, 9, 10!'
      }
    },
    {
      id: 175, cat: 7, lo: 'L.O.3.2', source: 'Counters Slides — Slide 34 (Cascading 74ALS163)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'When cascading two 74ALS163 synchronous counters to form an 8-bit MOD-256 synchronous counter, how are the clocks and carry/enable pins connected?',
      options: [
        'Both chips share the SAME CLK; RCO of stage 1 connects to ENT of stage 2 (with ENP of stage 2 tied HIGH)',
        'RCO of stage 1 connects to the CLK input of stage 2',
        'QD of stage 1 connects to CLK of stage 2',
        'Both RCO pins are ANDed together'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 34 (Counters & Registers): Để giữ tính ĐỒNG BỘ hoàn toàn, cả 2 chip 74ALS163 nối chung 1 xung CLK! Chân RCO (Ripple Carry Out) của tầng 1 nối vào chân ENT của tầng 2 — tầng 2 chỉ tăng thêm 1 đúng tại cạnh lên CLK khi tầng 1 đạt 1111 (RCO = 1)!',
        tip: 'Nối tầng đồng bộ 74163: Chung CLK + RCO(thấp) → ENT(cao)!',
        distractors: 'B và C phá hỏng tính đồng bộ (biến thành mạch ripple).'
      }
    },
    {
      id: 176, cat: 7, lo: 'L.O.3.2', source: 'Counters Slides — Slide 17 & 22 (MOD-60 Counter)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In a 6-bit synchronous MOD-60 up-counter (Q5..Q0) using active-low async CLR\', which outputs must be connected to the reset NAND gate so the counter resets at count 60?',
      options: [
        'Q5, Q4, Q3, Q2 (since 60 = 111100₂)',
        'Q5, Q4, Q2, Q1 (since 54 = 110110₂)',
        'Q5, Q4, Q3, Q1, Q0',
        'Q5, Q3, Q2, Q0'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 22 (Counters & Registers): 60₁₀ = 32 + 16 + 8 + 4 = 111100₂ ⇒ các bit bằng 1 tại số 60 là Q5, Q4, Q3, Q2! Nối 4 chân này vào cổng NAND 4 ngõ vào nối CLR\' để reset tại 60 (đếm 0..59).',
        tip: 'Chuyển nhanh 60 = 64 − 4 = 111111 − 000011 = 111100₂ ⇒ nối 4 bit cao Q5, Q4, Q3, Q2!',
        distractors: 'Các đáp án khác không tương ứng với 111100₂.'
      }
    },

    // ==================== CATEGORY 8: SHIFT REGISTERS, RING/JOHNSON & BLIND 74xx ICs (177–200) ====================
    {
      id: 177, cat: 8, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 25)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Given 8-bit shift register X = 10101111₂ and 8-bit shift register Y = 00001111₂. MSB of X connects to LSB of Y, and Data input = LOW (0) connects to LSB of X. After shifting left ten (10) clock cycles, what are the values of Y and X?',
      options: [
        '00101011₂ (Y)  00000000₂ (X)',
        '00000000₂ (Y)  10101100₂ (X)',
        '10111100₂ (Y)  00000000₂ (X)',
        'None of the above'
      ],
      answer: 2,
      exp: {
        core: 'Ghép thành thanh ghi 16-bit [Y | X] = 00001111_10101111. Dịch trái 10 nhịp (đẩy 10 bit 0 từ phải vào): • Sau 8 nhịp: toàn bộ 8 bit cũ của X (10101111) đã sang nằm gọn trong Y, còn X = 00000000! • Dịch trái thêm 2 nhịp nữa (tổng 10 nhịp): 2 bit đầu của Y (10) bị đẩy rơi ra ngoài, 2 bit 0 từ X vào cuối Y ⇒ Y = 10111100₂, X = 00000000₂ (Đáp án C)!',
        tip: 'Mẹo 3 giây cho 10 nhịp dịch trái trên 2 thanh ghi 8-bit: X chắc chắn = 00000000; còn Y lấy 6 bit cuối của X (101111) ghép thêm 2 số 0 ở đuôi ⇒ 10111100!',
        distractors: 'A là dịch trái chỉ 6 nhịp; B dịch nhầm chiều sang phải!'
      }
    },
    {
      id: 178, cat: 8, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 28)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'What type of register would have a complete binary number shifted in one bit at a time and have all the stored bits shifted out one bit at a time?',
      options: [
        'Parallel-in, Parallel-out (PIPO)',
        'Parallel-in, Serial-out (PISO)',
        'Serial-in, Parallel-out (SIPO)',
        'Serial-in, Serial-out (SISO)'
      ],
      answer: 3,
      exp: {
        core: 'Vào từng bit một (one bit at a time) = Serial-in; Ra từng bit một (one bit at a time) = Serial-out ⇒ Serial-in, Serial-out (SISO — Đáp án D)!',
        tip: 'Từng bit = Serial; Tất cả bit cùng lúc = Parallel.',
        distractors: 'PIPO = vào/ra đồng thời; PISO = 74165; SIPO = 74164.'
      }
    },
    {
      id: 179, cat: 8, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 29)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In contrast to a binary counter, how many EXTRA Flip-Flops does a Johnson counter use if both counters are MOD-32?',
      options: ['5', '8', '11', '16'],
      answer: 2,
      exp: {
        core: '• Binary counter MOD-32 cần ⌈log₂(32)⌉ = 5 Flip-Flop. • Johnson (Twisted Ring) counter có MOD = 2N ⇒ muốn MOD-32 cần N = 32 / 2 = 16 Flip-Flop. • Số Flip-Flop DÙNG THÊM (extra) = 16 − 5 = 11 Flip-Flop (Đáp án C)!',
        tip: 'Đọc thật kỹ chữ "EXTRA" (dùng THÊM bao nhiêu FF): lấy số FF của Johnson (M/2 = 16) TRỪ số FF của Binary (log₂M = 5) = 11!',
        distractors: '16 là tổng số FF của Johnson (quên trừ 5!); 5 là số FF của Binary.'
      }
    },
    {
      id: 180, cat: 8, lo: 'L.O.2.2', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 30)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: 'johnson_4bit',
      stem: 'At the n-th clock pulse, a 4-bit Johnson counter sequence is Q3=0, Q2=1, Q1=1, Q0=1 (where Q0 is LSB, the last FF whose Q0\' feeds back to D3). At the (n+3)-th clock pulse, the sequence is:',
      options: [
        'Q3=0, Q2=0, Q1=0, Q0=1',
        'Q3=1, Q2=1, Q1=1, Q0=0',
        'Q3=1, Q2=1, Q1=0, Q0=0',
        'None of the above'
      ],
      answer: 3,
      exp: {
        core: '⚠️ BẪY CHẾT NGƯỜI CÂU 30 ĐỀ 2024! Q0 là FF cuối nên Q0\' hồi tiếp vào FF đầu Q3 (dịch phải Q3→Q2→Q1→Q0, giống hệt Slide 59 Counters & Registers!). Dò từ xung n: Q3Q2Q1Q0 = 0111: • Xung n+1: Q0\'=0 vào Q3 ⇒ 0011 • Xung n+2: Q0\'=0 vào Q3 ⇒ 0001 • Xung n+3: Q0\'=0 vào Q3 ⇒ 0000! Vì 0000 không có trong A, B, C ⇒ Đáp án D (None of the above)!',
        tip: 'Chuỗi 4-bit Johnson chuẩn (8 trạng thái): 0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000. Từ 0111 tiến 3 bước về đúng 0000!',
        distractors: 'A (0001) là xung n+2; C (1100) là bẫy cực độc nếu bạn dịch ngược chiều sang trái!'
      }
    },
    {
      id: 181, cat: 8, lo: 'L.O.2.2', source: 'Final Review 2026 — Slide 6 (4-bit Left-Shift Register)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A 4-bit left-shift register (Q3 Q2 Q1 Q0) is initially 0000. Serial data enters at Q0 in the order 1, 0, 1, 1, 0. What is Q3Q2Q1Q0 after the 5th active clock edge?',
      options: ['0110', '1011', '01101', '1101'],
      answer: 0,
      exp: {
        core: 'Dịch trái (D0 = Din, D1 = Q0, D2 = Q1, D3 = Q2): • Ban đầu: 0000 • Edge 1 (vào 1): 0001 • Edge 2 (vào 0): 0010 • Edge 3 (vào 1): 0101 • Edge 4 (vào 1): 1011 • Edge 5 (vào 0): 0110! (Bit 1 đầu tiên đã trôi ra khỏi Q3!).',
        tip: 'Sau k ≥ 4 xung, thanh ghi 4-bit dịch trái luôn chứa ĐÚNG 4 bit cuối cùng của chuỗi nhập (theo đúng thứ tự): 4 bit cuối của [1, 0, 1, 1, 0] là 0110!',
        distractors: '1011 là sau xung thứ 4.'
      }
    },
    {
      id: 182, cat: 8, lo: 'L.O.2.2', source: 'Counters Slides — Slide 57–58 (Ring Counter)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A 4-bit Ring Counter (Q0 fed directly back to D3 without inversion) is initialized to Q3Q2Q1Q0 = 1000. What is its MOD number, and what happens if it accidentally starts at 0000?',
      options: [
        'MOD-4 (1000→0100→0010→0001→1000); starting at 0000 locks it in 0000 forever',
        'MOD-8; starting at 0000 self-recovers to 1000',
        'MOD-16; starting at 0000 counts normally',
        'MOD-4; starting at 0000 automatically jumps to 0001'
      ],
      answer: 0,
      exp: {
        core: 'Ring counter N-bit chỉ dịch vòng 1 bit 1 duy nhất qua N FF ⇒ MOD = N (4-bit → MOD-4). Không có cổng đảo ở đường hồi tiếp nên nếu khởi tạo ở 0000, số 0 quay vòng mãi mãi (bị treo/lock-up)! (Trái với Johnson counter có thể bắt đầu từ 0000!).',
        tip: 'Ring Counter: MOD = N, BẮT BUỘC khởi tạo đúng 1 bit 1 (0000 bị treo!). Johnson Counter: MOD = 2N, khởi tạo 0000 chạy bình thường!',
        distractors: 'B mô tả Johnson counter.'
      }
    },
    {
      id: 183, cat: 8, lo: 'L.O.2.2', source: 'Counters Slides — Slide 53 (74HC165 PISO)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'An exam schematic uses an unlabeled 74HC165 (74ALS165) IC. What type of IC is it, how is parallel loading performed, and which outputs are externally accessible?',
      options: [
        '8-bit PISO shift register; asynchronous parallel load when SH/LD\' = 0; only Q7 and Q7\' are accessible',
        '8-bit SIPO shift register; synchronous load; all Q0–Q7 are accessible',
        '4-bit bidirectional universal shift register; Q0–Q3 accessible',
        '8-bit PIPO latch with tri-state outputs'
      ],
      answer: 0,
      exp: {
        core: 'THUỘC LÒNG IC 74165 (Slide 53 Counters & Registers): • 8-bit Parallel-In / Serial-Out (PISO). • Nạp song song P0..P7 BẤT ĐỒNG BỘ khi SH/LD\' = 0 (không cần clock!). • Dịch phải khi SH/LD\' = 1, CP INH = 0 và có cạnh lên CP. • CHỈ truy xuất được 2 chân ra cuối cùng là Q7 và Q7\'!',
        tip: 'Phân biệt nhanh cặp 74164 vs 74165: 164 = SIPO (ra đủ Q0..Q7); 165 = PISO (nạp P0..P7, chỉ ra Q7, Q7\')!',
        distractors: 'B là 74164; C là 74194; D là 74373.'
      }
    },
    {
      id: 184, cat: 8, lo: 'L.O.2.2', source: 'Counters Slides — Slide 55 (74ALS164 SIPO)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'On an unlabeled 74ALS164 / 74HC164 IC, what is its function and how are its two serial data inputs (A and B) combined internally?',
      options: [
        '8-bit SIPO shift register; A and B are combined through an internal 2-input AND gate (Data = A · B)',
        '8-bit PISO shift register; A and B are ORed together',
        '4-bit synchronous counter; A and B are preset inputs',
        '8-bit PIPO register; A and B are tri-state enable pins'
      ],
      answer: 0,
      exp: {
        core: 'IC 74ALS164 / 74HC164 (Slide 55) là thanh ghi dịch 8-bit SIPO (Serial-In, Parallel-Out): cả 8 ngõ ra Q0..Q7 đều đưa ra ngoài; hai ngõ vào nối tiếp A và B nối qua cổng AND nội (Data = A·B, giúp dùng 1 chân làm data và chân kia làm chân Enable!); có chân xóa bất đồng bộ tích cực thấp MR\'.',
        tip: '74164 = 8-bit SIPO + cổng AND ở ngõ vào (A & B) + MR\' tích cực thấp!',
        distractors: 'B là 74165; C là 74160–163; D là 74374.'
      }
    },
    {
      id: 185, cat: 8, lo: 'L.O.2.2', source: 'Counters Slides — Slide 56 (74194, 74373, 74374)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'What is the exact difference between an unlabeled IC 74HC373 and an unlabeled IC 74HC374?',
      options: [
        'Both are 8-bit PIPO registers with tri-state outputs, but 74HC373 uses 8 D-Latches (level-sensitive) whereas 74HC374 uses 8 edge-triggered D Flip-Flops',
        '74HC373 is a 4-bit counter, whereas 74HC374 is an 8-bit shift register',
        '74HC373 is SIPO, whereas 74HC374 is PISO',
        '74HC373 has tri-state outputs, whereas 74HC374 has open-collector outputs'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 56 (Counters & Registers): • 74373 / 74HC373 = 8-bit PIPO gồm 8 D-LATCHES, ngõ ra Tri-state. • 74374 / 74HC374 = 8-bit PIPO gồm 8 EDGE-TRIGGERED D FLIP-FLOPS, ngõ ra Tri-state!',
        tip: 'Mẹo nhớ 373 vs 374: Số nhỏ (373) = Latch; Số lớn (374) = Edge-triggered FF (giống 7474 là D-FF cạnh lên → đuôi "74" là D-FF!).',
        distractors: 'Nhớ đuôi "74" của 7474 và 74374 đều là Edge-Triggered D Flip-Flop!'
      }
    },
    {
      id: 186, cat: 8, lo: 'L.O.2.2', source: 'Counters Slides — Slide 56 (Blind IC: 74194)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'An exam diagram contains a chip labeled ONLY "74LS194" (or "74HC194") with no functional description. What is this IC?',
      options: [
        '4-bit bidirectional universal shift register (hold, shift left, shift right, parallel load)',
        '4-bit synchronous up/down binary counter',
        '4-bit magnitude comparator',
        '4-bit binary parallel adder'
      ],
      answer: 0,
      exp: {
        core: 'IC 74194 / 74LS194 / 74HC194 (Slide 56) là thanh ghi dịch đa năng 4-bit hai chiều (4-bit Bidirectional Universal Shift Register): thực hiện đủ 4 chế độ (Hold, Shift Right, Shift Left, Parallel Load) nhờ 2 chân chọn S1, S0!',
        tip: 'Cẩn thận họ 7419x rất dễ nhầm: 74190/191/193 là COUNTER (Up/Down), còn 74194 là UNIVERSAL SHIFT REGISTER!',
        distractors: 'B là 74191/74193; C là 7485; D là 7483/74283.'
      }
    },
    {
      id: 187, cat: 8, lo: 'L.O.2.1', source: 'Blind 74xx IC Mastery (Labs 1–2)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'Without looking at a datasheet, match the four classic 74-series gate ICs (7400, 7404, 7408, 7486) to their exact logic functions:',
      options: [
        '7400 = Quad NAND, 7404 = Hex NOT, 7408 = Quad AND, 7486 = Quad XOR',
        '7400 = Quad NOR, 7404 = Hex NOT, 7408 = Quad OR, 7486 = Quad XNOR',
        '7400 = Quad AND, 7404 = Quad NAND, 7408 = Quad OR, 7486 = Quad XOR',
        '7400 = Quad NAND, 7404 = Quad OR, 7408 = Quad XOR, 7486 = 4-bit Comparator'
      ],
      answer: 0,
      exp: {
        core: 'Bảng cổng cơ bản bắt buộc thuộc lòng từ Lab 1–2: • 7400 = Quad 2-in NAND • 7402 = Quad 2-in NOR • 7404 = Hex NOT (6 cổng đảo) • 7408 = Quad 2-in AND • 7432 = Quad 2-in OR • 7486 = Quad 2-in XOR!',
        tip: 'Nhớ nhanh theo thứ tự tăng dần: 00(NAND), 02(NOR), 04(NOT), 08(AND), 32(OR), 86(XOR)!',
        distractors: 'Đừng nhầm 7485 (4-bit Comparator) với 7486 (Quad XOR)!'
      }
    },
    {
      id: 188, cat: 8, lo: 'L.O.2.1', source: 'Blind 74xx IC Mastery (7483 vs 7485 vs 7486)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'Three adjacent 74-series ICs appear frequently in CO1023 exams WITHOUT descriptions: 7483, 7485, and 7486. What are their respective functions?',
      options: [
        '7483 = 4-bit Binary Parallel Adder; 7485 = 4-bit Magnitude Comparator; 7486 = Quad 2-input XOR Gate',
        '7483 = 4-bit Comparator; 7485 = 4-bit Adder; 7486 = Quad XNOR Gate',
        '7483 = 4-bit Counter; 7485 = 4-bit Shift Register; 7486 = Quad NAND Gate',
        '7483 = 4-bit ALU; 7485 = 8-to-1 MUX; 7486 = 3-to-8 Decoder'
      ],
      answer: 0,
      exp: {
        core: 'Bộ ba 7483 – 7485 – 7486 siêu dễ nhầm nếu không học kỹ: • 7483 (cũng là 74283) = Bộ cộng song song 4-bit (4-bit Adder). • 7485 = Bộ so sánh độ lớn 4-bit không dấu (4-bit Magnitude Comparator). • 7486 = 4 cổng XOR 2 ngõ vào (Quad XOR).',
        tip: 'Mẹo 3 giây nhớ 83–85–86: 83 = Cộng (Adder, giống 283), 85 = So sánh (Comparator), 86 = XOR!',
        distractors: 'B đảo ngược 7483 và 7485.'
      }
    },
    {
      id: 189, cat: 8, lo: 'L.O.2.1', source: 'Blind 74xx IC Mastery (74138 vs 74147 vs 74151 vs 74157)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'Identify the unlabeled MSI ICs: 74138, 74147, 74151, and 74157:',
      options: [
        '74138 = 3-to-8 Decoder; 74147 = Decimal-to-BCD Priority Encoder; 74151 = 8-to-1 MUX; 74157 = Quad 2-to-1 MUX',
        '74138 = 8-to-1 MUX; 74147 = BCD-to-7-Seg; 74151 = 3-to-8 Decoder; 74157 = 4-bit Comparator',
        '74138 = 3-to-8 Encoder; 74147 = 4-to-16 Decoder; 74151 = 1-to-8 DEMUX; 74157 = 4-bit Adder',
        '74138 = BCD Decoder; 74147 = 8-to-3 Encoder; 74151 = Quad 2:1 MUX; 74157 = 8:1 MUX'
      ],
      answer: 0,
      exp: {
        core: 'Họ MSI tổ hợp trọng tâm (MSI Slides & Lab 5): • 74138 = 3-to-8 Active-LOW Decoder/DEMUX • 74147 = 9-to-4 Decimal-to-BCD Priority Encoder (active-LOW in & out) • 74151 = 8-to-1 MUX (Z & Z\') • 74157 = Quad 2-to-1 MUX.',
        tip: 'Đuôi 38 = 3-to-8 Decoder; Đuôi 47: 7447 = 7-Segment, 74147 = Priority Encoder; Đuôi 51 = 8:1 MUX; Đuôi 57 = Quad 2:1 MUX!',
        distractors: 'B nhầm 74147 (Priority Encoder) với 7447 (7-Segment Decoder)!'
      }
    },
    {
      id: 190, cat: 8, lo: 'L.O.2.2', source: 'Blind 74xx IC Mastery (74173 vs 74175)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'Both 74173 and 74175 are 4-bit D Flip-Flop register ICs from our lectures and labs. What distinguishes 74173 from 74175?',
      options: [
        '74173 has TRI-STATE outputs (OE1\', OE2\'), input enables (IE1\', IE2\'), and active-HIGH MR; 74175 has normal Q & Q\' outputs (no tri-state) and active-LOW CLR\'',
        '74173 is an 8-bit shift register, whereas 74175 is a 4-bit counter',
        '74173 is active-LOW reset, whereas 74175 is active-HIGH reset',
        '74175 has tri-state outputs, whereas 74173 does not'
      ],
      answer: 0,
      exp: {
        core: '• 74173 (MSI Slide 39–42): 4-bit D-Register cho DATA BUS — có ngõ ra 3 trạng thái (Tri-state OE1\', OE2\'), có Input Enable (IE1\', IE2\'), và Master Reset TÍCH CỰC CAO (MR)! • 74175 (Lab 6 Ex 4): Quad D-FF chuẩn — chung CLK (PGT), chung CLR\' tích cực THẤP, có đủ cả ngõ ra Q và Q\', KHÔNG có tri-state!',
        tip: '74173 = Tri-state Bus Register (MR active-HIGH). 74175 = Quad D-FF thường có Q & Q\' (CLR\' active-LOW).',
        distractors: 'C và D đảo ngược đặc điểm của 74173 và 74175.'
      }
    },
    {
      id: 191, cat: 8, lo: 'L.O.2.2', source: 'Blind 74xx IC Mastery (Lab 5: IC 74193)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'An exam circuit contains an unlabeled 74193 IC with pins labeled CPU, CPD, PL\', MR, CO\', BO\'. How does this IC operate?',
      options: [
        '4-bit synchronous Up/Down binary (MOD-16) counter with SEPARATE Up-clock (CPU) and Down-clock (CPD), async active-LOW Load (PL\'), and async active-HIGH Reset (MR)',
        '4-bit asynchronous MOD-10 counter with a single clock',
        '4-bit bidirectional shift register',
        '4-bit ALU with carry look-ahead'
      ],
      answer: 0,
      exp: {
        core: 'IC 74193 (Lab 5 Ex 4c) là bộ đếm lên/xuống đồng bộ 4-bit (MOD-16) dùng 2 xung nhịp riêng: kích cạnh lên CPU (khi CPD=1) để đếm LÊN, kích cạnh lên CPD (khi CPU=1) để đếm XUỐNG; có PL\' (async active-LOW load), MR (async active-HIGH reset), CO\' (Carry Out), BO\' (Borrow Out)!',
        tip: 'Phân biệt 74191 vs 74193: 191 dùng 1 CLK + chân hướng D/U\'; 193 dùng 2 CLK riêng (CPU và CPD) + có thêm chân Reset MR (active-HIGH)!',
        distractors: 'B là 74290/74293; C là 74194; D là 74382.'
      }
    },
    {
      id: 192, cat: 8, lo: 'L.O.2.1', source: 'Blind 74xx IC Mastery (7442 vs 7447 vs 74147)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'Do NOT mix up these three "4x" BCD ICs on the exam! Match 7442, 7447, and 74147 correctly:',
      options: [
        '7442 = BCD-to-Decimal 1-of-10 Decoder; 7447 = BCD-to-7-Segment Active-LOW Driver; 74147 = Decimal-to-BCD Priority Encoder',
        '7442 = Decimal-to-BCD Encoder; 7447 = BCD-to-Decimal Decoder; 74147 = BCD-to-7-Segment Driver',
        '7442 = BCD-to-7-Segment Driver; 7447 = 4-bit Adder; 74147 = 8-to-1 MUX',
        '7442 = 3-to-8 Decoder; 7447 = Active-HIGH 7-Seg Driver; 74147 = Active-HIGH Encoder'
      ],
      answer: 0,
      exp: {
        core: 'Bộ ba dễ nhầm nhất phần MSI: • 7442: Giải mã BCD → 10 đường thập phân (O0\'..O9\', không có Enable). • 7447: Giải mã BCD → LED 7 đoạn (a\'..g\' tích cực thấp, Common-Anode). • 74147: Mã hóa ưu tiên Thập phân (A1\'..A9\') → BCD đảo (O3\'..O0\'). Điểm chung: CẢ 3 ĐỀU CÓ NGÕ RA TÍCH CỰC MỨC THẤP!',
        tip: 'Mẹo nhớ cực dính: 7447 có số 7 → 7-segment! 74147 dài hơn → Priority Encoder (9 chân vào)! 7442 → 1-of-10 Decoder!',
        distractors: 'D sai vì cả 7447 và 74147 đều active-LOW.'
      }
    },
    {
      id: 193, cat: 8, lo: 'L.O.2.2', source: 'Blind 74xx IC Mastery (Active-HIGH Reset Audit)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'Most 74-series sequential ICs have active-LOW Clear/Reset, EXCEPT a few famous ones! Which set below consists ONLY of ICs with ACTIVE-HIGH asynchronous Reset/Clear?',
      options: [
        '74LS293 (MR1 & MR2), 74HC173 (MR), and 74193 (MR)',
        '7473 (CLR\'), 7474 (CLR\'), and 74163 (CLR\')',
        '74160, 74161, and 74175',
        '74164 (MR\'), 7476 (CLR\'), and 74194 (CLR\')'
      ],
      answer: 0,
      exp: {
        core: 'Cực kỳ dễ mất điểm nếu cứ thấy Reset là nối 0! Ba IC quen thuộc trong giáo trình & Lab HCMUT có Reset TÍCH CỰC CAO (Active-HIGH, bất đồng bộ): • 74LS293: MR1 = 1 VÀ MR2 = 1 → Reset. • 74HC173: MR = 1 → Reset. • 74193: MR = 1 → Reset. (Ngược lại, 7473, 7474, 7476, 74160–163, 74164, 74175, 74194 đều có Reset tích cực THẤP!).',
        tip: 'Nhớ danh sách ngoại lệ "Reset = 1": 293 – 173 – 193 (tất cả đều tận cùng bằng số 3!!).',
        distractors: 'Mọi IC trong B, C, D đều có chân xóa tích cực thấp (có bong bóng đảo).'
      }
    },
    {
      id: 194, cat: 8, lo: 'L.O.2.2', source: 'Blind 74xx IC Mastery (Counter Sync vs Async)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'Which unlabeled IC among the following is an ASYNCHRONOUS (ripple) counter rather than a synchronous counter?',
      options: ['74LS293', '74ALS161', '74ALS163', '74ALS191'],
      answer: 0,
      exp: {
        core: '74LS293 (Slide 15 Counters) là bộ đếm bất đồng bộ (Ripple Counter) gồm MOD-2 + MOD-8 kích cạnh xuống. Còn 74160–163, 74190–191, và 74193 đều là bộ đếm ĐỒNG BỘ (Synchronous Counters) kích cạnh lên!',
        tip: '293 (và 7490/7493) = Ripple (Async, NGT). 160–163, 190–191, 193 = Sync (PGT)!',
        distractors: '161, 163, 191 đều là bộ đếm đồng bộ.'
      }
    },
    {
      id: 195, cat: 8, lo: 'L.O.2.2', source: 'Shift Registers — Serial Data Transfer Clock Cycles', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'How many clock pulses are required to serially shift an 8-bit byte completely INTO an 8-bit SIPO shift register (like 74HC164), and then how many additional clock pulses to read it out in parallel?',
      options: [
        '8 clock pulses to shift in; 0 additional clock pulses to read in parallel',
        '8 clock pulses to shift in; 8 additional clock pulses to read in parallel',
        '1 clock pulse to shift in; 8 clock pulses to read in parallel',
        '4 clock pulses to shift in; 4 clock pulses to read out'
      ],
      answer: 0,
      exp: {
        core: 'Thanh ghi SIPO 8-bit nhận nối tiếp 1 bit mỗi xung clock ⇒ cần đúng 8 xung để nạp đủ 8 bit. Ngay khi đủ 8 bit, cả 8 ngõ ra Q0..Q7 đều đã hiện sẵn song song (không cần thêm xung nào để đọc song song = 0 xung thêm!).',
        tip: 'SIPO (N-bit): N xung vào, 0 xung ra. SISO (N-bit): N xung vào, thêm (N−1) xung để bit cuối ra hết!',
        distractors: 'B nhầm với SISO.'
      }
    },
    {
      id: 196, cat: 8, lo: 'L.O.2.2', source: 'Shift Registers — 74HC165 Clock Inhibit', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'In a 74HC165 8-bit PISO shift register, when SH/LD\' = 1 and CP INH = 1, what happens when rising clock edges arrive at CP?',
      options: [
        'No change — shifting is inhibited (held) while CP INH is HIGH',
        'The register shifts data to the right normally',
        'The register performs an asynchronous parallel load',
        'All internal flip-flops are cleared to 0'
      ],
      answer: 0,
      exp: {
        core: 'Theo bảng chức năng Slide 53 (74HC165): CP và CP INH đi qua cổng OR nội để tạo xung clock dịch. Khi CP INH = H (1), ngõ ra cổng OR bị khóa cố định ở mức 1 nên mọi xung trên CP đều bị chặn ⇒ No change (dừng dịch)!',
        tip: 'CP INH = Clock Inhibit (cấm xung): giữ = 0 để cho dịch, kéo = 1 để đóng băng thanh ghi!',
        distractors: 'C xảy ra khi SH/LD\' = 0 (không phụ thuộc CP INH).'
      }
    },
    {
      id: 197, cat: 8, lo: 'L.O.2.2', source: 'Johnson Counter — Decoding Gates Advantage', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'What is a key advantage of a Johnson (twisted ring) counter over a standard binary counter when decoding every individual state?',
      options: [
        'Every state can be decoded using only a single 2-input AND gate (regardless of N) and consecutive states differ by only 1 bit (glitch-free decoding)',
        'It uses fewer flip-flops than a binary counter for the same MOD',
        'It counts directly in standard weighted BCD format',
        'It does not require a clock signal'
      ],
      answer: 0,
      exp: {
        core: 'Trong Johnson counter N-bit (MOD-2N): (1) Hai trạng thái liên tiếp chỉ thay đổi ĐÚNG 1 BIT (như mã Gray) nên giải mã không bao giờ bị glitch! (2) Mọi trạng thái trong 2N trạng thái hợp lệ đều giải mã được chỉ bằng 1 cổng AND 2 ngõ vào (không cần cổng N ngõ vào như bộ đếm nhị phân)! Nhược điểm là tốn nhiều FF hơn (N = MOD/2 thay vì log₂MOD).',
        tip: 'Ưu điểm Johnson: Chỉ đổi 1 bit mỗi xung (không glitch) + giải mã mọi trạng thái chỉ bằng cổng AND 2 ngõ vào!',
        distractors: 'B sai ngược (Johnson tốn NHIỀU FF hơn binary).'
      }
    },
    {
      id: 198, cat: 8, lo: 'L.O.2.2', source: 'Johnson Counter — MOD-10 Extra Flip-Flops', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'How many Flip-Flops are required to build a MOD-10 Johnson counter, and how many extra Flip-Flops is that compared to a MOD-10 binary (BCD) counter?',
      options: [
        '5 Flip-Flops total; 1 extra Flip-Flop compared to binary (4 FFs)',
        '10 Flip-Flops total; 6 extra Flip-Flops',
        '5 Flip-Flops total; 2 extra Flip-Flops',
        '4 Flip-Flops total; 0 extra Flip-Flops'
      ],
      answer: 0,
      exp: {
        core: '• Johnson MOD-10 cần 10 / 2 = 5 FF. • Binary MOD-10 cần ⌈log₂(10)⌉ = 4 FF. • Chênh lệch (extra) = 5 − 4 = 1 FF!',
        tip: 'MOD-10: Binary=4 FF, Johnson=5 FF (+1), Ring=10 FF (+6)!',
        distractors: 'B là cho Ring counter MOD-10.'
      }
    },
    {
      id: 199, cat: 8, lo: 'L.O.2.2', source: 'Blind 74xx IC Mastery — Complete Functional Audit', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'You see a circuit with THREE unlabeled chips connected in sequence: 74ALS160 → 7447 → 7-Segment LED. What complete system does this circuit implement?',
      options: [
        'A synchronous 0-to-9 BCD counter driving a Common-Anode 7-segment display showing decimal digits 0 through 9',
        'A 0-to-15 hexadecimal counter driving a Common-Cathode display',
        'An 8-bit shift register displaying binary bits',
        'A 4-bit magnitude comparator driving an alarm LED'
      ],
      answer: 0,
      exp: {
        core: 'Nhận diện chuỗi 3 IC không ghi nhãn: • 74ALS160 = Bộ đếm lên đồng bộ MOD-10 (BCD 0..9, Async Clear, Sync Load). • 7447 = Bộ giải mã BCD sang LED 7 đoạn tích cực thấp (Common-Anode). ⇒ Cả mạch là bộ đếm thập phân 0→9 hiển thị trực tiếp lên LED 7 đoạn Common-Anode!',
        tip: 'Ghép 74160 (hoặc 74162) + 7447 = Mạch đếm 1 chữ số thập phân (giống bài Đồng hồ số 24h trong Lab 6 Ex 7!).',
        distractors: 'B sai vì 74160 là MOD-10 (74161/163 mới là MOD-16) và 7447 là Common-Anode!'
      }
    },
    {
      id: 200, cat: 8, lo: 'L.O.2.2', source: 'Blind 74xx IC Mastery — Complete System Audit', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'A circuit cascades two unlabeled 74LS283 chips, feeds their outputs into two unlabeled 74175 chips, and feeds the 74175 outputs back into the B inputs of the 74LS283 chips. What subsystem is this?',
      options: [
        'An 8-bit synchronous Accumulator (Lab 6 Ex 4)',
        'An 8-bit magnitude comparator',
        'A 16-to-1 multiplexer',
        'A 24-hour BCD digital clock'
      ],
      answer: 0,
      exp: {
        core: 'Nhận diện IC ẩn tên: • 2 × 74LS283 = Bộ cộng song song 8-bit. • 2 × 74175 = Thanh ghi lưu trữ 8-bit (8 D-FF chung CLK, CLR\'). • Đưa ngõ ra thanh ghi hồi tiếp lại ngõ vào B của bộ cộng ⇒ mỗi cạnh lên CLK sẽ cộng dồn Input vào tổng đang lưu: chính xác là bộ tích lũy 8-bit (8-bit Accumulator — Lab 6 Ex 4)!',
        tip: 'Adder (7483/74283) + Register (74175/74374) có hồi tiếp = Accumulator!',
        distractors: 'B dùng 7485; C dùng 74151; D dùng counter 74160/162/163 + 7447.'
      }
    }
  ];

  global.DS_QUESTIONS_P4 = PART4;
})(window);
