/* ==========================================================================
   CO1023 Digital Systems — Question Bank Part 2 (IDs 49–98)
   Category 3: Adders, ALUs & Timing Delay (24 questions)
   Category 4: Multiplexers, DEMUX & 74151/74157 (26 questions)
   ========================================================================== */
(function (global) {
  'use strict';

  const PART2 = [
    // ==================== CATEGORY 3: ADDERS, ALUs & TIMING DELAY (49–72) ====================
    {
      id: 49, cat: 3, lo: 'L.O.1.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 20)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: true, diagram: null,
      stem: 'Two 4-bit binary numbers 0001 and 1111 are applied to a 4-bit parallel adder. The carry input is 1. What are the values for the sum (S4S3S2S1) and carry output (Cout)?',
      options: [
        'S4S3S2S1 = 0000, Cout = 1',
        'S4S3S2S1 = 0001, Cout = 1',
        'S4S3S2S1 = 0001, Cout = 0',
        'S4S3S2S1 = 1111, Cout = 1'
      ],
      answer: 1,
      exp: {
        core: '⚠️ ĐÃ SỬA KEY PDF (PDF highlight nhầm A vì quên cộng Cin = 1)! Ta có: 0001₂ (1) + 1111₂ (15) + Cin (1) = 17 = 10001₂. Tách ra 4 bit tổng và 1 bit nhớ: S4S3S2S1 = 0001, Cout = 1 (Đáp án B)!',
        tip: 'Luôn cộng đủ 3 thành phần: A + B + Cin! Ở đây 1 + 15 + 1 = 17 = 16 + 1 ⇒ Cout = 1, Sum = 0001.',
        distractors: 'Option A (0000, Cout=1) chỉ tính 1 + 15 = 16 mà quên mất câu "The carry input is 1"!'
      }
    },
    {
      id: 50, cat: 3, lo: 'L.O.2.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 22)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: true, diagram: 'rca_timing_diagram',
      stem: 'A 4-bit ripple carry adder is realized using 4 identical full adders (FA). The carry propagation delay of each FA is 12 ns and the sum propagation delay of each FA is 18 ns. The worst-case delay of this 4-bit adder will be:',
      options: ['48 ns', '54 ns', '72 ns', '120 ns'],
      answer: 1,
      exp: {
        core: '⚠️ ĐÃ SỬA KEY PDF (PDF highlight nhầm D = 120 ns)! Trong bộ cộng Ripple-Carry 4-bit (FA0 → FA1 → FA2 → FA3): • Bit nhớ C3 tới ngõ vào FA3 (MSB) sau 3 tầng: 3 × 12 ns = 36 ns. • Từ C3, ngõ ra tổng MSB (S3) ổn định sau: 36 + 18 = 54 ns. • Còn ngõ ra nhớ cuối (Cout = C4) ổn định sau: 36 + 12 = 48 ns. • Vậy độ trễ xấu nhất (worst-case) = max(54 ns, 48 ns) = 54 ns (Đáp án B)!',
        tip: 'CÔNG THỨC BẮT BUỘC THUỘC: t_RCA = max( (n − 1)·t_carry + t_sum , n·t_carry ). Các bit S0, S1, S2 chạy song song với dây carry nên KHÔNG cộng dồn t_sum của 4 tầng!',
        distractors: '48 ns chỉ tính Cout mà quên S3; 72 ns = 4×18 (sai); 120 ns = 4×(12+18) là lỗi sai kinh điển do cộng dồn cả sum delay của mọi tầng!'
      }
    },
    {
      id: 51, cat: 3, lo: 'L.O.2.1', source: 'Final Review 2026 — Slide 3c', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: 'rca_timing_diagram',
      stem: 'A 4-bit ripple-carry adder is built from full adders. Each FA has a carry propagation delay of 16 ns and a sum delay of 10 ns after its carry-in is valid. What is the worst-case combinational propagation delay (considering both MSB sum and final carry-out)?',
      options: ['58 ns', '64 ns', '40 ns', '104 ns'],
      answer: 1,
      exp: {
        core: 'Áp dụng công thức chuẩn: • Carry tới FA3 (MSB): 3 × 16 = 48 ns. • Ngõ ra MSB sum S3: 48 + 10 = 58 ns. • Ngõ ra final carry-out C4: 48 + 16 = 64 ns. • Vì t_carry (16 ns) > t_sum (10 ns), đường găng nằm ở C4 ⇒ Worst-case delay = max(58, 64) = 64 ns!',
        tip: 'So sánh Câu 50 (t_sum > t_carry → MSB sum quyết định) và Câu 51 (t_carry > t_sum → Cout quyết định). Luôn lấy max((n−1)tc + ts, n·tc)!',
        distractors: '58 ns là thời gian ra S3 nhưng C4 vẫn chưa ổn định (phải đợi tới 64 ns)!'
      }
    },
    {
      id: 52, cat: 3, lo: 'L.O.2.1', source: 'Final Review 2026 — Slide 3d', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: 'reg_to_reg_timing',
      stem: 'The 4-bit adder above (worst-case combinational delay t_comb = 64 ns) is placed between registers with clock-to-Q delay t_cq = 6 ns and setup time t_setup = 4 ns. Ignoring clock skew, what are the minimum clock period (T_min) and maximum clock frequency (f_max)?',
      options: [
        'T_min = 74 ns, f_max ≈ 13.51 MHz',
        'T_min = 68 ns, f_max ≈ 14.71 MHz',
        'T_min = 70 ns, f_max ≈ 14.29 MHz',
        'T_min = 64 ns, f_max ≈ 15.63 MHz'
      ],
      answer: 0,
      exp: {
        core: 'Để dữ liệu từ thanh ghi phát (Launch Reg) kịp đi qua mạch tổ hợp và ổn định trước cạnh lên tiếp theo của thanh ghi thu (Capture Reg): T_min = t_cq + t_comb + t_setup = 6 + 64 + 4 = 74 ns. Tần số xung nhịp tối đa: f_max = 1 / T_min = 1 / (74 × 10⁻⁹ s) = 1000 / 74 MHz ≈ 13.51 MHz!',
        tip: 'Nhớ 3 khúc nối tiếp của 1 chu kỳ: [ra khỏi Reg: t_cq] + [chạy qua mạch: t_comb] + [đợi chốt vào Reg sau: t_setup]. Đổi nhanh: 1000 / T(ns) = f(MHz)!',
        distractors: '68 ns quên t_cq; 70 ns quên t_setup; 64 ns quên cả hai.'
      }
    },
    {
      id: 53, cat: 3, lo: 'L.O.2.1', source: 'Arithmetic Slides — Slide 31 (Full Adder)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Which pair of Boolean equations correctly describes the Sum (S) and Carry-out (Cout) of a 1-bit Full Adder with inputs A, B, and Cin?',
      options: [
        'S = A ⊕ B ⊕ Cin ; Cout = AB + Cin(A ⊕ B)',
        'S = A ⊕ B ; Cout = AB + Cin',
        'S = (A ⊕ B ⊕ Cin)\' ; Cout = AB + ACin + BCin',
        'S = A + B + Cin ; Cout = A · B · Cin'
      ],
      answer: 0,
      exp: {
        core: 'Full Adder: S = A ⊕ B ⊕ Cin = ∑m(1, 2, 4, 7). Carry-out: Cout = AB + ACin + BCin = AB + Cin(A + B) = AB + Cin(A ⊕ B) = ∑m(3, 5, 6, 7).',
        tip: 'Biểu thức Cout = AB + Cin(A⊕B) cho phép ghép trực tiếp 2 Half Adder + 1 cổng OR thành 1 Full Adder!',
        distractors: 'B thiếu Cin trong S; C đảo S thành XNOR; D dùng OR/AND đơn thuần là sai.'
      }
    },
    {
      id: 54, cat: 3, lo: 'L.O.2.1', source: 'Arithmetic Slides — Slide 34 (FA from HAs)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'How is a 1-bit Full Adder constructed using Half Adders (HA) and basic gates?',
      options: [
        '2 Half Adders and 1 OR gate',
        '2 Half Adders and 1 AND gate',
        '2 Half Adders and 1 XOR gate',
        '3 Half Adders and 1 OR gate'
      ],
      answer: 0,
      exp: {
        core: 'HA1 cộng A và B ra S1 = A⊕B và C1 = AB. HA2 cộng S1 và Cin ra Sum = (A⊕B)⊕Cin và C2 = Cin(A⊕B). Cổng OR gộp hai nhớ: Cout = C1 + C2 = AB + Cin(A⊕B).',
        tip: '1 Full Adder = 2 Half Adders + 1 OR gate.',
        distractors: 'Dùng AND thay OR ở ngõ ra Carry sẽ chỉ ra 1 khi cả 2 HA cùng có nhớ (vô lý vì C1 và C2 không bao giờ bằng 1 cùng lúc!).'
      }
    },
    {
      id: 55, cat: 3, lo: 'L.O.2.1', source: 'Arithmetic Slides — Slide 39–40 & Ex2 Q8', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'What is the primary architectural difference between a Carry Look-Ahead Adder (CLA) and a Ripple-Carry Adder (RCA)?',
      options: [
        'CLA computes carry bits in parallel using two-level SOP logic (reducing delay at the cost of more hardware), whereas RCA waits for carries to ripple sequentially through each stage',
        'CLA requires fewer logic gates than RCA',
        'CLA can only add unsigned numbers, whereas RCA handles signed numbers',
        'RCA is faster than CLA for 16-bit and 32-bit operands'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 39–40: RCA có độ trễ tỉ lệ tuyến tính O(n) do nhớ phải lan truyền nối tiếp qua từng FA. CLA biểu diễn trực tiếp C1, C2, C3... theo A, B, C0 ở dạng mạch 2 tầng cổng (AND–OR) nên tính các bit nhớ SONG SONG, nhanh hơn rất nhiều nhưng tốn nhiều cổng logic hơn (đánh đổi diện tích lấy tốc độ).',
        tip: 'CLA = Nhanh hơn (tính Carry song song 2 mức cổng), tốn nhiều phần cứng hơn. RCA = Chậm hơn (O(n)), mạch đơn giản hơn.',
        distractors: 'B, C, D đều phát biểu ngược bản chất.'
      }
    },
    {
      id: 56, cat: 3, lo: 'L.O.3.1', source: 'Arithmetic Slides — Slide 41–43 & Lab 4', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: 'adder_subtractor_74283',
      stem: 'To perform 4-bit 2\'s-complement subtraction (A − B) using a single 74LS283 (or 7483) IC, how must the B inputs and carry-in C0 be configured?',
      options: [
        'Apply B directly and set C0 = 1',
        'Apply the inverted bits B\' (1\'s complement of B) and set C0 = 1',
        'Apply the inverted bits B\' and set C0 = 0',
        'Invert A and set C0 = 1'
      ],
      answer: 1,
      exp: {
        core: 'A − B = A + (−B) = A + (B\' + 1). Ta đưa B\' (bù 1 của B, qua cổng NOT hoặc B ⊕ 1) vào ngõ B của 74LS283 và đặt C0 = 1 để tự động cộng thêm 1 tạo thành bù 2!',
        tip: 'Nhớ công thức phần cứng phép trừ: B đảo + C0 = 1 ⇒ A + B\' + 1 = A − B.',
        distractors: 'C chỉ tính A + B\' (thiếu +1); D tính B − A.'
      }
    },
    {
      id: 57, cat: 3, lo: 'L.O.3.1', source: 'Arithmetic Slides — Slide 41 & Lab 4', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'How are two 74HC283 (or 7483) ICs cascaded to form an 8-bit parallel binary adder?',
      options: [
        'Connect C4 (carry-out) of the low-order IC to C0 (carry-in) of the high-order IC',
        'Connect C0 of both ICs together to ground',
        'Connect C4 of the high-order IC to C0 of the low-order IC',
        'OR the two C4 outputs together'
      ],
      answer: 0,
      exp: {
        core: 'Tầng thấp cộng 4 bit (A3..A0 + B3..B0 + C0), sinh nhớ C4. Nối C4 của tầng thấp vào C0 của tầng cao (A7..A4 + B7..B4) để tạo bộ cộng 8-bit!',
        tip: 'Cộng 8-bit: Carry chạy từ THẤP lên CAO (C4_low → C0_high). Tương tự comparator 7485 cũng chạy từ THẤP lên CAO!',
        distractors: 'B mất bit nhớ giữa 2 nibble; C nối ngược chiều.'
      }
    },
    {
      id: 58, cat: 3, lo: 'L.O.2.1', source: 'Arithmetic Slides — Slide 45 (74HC382 ALU)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: 'ic_74hc382_alu',
      stem: 'On a 74LS382 / 74HC382 4-bit ALU, what inputs must be applied to S2S1S0 and CN to perform the arithmetic operation "A plus B"?',
      options: [
        'S2S1S0 = 011 and CN = 0',
        'S2S1S0 = 011 and CN = 1',
        'S2S1S0 = 010 and CN = 1',
        'S2S1S0 = 101 and CN = 0'
      ],
      answer: 0,
      exp: {
        core: 'Theo bảng chức năng IC 74LS382/74HC382 (Slide 45): • 000 = CLEAR (0000) • 001 = B − A (cần CN=1) • 010 = A − B (cần CN=1) • 011 = A + B (cần CN=0) • 100 = A ⊕ B • 101 = A + B (logic OR) • 110 = A·B (AND) • 111 = PRESET (1111).',
        tip: '74382: Cộng số học (011) cần CN = 0; Trừ số học (001, 010) cần CN = 1 (vì dùng bù 2)!',
        distractors: '101 là phép OR logic (A + B), KHÔNG phải phép cộng số học (A plus B)!'
      }
    },
    {
      id: 59, cat: 3, lo: 'L.O.2.1', source: 'Arithmetic Slides — Slide 45 (74HC382 ALU)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: 'ic_74hc382_alu',
      stem: 'On a 74HC382 4-bit ALU, if S2S1S0 = 010 and CN = 1, what operation is performed on 4-bit operands A and B?',
      options: ['A minus B', 'B minus A', 'A plus B', 'CLEAR (0000)'],
      answer: 0,
      exp: {
        core: 'Bảng 74HC382: 001 = B − A (CN=1), 010 = A − B (CN=1), 011 = A + B (CN=0). Vậy S2S1S0 = 010, CN = 1 thực hiện A minus B.',
        tip: 'Nhớ thứ tự 001, 010, 011 trên 74382: B−A (1), A−B (2), A+B (3).',
        distractors: '001 mới là B − A.'
      }
    },
    {
      id: 60, cat: 3, lo: 'L.O.3.1', source: 'Arithmetic Slides — Slide 46 (Cascading 74HC382)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'When two 74HC382 ALU chips (Z1 for low-order 4 bits, Z2 for high-order 4 bits) are cascaded as an 8-bit signed adder, which output indicates 8-bit signed overflow?',
      options: [
        'OVR of Z2 (the high-order chip)',
        'OVR of Z1 (the low-order chip)',
        'OVR(Z1) OR OVR(Z2)',
        'CN+4 of Z2'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 46 (Arithmetic): Dấu của số 8-bit nằm ở bit 7 (nằm trong chip cao Z2). Tràn 8-bit có dấu chỉ phụ thuộc carry vào/ra bit 7, tức là chính chân OVR của Z2 (OVR của Z1 không liên quan vì bit 3 chỉ là bit dữ liệu bình thường của số 8-bit!).',
        tip: 'Ghép nhiều tầng ALU có dấu: LUÔN lấy cờ OVR của tầng CAO NHẤT (MSB stage)!',
        distractors: 'C sai vì tầng thấp có thể báo OVR cục bộ dù kết quả 8-bit hoàn toàn không tràn.'
      }
    },
    {
      id: 61, cat: 3, lo: 'L.O.2.1', source: 'Lab 3 CO1024 — Ex 5 (Edge Detector Delay)', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: 'lab3_edge_detector',
      stem: 'In the active-LOW rising edge detector (INPUT feeds one NAND input directly, and passes through 3 cascaded inverters with t_pd = 10 ns each to the other NAND input), what happens at OUTPUT when INPUT transitions 0 → 1?',
      options: [
        'OUTPUT stays at 1 permanently',
        'OUTPUT produces a brief LOW (0) pulse of width approximately 30 ns',
        'OUTPUT produces a brief HIGH (1) pulse of width approximately 30 ns',
        'OUTPUT produces a LOW pulse only on a falling edge (1 → 0)'
      ],
      answer: 1,
      exp: {
        core: 'Trước cạnh lên: IN=0, IN\'(trễ)=1 ⇒ NAND(0,1)=1. Ngay khi IN nhảy 0→1: do 3 cổng NOT trễ 3×10 = 30 ns, trong khoảng 30 ns đó cả hai ngõ vào NAND đều bằng 1 ⇒ NAND(1,1) = 0! Sau 30 ns, IN\'(trễ) tụt về 0 ⇒ NAND(1,0) = 1. Tạo ra 1 xung âm (LOW spike) rộng 30 ns đúng tại cạnh lên!',
        tip: 'Mạch phát hiện cạnh (Lab 3): Dùng số LẺ cổng NOT để tạo bản sao đảo bị trễ. NAND(IN, IN\'_delayed) → xung 0 tại cạnh LÊN; NOR(IN, IN\'_delayed) → xung 1 tại cạnh XUỐNG!',
        distractors: 'Tại cạnh xuống (1→0), IN về 0 trước trong khi IN\'_delayed vẫn là 0 ⇒ NAND(0,0)=1 (không có xung!).'
      }
    },
    {
      id: 62, cat: 3, lo: 'L.O.2.1', source: 'Timing Analysis — 8-bit RCA Practice', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'rca_timing_diagram',
      stem: 'An 8-bit ripple-carry adder uses identical full adders with carry delay t_carry = 8 ns and sum delay t_sum = 14 ns. What is its worst-case propagation delay?',
      options: ['64 ns', '70 ns', '112 ns', '176 ns'],
      answer: 1,
      exp: {
        core: 'n = 8, t_carry = 8 ns, t_sum = 14 ns. • Thời gian ra MSB sum (S7): (8 − 1) × 8 + 14 = 56 + 14 = 70 ns. • Thời gian ra final Cout (C8): 8 × 8 = 64 ns. • Worst-case = max(70, 64) = 70 ns!',
        tip: 'Thay công thức: max((n−1)·tc + ts, n·tc) = max(7×8 + 14, 8×8) = max(70, 64) = 70 ns.',
        distractors: '64 ns chỉ xét C8; 112 ns = 8×14; 176 ns = 8×(8+14).'
      }
    },
    {
      id: 63, cat: 3, lo: 'L.O.2.1', source: 'Timing Analysis — Max Clock Frequency', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'reg_to_reg_timing',
      stem: 'A synchronous datapath has launch register delay t_cq = 5 ns, combinational logic delay t_comb = 32 ns, and capture register setup time t_setup = 3 ns (hold time t_hold = 2 ns). What is the maximum clock frequency f_max?',
      options: ['25 MHz', '23.81 MHz', '27.03 MHz', '31.25 MHz'],
      answer: 0,
      exp: {
        core: 'T_min = t_cq + t_comb + t_setup = 5 + 32 + 3 = 40 ns. (Lưu ý: t_hold KHÔNG cộng vào T_min!). Do đó f_max = 1 / 40 ns = 1000 / 40 = 25 MHz!',
        tip: 'Bẫy hay gặp: Đề cố tình cho thêm t_hold (2 ns) để đánh lừa — t_hold KHÔNG BAO GIỜ cộng vào công thức T_min!',
        distractors: '23.81 MHz (1000/42) do cộng nhầm t_hold = 2 ns; 27.03 MHz (1000/37) do quên t_setup.'
      }
    },
    {
      id: 64, cat: 3, lo: 'L.O.2.1', source: 'Arithmetic Slides — Slide 37–38 (Accumulator)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In a register-based parallel adder (accumulator A + register B), why must a CLEAR pulse be applied to accumulator A before adding the first operand from memory?',
      options: [
        'To ensure A starts at 0000 so the first addition produces (Operand1 + 0000) = Operand1 in A',
        'To reset the carry-in C0 to 1',
        'To convert the number in register B to 2\'s complement',
        'To disable the clock input of register B'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 37 (Arithmetic): Bước t1 xóa A về 0000; t2 nạp số thứ nhất vào B; t3 cộng A+B = 0000 + Operand1 rồi chuyển kết quả vào A; t4 nạp số thứ hai vào B; t5 chuyển tổng mới vào A.',
        tip: 'Accumulator phải xóa về 0 trước khi cộng dồn giống như khởi tạo sum = 0 trong lập trình.',
        distractors: 'B, C, D không đúng quy trình nạp-cộng của bộ tích lũy.'
      }
    },
    {
      id: 65, cat: 3, lo: 'L.O.3.1', source: 'Lab 6 CO1024 — Ex 4 (8-bit Accumulator)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'To build an 8-bit Accumulator (like Lab 6 Ex 4) using 74175 and 74283 ICs, how many of each IC are required?',
      options: [
        'Two 74175 ICs and two 74283 ICs',
        'One 74175 IC and two 74283 ICs',
        'Two 74175 ICs and one 74283 IC',
        'Four 74175 ICs and two 74283 ICs'
      ],
      answer: 0,
      exp: {
        core: 'IC 74175 chứa 4 D-FF (lưu 4 bit) ⇒ cần 2 IC 74175 để lưu thanh ghi tích lũy 8-bit. IC 74283 là bộ cộng song song 4-bit ⇒ cần 2 IC 74283 nối tầng (C4 → C0) để cộng 8-bit.',
        tip: '74175 = Quad (4-bit) D-FF; 74283 = 4-bit Adder. Cả hai đều 4-bit nên 8-bit cần 2 con mỗi loại!',
        distractors: 'Nhớ đúng số bit của IC 74175 (4 bit, không phải 8 bit như 74374!).'
      }
    },
    {
      id: 66, cat: 3, lo: 'L.O.2.1', source: 'Arithmetic Slides — Slide 30 (Half Adder)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Which column of a multi-bit parallel binary addition can be implemented with a Half Adder instead of a Full Adder (assuming no external carry-in)?',
      options: ['Only the LSB column (bit 0)', 'Only the MSB column', 'All columns', 'No columns'],
      answer: 0,
      exp: {
        core: 'Cột LSB (cột 0) chỉ có 2 ngõ vào A0 và B0 (không có carry-in từ cột trước) nên dùng Half Adder là đủ. Tất cả các cột còn lại đều phải nhận bit nhớ từ cột trước nên bắt buộc dùng Full Adder.',
        tip: 'LSB không có Cin → Half Adder; các bit còn lại → Full Adder.',
        distractors: 'Cột MSB vẫn có Cin từ cột (n−2) nên cần Full Adder.'
      }
    },
    {
      id: 67, cat: 3, lo: 'L.O.3.1', source: 'Lab 6 CO1024 — Ex 6 (BCD Adder Correction)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'In a 1-digit BCD Adder built with two 74283 4-bit adders, the first adder computes Z3Z2Z1Z0 and carry K. What Boolean condition triggers adding +6 (0110) in the second 74283?',
      options: [
        'C_bcd = K + Z3·Z2 + Z3·Z1',
        'C_bcd = K + Z3·Z2·Z1',
        'C_bcd = Z3 + Z2',
        'C_bcd = K · Z3'
      ],
      answer: 0,
      exp: {
        core: 'Tổng 4-bit cần hiệu chỉnh +6 khi nó nằm trong {10..15} HOẶC có nhớ K = 1. Trong 4 bit Z3Z2Z1Z0: số ≥ 10 (1010, 1011, 1100, 1101, 1110, 1111) tương đương Z3=1 VÀ (Z2=1 hoặc Z1=1), tức Z3·Z2 + Z3·Z1. Gộp với nhớ K: C_bcd = K + Z3·Z2 + Z3·Z1!',
        tip: 'Điều kiện > 9 cho 4 bit (Z3 Z2 Z1 Z0): bit 8 bật (Z3=1) CÙNG VỚI bit 4 (Z2) hoặc bit 2 (Z1) bật ⇒ Z3Z2 + Z3Z1, cộng thêm nhớ K!',
        distractors: 'B chỉ phát hiện 14, 15 (bỏ sót 10, 11, 12, 13); C báo nhầm cả 4..9.'
      }
    },
    {
      id: 68, cat: 3, lo: 'L.O.2.1', source: 'Arithmetic Slides — Slide 40 (CLA Equations)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In a Carry Look-Ahead Adder, with carry generate Gi = Ai·Bi and carry propagate Pi = Ai ⊕ Bi (or Ai + Bi), what is the look-ahead equation for C2 in terms of C0?',
      options: [
        'C2 = G1 + P1·G0 + P1·P0·C0',
        'C2 = G1 + P1·C0',
        'C2 = G1·G0 + P1·P0·C0',
        'C2 = G0 + P0·G1 + P0·C0'
      ],
      answer: 0,
      exp: {
        core: 'C1 = G0 + P0·C0. Thế vào C2 = G1 + P1·C1 = G1 + P1·(G0 + P0·C0) = G1 + P1·G0 + P1·P0·C0! Nhờ khai triển thành SOP 2 mức, C2 không cần đợi C1 tính xong!',
        tip: 'C2 có nhớ nếu tầng 1 tự sinh (G1), HOẶC tầng 0 sinh và tầng 1 truyền (P1G0), HOẶC C0 truyền qua cả 2 tầng (P1P0C0)!',
        distractors: 'B bỏ sót G0; D đảo ngược thứ tự tầng 0 và tầng 1.'
      }
    },
    {
      id: 69, cat: 3, lo: 'L.O.2.1', source: 'Arithmetic Slides — Slide 45 (74HC382)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: 'ic_74hc382_alu',
      stem: 'If a 74LS382 ALU has S2S1S0 = 111, what is its 4-bit output F3F2F1F0 regardless of A and B?',
      options: ['0000', '1111', 'A ⊕ B', 'A · B'],
      answer: 1,
      exp: {
        core: 'Trên bảng chức năng IC 74LS382: S2S1S0 = 000 là CLEAR (F = 0000), còn S2S1S0 = 111 là PRESET (F = 1111) bất kể A, B, CN.',
        tip: '74382 hai đầu bảng cực dễ nhớ: 000 = toàn 0 (CLEAR), 111 = toàn 1 (PRESET)!',
        distractors: '0000 là S2S1S0 = 000; A⊕B là 100; A·B là 110.'
      }
    },
    {
      id: 70, cat: 3, lo: 'L.O.2.1', source: 'Arithmetic Slides — Slide 42 (Adder/Subtractor)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'adder_subtractor_74283',
      stem: 'In a 4-bit 2\'s-complement Adder/Subtractor built with XOR gates on B (B_i ⊕ M) and C0 = M, what happens when M = 1, A = 0101 (+5), and B = 0011 (+3)?',
      options: [
        'Result = 0010 (+2), Cout = 1, V = 0',
        'Result = 0010 (+2), Cout = 0, V = 0',
        'Result = 1000 (−8), Cout = 0, V = 1',
        'Result = 0001 (+1), Cout = 1, V = 0'
      ],
      answer: 0,
      exp: {
        core: 'Khi M = 1: B đảo thành 1100, C0 = 1. Phép cộng: 0101 + 1100 + 1 = 10010₂ ⇒ Result = 0010 (+2), Cout = 1. Kiểm tra V: C_in(MSB) = 1, Cout = 1 ⇒ V = 1 ⊕ 1 = 0 (không tràn, 5 − 3 = +2 hợp lệ!).',
        tip: 'Trong phép trừ A − B bằng bù 2: Cout = 1 là chuyện bình thường (bị bỏ qua khi đọc số có dấu), KHÔNG phải overflow!',
        distractors: 'C là kết quả của A + B (M=0); B sai Cout.'
      }
    },
    {
      id: 71, cat: 3, lo: 'L.O.2.1', source: 'Lab 3 CO1024 — Ex 4 (Oscilloscope Delay)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'Four inverters from a 7404 IC are connected in series. The total measured propagation delay from INPUT to OUTPUT on an oscilloscope is 44 ns. What is the average propagation delay per NOT gate, and is the OUTPUT inverted relative to INPUT?',
      options: [
        '11 ns per gate; OUTPUT is NOT inverted (same logic level as INPUT)',
        '11 ns per gate; OUTPUT is inverted relative to INPUT',
        '22 ns per gate; OUTPUT is NOT inverted',
        '44 ns per gate; OUTPUT is inverted'
      ],
      answer: 0,
      exp: {
        core: 'Trễ trung bình mỗi cổng = 44 ns / 4 = 11 ns. Vì số cổng NOT là số CHẴN (4 cổng), tín hiệu bị đảo 4 lần nên cùng mức logic với ngõ vào (không bị đảo)!',
        tip: 'Chẵn cổng NOT = cùng pha (Buffer); Lẻ cổng NOT = ngược pha (Inverter).',
        distractors: 'B nhầm số chẵn thành đảo pha.'
      }
    },
    {
      id: 72, cat: 3, lo: 'L.O.2.1', source: 'Arithmetic — Signed vs Unsigned Carry', isExam2024: false, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'Adding two 4-bit numbers 1110 + 1111 with Cin = 0 yields 4-bit sum 1101 and Cout = 1. Which statement is TRUE?',
      options: [
        'Unsigned overflow occurred, but signed 2\'s-complement overflow did NOT occur',
        'Both unsigned and signed 2\'s-complement overflow occurred',
        'Neither unsigned nor signed overflow occurred',
        'Signed overflow occurred, but unsigned overflow did NOT occur'
      ],
      answer: 0,
      exp: {
        core: '• Nếu đọc UNSIGNED: 14 + 15 = 29 > 15 (Cout = 1 ⇒ TRÀN unsigned!). • Nếu đọc SIGNED 2\'s comp: (−2) + (−1) = −3 = 1101₂ (nằm gọn trong [−8, +7], C_in_MSB=1 và C_out=1 ⇒ V = 1 ⊕ 1 = 0 ⇒ KHÔNG TRÀN signed!).',
        tip: 'Cùng một phép cộng phần cứng nhưng diễn giải tràn Unsigned (dùng Cout) và Signed (dùng V = Cin⊕Cout) hoàn toàn độc lập!',
        distractors: 'B sai vì nhầm Cout=1 nghĩa là tràn có dấu.'
      }
    },

    // ==================== CATEGORY 4: MULTIPLEXERS, DEMUX & 74151/74157 (73–98) ====================
    {
      id: 73, cat: 4, lo: 'L.O.2.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 6)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q6_mux',
      stem: 'For the cascaded 4-to-1 MUX circuit shown (left MUX has I0=0, I1=1, I2=1, I3=0 with S1=A, S0=B), determine the Boolean function of Z:',
      options: [
        'Z = A\'B\' + AB\'',
        'Z = A\'B\' + AB',
        'Z = A\'B + AB\'',
        'Z = AB\' + AB'
      ],
      answer: 2,
      exp: {
        core: 'MUX trái có S1=A, S0=B và I0=0, I1=1, I2=1, I3=0 ⇒ Z = A\'B\'(0) + A\'B(1) + AB\'(1) + AB(0) = A\'B + AB\' = A ⊕ B! (Lưu ý: đề gốc in trùng A và C đều là XOR, ở đây đã chỉnh A thành distractor khác để luyện chuẩn).',
        tip: 'Nhìn nhanh bảng dữ liệu 0-1-1-0 trên MUX 4:1 ⇒ lập tức nhận ra ngay hàm XOR (A⊕B); còn 1-0-0-1 là XNOR!',
        distractors: 'B là XNOR (1-0-0-1); D rút gọn thành A.'
      }
    },
    {
      id: 74, cat: 4, lo: 'L.O.2.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 7)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q6_mux',
      stem: 'In the same cascaded 4-to-1 MUX circuit (right MUX has I0=0, I1=1, I2=1, I3=0 with S1=Z and S0=C), determine the Boolean function of X:',
      options: [
        'X = A ⊕ B ⊕ C',
        'X = A\'BC + AB\'C + ABC\' + A\'B\'C\'',
        'X = AB + BC + AC',
        'X = (A ⊕ B ⊕ C)\''
      ],
      answer: 0,
      exp: {
        core: 'MUX phải cũng có dữ liệu 0-1-1-0 nên thực hiện phép XOR hai chân chọn S1 và S0: X = S1 ⊕ S0 = Z ⊕ C = (A ⊕ B) ⊕ C = A ⊕ B ⊕ C!',
        tip: 'Hai bộ XOR nối tiếp nhau ⇒ XOR 3 biến A ⊕ B ⊕ C (cũng là hàm Sum của Full Adder!).',
        distractors: 'B và D đều là (A⊕B⊕C)\' (XNOR 3 biến); C là Carry-out của Full Adder.'
      }
    },
    {
      id: 75, cat: 4, lo: 'L.O.2.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 27)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A combinational logic circuit that sends data coming from a single source to two or more separate destinations is:',
      options: ['Decoder', 'Demultiplexer', 'Encoder', 'Multiplexer'],
      answer: 1,
      exp: {
        core: 'Demultiplexer (DEMUX — bộ phân kênh / data distributor) nhận 1 ngõ vào dữ liệu duy nhất và phân phối nó ra 1 trong N ngõ ra đích dựa theo chân chọn Select.',
        tip: '1 → Nhiều = Demultiplexer (DEMUX); Nhiều → 1 = Multiplexer (MUX).',
        distractors: 'Multiplexer làm chiều ngược lại (nhiều nguồn → 1 ngõ ra).'
      }
    },
    {
      id: 76, cat: 4, lo: 'L.O.2.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 31)', isExam2024: true, isTrap: true, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q31_dec_mux',
      stem: 'What is the output F of the 2-to-4 Decoder + 4-to-1 MUX circuit shown (note the inversion bubble at the MUX output F!) when A = 1, B = 1, and C = 0?',
      options: ['F = D', 'F = D\'', 'F = ABCD', 'None of the above'],
      answer: 0,
      exp: {
        core: 'Bước 1: Chân chọn MUX là S1S0 = AC = 10₂ (= 2) ⇒ MUX chọn ngõ vào I2. Bước 2: I2 nối với ngõ ra Y1 của Decoder 2-to-4 (ngõ vào I1=D, I0=B). Ta có Y1 = I1\'·I0 = D\'·B. Thay B = 1 ⇒ Y1 = D\'. Bước 3: CẨN THẬN BONG BÓNG ĐẢO ở ngõ ra MUX! F = (Y1)\' = (D\')\' = D!',
        tip: 'Siêu bẫy của Câu 31: Không nhìn thấy vòng tròn đảo nhỏ ở đầu ra F của MUX là khoanh nhầm ngay B (F = D\')!',
        distractors: 'B (F = D\') là bẫy quên đảo qua bubble ngõ ra MUX.'
      }
    },
    {
      id: 77, cat: 4, lo: 'L.O.2.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 33)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: 'exam2024_q33_mux4',
      stem: 'The Boolean function F(A, B, C, D) realized by the 4 × 1 MUX circuit shown (S1=A, S0=B; I0=C, I1=D, I2=C\', I3=C\'D\') is:',
      options: [
        'F(A,B,C,D) = ∑m(0,1,3,5,9,10,14)',
        'F(A,B,C,D) = ∑m(2,3,5,7,8,12,13)',
        'F(A,B,C,D) = ∑m(1,2,4,5,11,14,15)',
        'F(A,B,C,D) = ∑m(2,3,5,7,8,9,12)'
      ],
      answer: 3,
      exp: {
        core: 'Xét từng cặp (A, B) cho 4 nhóm 4 minterm: • AB = 00 (m0..m3): I0 = C → C=1 tại 0010(2), 0011(3). • AB = 01 (m4..m7): I1 = D → D=1 tại 0101(5), 0111(7). • AB = 10 (m8..m11): I2 = C\' → C=0 tại 1000(8), 1001(9). • AB = 11 (m12..m15): I3 = C\'D\' (bubbled-input AND = NOR) → CD=00 tại 1100(12). Gộp lại: ∑m(2, 3, 5, 7, 8, 9, 12) ⇒ Đáp án D!',
        tip: 'Chia 16 minterm thành 4 cụm theo AB: [0..3], [4..7], [8..11], [12..15]. Chỉ cần check cụm AB=10 (I2=C\' → có 8, 9) là loại ngay A, B, C!',
        distractors: 'B có 13 thay vì 9 (nhầm I2 và I3).'
      }
    },
    {
      id: 78, cat: 4, lo: 'L.O.3.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 34)', isExam2024: true, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A 16-input multiplexer is to be used to perform parallel-to-serial data conversion. Which of the following counters would be required to provide the data select inputs?',
      options: ['MOD-16', 'MOD-8', 'MOD-4', 'MOD-2'],
      answer: 0,
      exp: {
        core: 'MUX 16 ngõ vào cần 4 đường chọn (S3S2S1S0) quét tuần tự qua đủ 16 trạng thái từ 0000 đến 1111 để đẩy lần lượt 16 bit song song ra 1 đường nối tiếp ⇒ cần bộ đếm MOD-16!',
        tip: 'N-input MUX → cần bộ đếm MOD-N để quét đủ N ngõ vào.',
        distractors: 'MOD-4 chỉ quét được 4 ngõ vào (đừng nhầm số chân chọn 4 với số trạng thái MOD-16!).'
      }
    },
    {
      id: 79, cat: 4, lo: 'L.O.2.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 40)', isExam2024: true, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: 'exam2024_q40_74151',
      stem: 'To select data input I3 of the IC 74151 8-line MUX shown (with S2 = a, S1 = b, S0 = c and E\' = 0), the select inputs must be:',
      options: [
        'a = 1, b = 1, c = 0',
        'a = 0, b = 1, c = 1',
        'a = 1, b = 0, c = 1',
        'a = 1, b = 0, c = 0'
      ],
      answer: 1,
      exp: {
        core: 'Số 3 trong nhị phân 3 bit là 011₂ ⇒ S2 = 0 (a = 0), S1 = 1 (b = 1), S0 = 1 (c = 1).',
        tip: 'S2 luôn là MSB, S0 là LSB: (S2 S1 S0) = (a b c) = 011₂ = 3.',
        distractors: 'A là 110 = I6 (lỗi hay gặp khi đảo ngược MSB/LSB!); C là I5; D là I4.'
      }
    },
    {
      id: 80, cat: 4, lo: 'L.O.2.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 41)', isExam2024: true, isTrap: true, isBlindIC: true, pdfFixed: true, diagram: 'exam2024_q40_74151',
      stem: 'Determine the minterm function of output Z(a, b, c, d) for the IC 74151 circuit shown (I7..I0 = 0, d, d, 0, d, d, 1, 0; S2=a, S1=b, S0=c):',
      options: [
        'Z(a,b,c,d) = ∑m(1,3,4,6,7,8,12,13)',
        'Z(a,b,c,d) = ∑m(0,2,4,5,7,8,9,11)',
        'Z(a,b,c,d) = ∑m(1,3,4,6,7,8,9,11)',
        'None of the above'
      ],
      answer: 3,
      exp: {
        core: '⚠️ BẪY LỚN CÂU 41 ĐỀ 2024! Mỗi chân Ik ứng với cặp minterm (2k, 2k+1) theo d=0 và d=1: • I0 = 0 ⇒ KHÔNG có m(0), m(1)! • I1 = 1 ⇒ m(2), m(3) • I2 = d ⇒ m(5) • I3 = d ⇒ m(7) • I4 = 0 ⇒ không • I5 = d ⇒ m(11) • I6 = d ⇒ m(13) • I7 = 0 ⇒ không. Kết quả chính xác: Z(a,b,c,d) = ∑m(2, 3, 5, 7, 11, 13)! Cả A, B, C đều chứa m(0) hoặc m(1) nên đều SAI ⇒ Đáp án D (None of the above)!',
        tip: 'Mẹo 3 giây loại trừ siêu tốc: Nhìn ngay I0 = 0 ⇒ m(0) và m(1) PHẢI VẮNG MẶT. Cả A, B, C đều có 0 hoặc 1 ⇒ khoanh ngay D!',
        distractors: 'Các đáp án A, B, C đều vi phạm I0 = 0 (và I7 = 0).'
      }
    },
    {
      id: 81, cat: 4, lo: 'L.O.3.1', source: 'Đề CK 2024–2025 (Mã 2003 — Câu 42)', isExam2024: true, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: 'exam2024_q40_74151',
      stem: 'Change the data inputs I7 I6 I5 I4 I3 I2 I1 I0 of the IC 74151 circuit (S2=a, S1=b, S0=c) to implement Z(a, b, c, d) = ∑m(1, 4, 5, 12, 14, 15):',
      options: [
        'I7..I0 = d  d\'  0  0  0  d  0  d',
        'I7..I0 = 1  d\'  0  0  0  1  0  d',
        'I7..I0 = d  0  d  0  0  0  d\'  d',
        'I7..I0 = d  0  1  0  0  0  d\'  1'
      ],
      answer: 1,
      exp: {
        core: 'Ghép 16 minterm thành 8 cặp (2k, 2k+1) tương ứng (d=0, d=1): • I0 (0,1): có 1 ⇒ d • I1 (2,3): không ⇒ 0 • I2 (4,5): có cả 4,5 ⇒ 1 • I3 (6,7): không ⇒ 0 • I4 (8,9): không ⇒ 0 • I5 (10,11): không ⇒ 0 • I6 (12,13): chỉ có 12 (d=0) ⇒ d\' • I7 (14,15): có cả 14,15 ⇒ 1. Đọc ngược từ I7 về I0: 1 d\' 0 0 0 1 0 d ⇒ Đáp án B!',
        tip: 'Kiểm tra cặp I7 (14,15): đề có cả 14 và 15 ⇒ I7 BẮT BUỘC = 1! Chỉ có duy nhất đáp án B bắt đầu bằng I7 = 1!',
        distractors: 'A, C, D đều ghi I7 = d (sai vì cả 14 và 15 đều có mặt).'
      }
    },
    {
      id: 82, cat: 4, lo: 'L.O.2.1', source: 'Final Review 2026 — Slide 7a', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: 'review_slide7_138_mux',
      stem: 'A 74LS138 active-low 3-to-8 decoder is permanently enabled in a combinational circuit. What logic levels must be applied to its three enable pins (G1, G2A\', G2B\')?',
      options: [
        'G1 = 1, G2A\' = 0, G2B\' = 0',
        'G1 = 0, G2A\' = 1, G2B\' = 1',
        'G1 = 1, G2A\' = 1, G2B\' = 1',
        'G1 = 0, G2A\' = 0, G2B\' = 0'
      ],
      answer: 0,
      exp: {
        core: 'IC 74LS138 có 1 chân Enable tích cực CAO (G1 hoặc E3) và 2 chân Enable tích cực THẤP (G2A\', G2B\' hoặc E1\', E2\'). Muốn IC hoạt động bắt buộc đặt G1 = 1, G2A\' = 0, G2B\' = 0.',
        tip: '74138 Enable: "1 Cao, 2 Thấp" → (1, 0, 0).',
        distractors: 'Nếu chỉ 1 trong 3 chân sai mức, toàn bộ 8 ngõ ra Y0\'..Y7\' bị kéo lên mức 1 (inactive).'
      }
    },
    {
      id: 83, cat: 4, lo: 'L.O.2.1', source: 'Final Review 2026 — Slide 7b–7c (Sửa lỗi note!)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: true, diagram: 'review_slide7_138_mux',
      stem: 'In the circuit with permanently enabled 74LS138 (address A2A1A0) whose outputs Y2\', Y3\', Y4\', Y5\' feed I0, I1, I2, I3 of a 4-to-1 MUX (S1=A4, S0=A3) followed by an inverter to form F(A4,A3,A2,A1,A0), express F as a sum of minterms:',
      options: [
        'F = ∑m(2, 3, 4, 5)',
        'F = ∑m(2, 11, 20, 29)',
        'F = ∑m(0, 9, 18, 27)',
        'F = ∑m(2, 10, 20, 28)'
      ],
      answer: 1,
      exp: {
        core: '⚠️ BẪY CHẾT NGƯỜI TRONG FINAL REVIEW SLIDE 7 (Note xanh ghi nhầm F(2,3,4,5))! Do có cổng NOT ở sau MUX, F = 1 khi ngõ ra Y_k\' được chọn tích cực (= 0): • A4A3 = 00 → chọn Y2\' → cần A2A1A0 = 010 ⇒ 00010₂ = 2. • A4A3 = 01 → chọn Y3\' → cần A2A1A0 = 011 ⇒ 01011₂ = 8 + 3 = 11! • A4A3 = 10 → chọn Y4\' → cần A2A1A0 = 100 ⇒ 10100₂ = 16 + 4 = 20! • A4A3 = 11 → chọn Y5\' → cần A2A1A0 = 101 ⇒ 11101₂ = 16 + 8 + 5 = 29! Vậy F = ∑m(2, 11, 20, 29)!',
        tip: 'Đừng bao giờ quên cộng trọng số của 2 bit cao A4 (16) và A3 (8)! Công thức: minterm = 8·(A4A3) + k.',
        distractors: 'Option A (2,3,4,5) là lỗi quên ghép 2 bit cao A4A3!'
      }
    },
    {
      id: 84, cat: 4, lo: 'L.O.2.1', source: 'Final Review 2026 — Slide 7d', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: 'review_slide7_138_mux',
      stem: 'For the same 74LS138 + 4-to-1 MUX + Inverter circuit above, evaluate F for the 5-bit input words 10100 and 01100, and state the inverter\'s purpose:',
      options: [
        'F(10100) = 1, F(01100) = 0; the inverter converts the active-LOW decoder output into an active-HIGH output F',
        'F(10100) = 0, F(01100) = 1; the inverter increases fan-out',
        'F(10100) = 1, F(01100) = 1; the inverter eliminates glitches',
        'F(10100) = 0, F(01100) = 0; the inverter disables the MUX'
      ],
      answer: 0,
      exp: {
        core: '• Với 10100 (= 20): A4A3=10 → MUX chọn I2 = Y4\'; đồng thời A2A1A0=100 (4) nên Y4\'=0 → qua inverter cho F = 1. • Với 01100 (= 12): A4A3=01 → MUX chọn I1 = Y3\'; nhưng A2A1A0=100 (4 ≠ 3) nên Y3\'=1 → qua inverter cho F = 0. Mục đích cổng NOT là đổi tín hiệu tích cực thấp (0) của 74LS138 thành hàm F tích cực cao (1).',
        tip: 'Đã có F = ∑m(2,11,20,29) → tra ngay 20 ∈ F (F=1), 12 ∉ F (F=0)!',
        distractors: 'C sai vì 01100 chọn Y3\' (không phải Y4\').'
      }
    },
    {
      id: 85, cat: 4, lo: 'L.O.2.1', source: 'Exercise 2 — Q18 (D = MSB Trap!)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: 'ex2_q18_74151',
      stem: 'Given Y(A, B, C, D) implemented by a 74151 MUX with S2=A, S1=B, S0=C and inputs I0=0, I1=D, I2=0, I3=D, I4=0, I5=0, I6=1, I7=0 (with D = MSB). What is the simplified Boolean expression for Y?',
      options: [
        'Y = A\'CD + ABC\'',
        'Y = A\'B\'CD + ABC\'',
        'Y = A\'CD\' + ABC',
        'Y = CD + ABC\''
      ],
      answer: 0,
      exp: {
        core: 'Viết trực tiếp từ các ngõ vào khác 0 của MUX: • I1 (A\'B\'C) = D → A\'B\'CD • I3 (A\'BC) = D → A\'BCD • I6 (ABC\') = 1 → ABC\'. Gộp hai tích đầu: A\'B\'CD + A\'BCD = A\'CD(B\'+B) = A\'CD. Kết quả: Y = A\'CD + ABC\'!',
        tip: 'Viết biểu thức theo biến A, B, C, D không phụ thuộc biến nào là MSB — nhưng nếu đề hỏi ∑m(...) thì PHẢI kiểm tra kỹ biến nào là MSB!',
        distractors: 'B quên gộp I3; D thiếu A\' nên sai ở I5, I7.'
      }
    },
    {
      id: 86, cat: 4, lo: 'L.O.3.1', source: 'MSI Slides — Slide 25 (Cascading 74151)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'How are two 74HC151 (8-to-1 MUX) ICs combined to construct a single 16-to-1 Multiplexer with select lines S3S2S1S0?',
      options: [
        'Connect S2,S1,S0 in parallel to both chips; connect S3 to E\' of the first chip and S3\' (via inverter) to E\' of the second chip; combine the two Z outputs with a 2-input OR gate',
        'Connect S3 to E\' of both chips and combine Z outputs with an AND gate',
        'Connect Z of the first chip to S0 of the second chip',
        'Connect Z\' outputs together directly without any gate'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 25 (MSI Circuits): Khi S3 = 0, chip trên được kích hoạt (E\'=0) chọn I0..I7, còn chip dưới bị khóa (E\'=1 → Z_low = 0). Khi S3 = 1, chip dưới được kích hoạt chọn I8..I15, chip trên xuất Z_high = 0. Vì chip bị khóa luôn xuất Z = 0, ta chỉ cần 1 cổng OR (Z_high + Z_low) để gộp ngõ ra!',
        tip: 'Nhớ chi tiết 74151 khi bị Disable (E\' = 1): Z = 0, Z\' = 1 ⇒ Gộp 2 chân Z dùng cổng OR!',
        distractors: 'Dùng AND (B) sẽ luôn ra 0 vì lúc nào cũng có 1 chip xuất 0!'
      }
    },
    {
      id: 87, cat: 4, lo: 'L.O.2.1', source: 'MSI Slides — Slide 23 (74ALS151 Disabled Output)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'On a 74ALS151 8-to-1 MUX, when the active-low enable pin E\' is held HIGH (1), what are the outputs Z and Z\'?',
      options: [
        'Z = 0, Z\' = 1',
        'Z = 1, Z\' = 0',
        'Z = 0, Z\' = 0',
        'Both Z and Z\' are High-Impedance (Hi-Z)'
      ],
      answer: 0,
      exp: {
        core: 'Theo bảng chân trị 74ALS151 (Slide 23 MSI Circuits): Khi E\' = H (disabled), bất kể S2S1S0 và I0..I7 là gì, ngõ ra Z bị ép xuống L (0) và ngõ ra đảo Z\' bị ép lên H (1). 74151 KHÔNG có ngõ ra tri-state!',
        tip: '74151 disabled (E\'=1) ⇒ Z = 0, Z\' = 1 (không phải Hi-Z!).',
        distractors: 'D bẫy nhầm với 74173/74373/74251 (74251 mới là MUX tri-state).'
      }
    },
    {
      id: 88, cat: 4, lo: 'L.O.2.1', source: 'MSI Slides — Slide 26 (74ALS157 Quad 2:1 MUX)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'What is the function of IC 74ALS157 / 74HC157, and what happens to its four outputs (Za, Zb, Zc, Zd) when E\' = 0 and S = 1?',
      options: [
        'Quad 2-to-1 MUX; outputs follow (I1a, I1b, I1c, I1d)',
        'Quad 2-to-1 MUX; outputs follow (I0a, I0b, I0c, I0d)',
        'Quad 2-to-1 MUX; all outputs are forced LOW (0000)',
        'Dual 4-to-1 MUX; outputs select channel 1'
      ],
      answer: 0,
      exp: {
        core: 'IC 74ALS157 là Quad 2-to-1 Multiplexer (4 bộ MUX 2:1 dùng chung chân chọn S và chân cho phép tích cực thấp E\'). Khi E\'=0 và S=1: Za..Zd = I1a..I1d. Khi E\'=1: tất cả Za..Zd = 0.',
        tip: 'Nhớ nhanh họ MUX 7415x: 74151 = 8:1; 74153 = Dual 4:1; 74157 = Quad 2:1.',
        distractors: 'B ứng với S = 0; C ứng với E\' = 1; D là IC 74153.'
      }
    },
    {
      id: 89, cat: 4, lo: 'L.O.3.1', source: 'Exercise 2 — Q17 (Half-Subtractor with 2:1 MUX)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'To implement a Half-Subtractor (Difference D = X ⊕ Y, Borrow B = X\'Y) using two 2-to-1 MUXes with select line S = X, what inputs (I0, I1) are needed for the D-MUX and B-MUX?',
      options: [
        'D-MUX: (I0 = Y, I1 = Y\') ; B-MUX: (I0 = Y, I1 = 0)',
        'D-MUX: (I0 = Y\', I1 = Y) ; B-MUX: (I0 = 0, I1 = Y)',
        'D-MUX: (I0 = Y, I1 = Y\') ; B-MUX: (I0 = 0, I1 = Y\')',
        'D-MUX: (I0 = 1, I1 = Y) ; B-MUX: (I0 = Y\', I1 = 0)'
      ],
      answer: 0,
      exp: {
        core: 'Công thức MUX 2:1 với S = X: Z = X\'·I0 + X·I1. • Với D = X\'Y + XY\' ⇒ I0 = Y, I1 = Y\'. • Với Borrow B = X\'Y = X\'·Y + X·0 ⇒ I0 = Y, I1 = 0!',
        tip: 'Đặt X=0 → Z=I0; đặt X=1 → Z=I1. Cho X=0: D=Y, B=Y; cho X=1: D=Y\', B=0 ⇒ ra ngay đáp án A!',
        distractors: 'B đảo ngược vai trò X và Y (cho X\'Y\'+XY và XY).'
      }
    },
    {
      id: 90, cat: 4, lo: 'L.O.3.1', source: 'Lab 5 CO1024 — Ex 3 (74151 Implementation)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'To implement the INVERSE of F(X, Y, Z) = ΠM(0, 2, 3, 5, 6) using a single 74151 IC with S2=X, S1=Y, S0=Z (taking output from Z pin), what values must be tied to I7 I6 I5 I4 I3 I2 I1 I0?',
      options: [
        '0 1 1 0 1 1 0 1',
        '1 0 0 1 0 0 1 0',
        '0 1 1 0 1 1 1 0',
        '1 0 1 1 0 1 1 0'
      ],
      answer: 0,
      exp: {
        core: 'F = ΠM(0, 2, 3, 5, 6) ⇒ F\' = ∑m(0, 2, 3, 5, 6). Với 3 biến đưa hết vào S2, S1, S0: Ik = 1 nếu k ∈ {0, 2, 3, 5, 6}, ngược lại = 0. Vậy I0=1, I1=0, I2=1, I3=1, I4=0, I5=1, I6=1, I7=0. Đọc từ I7 về I0: 0 1 1 0 1 1 0 1! (Lưu ý: nếu lấy từ chân Z\' của 74151 thì mới nối ngược lại!).',
        tip: 'Đọc kỹ thứ tự bit đề hỏi: I7..I0 (từ cao xuống thấp) hay I0..I7 (từ thấp lên cao)!',
        distractors: 'B là biểu diễn của F (chưa lấy inverse); C là viết ngược thứ tự I0..I7!'
      }
    },
    {
      id: 91, cat: 4, lo: 'L.O.2.1', source: 'MSI Slides — Slide 29 (74LS138 as 1:8 DEMUX)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'A 74ALS138 is wired as a 1-to-8 Demultiplexer with A2A1A0 = 000, E2\' = 0, E3 = 1, and a square-wave data signal I applied to E1\'. What appears on O0\' and on O1\'–O7\'?',
      options: [
        'O0\' follows the exact waveform of I (same phase); O1\'–O7\' stay HIGH (1)',
        'O0\' is the inverted waveform of I; O1\'–O7\' stay LOW (0)',
        'O0\' follows the exact waveform of I; O1\'–O7\' stay LOW (0)',
        'All outputs O0\'–O7\' follow I'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 29 (MSI Circuits): Khi E1\' = 0 → 74138 được bật → O0\' tích cực mức thấp (= 0). Khi E1\' = 1 → 74138 bị khóa → toàn bộ ngõ ra = 1 (nên O0\' = 1). Do đó O0\' = I (cùng pha!), còn tất cả O1\'–O7\' luôn ở mức Logic 1!',
        tip: 'Hai lần đảo (E1\' active-low VÀ O0\' active-low) triệt tiêu nhau ⇒ O0\' theo ĐÚNG pha tín hiệu trên E1\'!',
        distractors: 'B và C nhầm mức nghỉ của ngõ ra active-low (mức nghỉ là 1, không phải 0!).'
      }
    },
    {
      id: 92, cat: 4, lo: 'L.O.2.1', source: 'Exercise 2 — Q15 & Q16 (MUX vs DEMUX)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'A 1-to-4 active-HIGH Demultiplexer has data input F, select lines (a = S1, b = S0), and outputs A, B, C, D (for 00, 01, 10, 11). What is the Boolean expression for output C?',
      options: ['C = a·b\'·F', 'C = a\'·b·F', 'C = a·b·F', 'C = a\'·b\'·F'],
      answer: 0,
      exp: {
        core: 'Ngõ ra C ứng với mã chọn thứ 2 (ab = 10 ⇒ a·b\'). Do đó C = a·b\'·F (A = a\'b\'F, B = a\'bF, C = ab\'F, D = abF).',
        tip: 'Mỗi ngõ ra của DEMUX chính là: (Minterm của đường chọn) · (Tín hiệu Data input F).',
        distractors: 'B là ngõ ra B (01); C là ngõ ra D (11); D là ngõ ra A (00).'
      }
    },
    {
      id: 93, cat: 4, lo: 'L.O.3.1', source: 'MSI Design — Universal Logic with MUX', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'What is the maximum number of variables of ANY arbitrary Boolean function that can be implemented using a single 8-to-1 MUX (plus at most one NOT gate)?',
      options: ['3 variables', '4 variables', '5 variables', '8 variables'],
      answer: 1,
      exp: {
        core: 'MUX 2ⁿ-to-1 có n chân chọn ⇒ luôn cài đặt được MỌI hàm (n + 1) biến (đưa n biến vào Select, biến thứ n+1 đưa vào các chân Data dưới dạng {0, 1, x, x\'}). Với 8-to-1 MUX (n = 3) ⇒ cài đặt được mọi hàm 3 + 1 = 4 biến!',
        tip: '2:1 MUX → mọi hàm 2 biến; 4:1 MUX → mọi hàm 3 biến; 8:1 MUX → mọi hàm 4 biến; 16:1 MUX → mọi hàm 5 biến!',
        distractors: '3 biến là chưa tận dụng hết khả năng (không cần cổng NOT); 5 biến chỉ cài được một số hàm đặc biệt, không phải mọi hàm.'
      }
    },
    {
      id: 94, cat: 4, lo: 'L.O.3.1', source: 'MSI Design — Minimum 4:1 MUXes for 16:1 MUX', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'How many 4-to-1 multiplexers (without enable inputs) are required to construct a 16-to-1 multiplexer?',
      options: ['4', '5', '6', '8'],
      answer: 1,
      exp: {
        core: 'Tầng 1 cần 4 bộ MUX 4:1 để thu gọn 16 ngõ vào xuống 4 ngõ ra trung gian (dùng S1, S0). Tầng 2 cần 1 bộ MUX 4:1 để chọn 1 trong 4 ngõ ra đó (dùng S3, S2). Tổng = 4 + 1 = 5 bộ MUX 4:1!',
        tip: 'Cây 4:1 MUX cho 16:1 giống hệt cây 2:4 Decoder cho 4:16 ⇒ ĐỀU cần 4 + 1 = 5 IC!',
        distractors: '4 bộ chỉ tạo được 4 ngõ ra riêng lẻ, thiếu bộ thứ 5 để gộp lại.'
      }
    },
    {
      id: 95, cat: 4, lo: 'L.O.2.1', source: 'MSI Slides — Slide 30 (Security Monitoring System)', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'In the 8-door Security Monitoring System (74HC151 MUX + 74HC138 DEMUX driven by a common MOD-8 counter), why are both ICs driven by the same Q2Q1Q0 counter outputs?',
      options: [
        'So that when the MUX samples Door k, the DEMUX simultaneously routes the status to LED k on the monitoring panel (time-division multiplexing)',
        'To double the clock frequency of the system',
        'To convert binary to BCD for a 7-segment display',
        'To disable both ICs during odd clock cycles'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 30 (MSI Circuits): Đây là ứng dụng ghép kênh phân chia theo thời gian (TDM): dùng chung 1 dây truyền giữa MUX 74HC151 và DEMUX 74HC138. Bộ đếm MOD-8 đồng bộ địa chỉ chọn S2S1S0 = A2A1A0 để cửa k luôn chiếu đúng vào LED k!',
        tip: 'MUX + DEMUX chung bộ đếm địa chỉ = Truyền dữ liệu đa kênh qua 1 đường dây (Time-Division Multiplexing).',
        distractors: 'B, C, D không phải chức năng của mạch giám sát 8 cửa.'
      }
    },
    {
      id: 96, cat: 4, lo: 'L.O.3.1', source: 'Lab 6 CO1024 — Ex 1 (2-IC 5-Variable Design)', isExam2024: false, isTrap: true, isBlindIC: true, pdfFixed: false, diagram: null,
      stem: 'Consider F(A, B, C, D, E) = ∑m(0, 2, 3, 8, 9, 16, 17, 18, 24, 25). Notice which pairs of minterms depend on A or E. How can F be realized using ONLY TWO MSI/gate ICs (such as one 74151 + one basic gate IC)?',
      options: [
        'Use a 74151 with S2=B, S1=C, S0=D so each data input Ik is a simple function of (A, E) computable with gates from a single quad-gate IC',
        'Use two 74138 decoders with no other gates',
        'Use a single 7485 comparator and one 7447 decoder',
        'It is impossible with fewer than four 74151 ICs'
      ],
      answer: 0,
      exp: {
        core: 'Trong Lab 6 Ex 1: Nếu chọn S2=B, S1=C, S0=D (3 biến giữa): • BCD=000 (m0,1,16,17): m0,16,17 có mặt ⇒ A + E\' • BCD=001 (m2,3,18,19): m2,3,18 ⇒ A\' + E\' • BCD=100 (m8,9,24,25): có đủ cả 4 ⇒ 1! • 5 tổ hợp BCD còn lại đều = 0! Như vậy chỉ cần 1 IC 74151 + 1 IC cổng NAND 7400 (vì A+E\' = (A\'E)\' và A\'+E\' = (AE)\'!) — ĐÚNG 2 IC!',
        tip: 'Mẹo chọn chân Select cho MUX khi hàm có nhiều biến: Chọn các biến nào làm nhiều cột bằng 0 hoặc 1 nhất (ở đây B,C,D gom 5/8 ngõ vào bằng 0 và 1 ngõ vào bằng 1)!',
        distractors: 'B không thể gộp 10 minterm mà không có cổng OR/NAND.'
      }
    },
    {
      id: 97, cat: 4, lo: 'L.O.2.1', source: 'MSI Slides — Slide 22 (Tri-State 4:1 MUX)', isExam2024: false, isTrap: false, isBlindIC: false, pdfFixed: false, diagram: null,
      stem: 'In a 4-to-1 Multiplexer built using four tri-state buffers and a 2-to-4 decoder, what is the critical role of the 2-to-4 decoder?',
      options: [
        'It guarantees that exactly ONE tri-state buffer is enabled at any time while the other three remain in High-Z, preventing bus contention',
        'It inverts all four data inputs simultaneously',
        'It latches the output Z on the rising edge of a clock',
        'It converts active-LOW inputs into BCD'
      ],
      answer: 0,
      exp: {
        core: 'Theo Slide 22 (MSI Circuits): Các ngõ ra của 4 bộ đệm 3 trạng thái được nối chung vào 1 dây Z. Bộ giải mã 2-to-4 bảo đảm tại mọi thời điểm CHỈ CÓ ĐÚNG 1 bộ đệm được mở (Enable), 3 bộ kia ở trạng thái trở kháng cao (Hi-Z) để không gây chập mạch.',
        tip: 'Decoder + Tri-state buffers = Chỉ 1 nguồn nói, tất cả nguồn khác im lặng (Hi-Z)!',
        distractors: 'Mạch MUX là tổ hợp nên không có clock latch (loại C).'
      }
    },
    {
      id: 98, cat: 4, lo: 'L.O.2.1', source: 'Exam Format — 74151 Practice', isExam2024: false, isTrap: false, isBlindIC: true, pdfFixed: false, diagram: { type: '74151', inputs: ['d', '1', '0', 'd\'', '1', '0', 'd', '0'], selects: ['A', 'B', 'C'], note: 'E\' = 0, S2=A, S1=B, S0=C' },
      stem: 'For the 74151 MUX shown (I0=d, I1=1, I2=0, I3=d\', I4=1, I5=0, I6=d, I7=0; S2=A, S1=B, S0=C), what is the minterm expansion of Z(A, B, C, d)?',
      options: [
        'Z = ∑m(1, 2, 3, 6, 8, 9, 13)',
        'Z = ∑m(0, 2, 3, 7, 8, 9, 12)',
        'Z = ∑m(1, 2, 3, 7, 8, 9, 13)',
        'Z = ∑m(1, 2, 3, 6, 8, 9, 12)'
      ],
      answer: 0,
      exp: {
        core: 'Đọc từng cặp (2k, 2k+1) theo d=0 và d=1: • I0 = d → m(1) • I1 = 1 → m(2, 3) • I2 = 0 → none • I3 = d\' → m(6) • I4 = 1 → m(8, 9) • I5 = 0 → none • I6 = d → m(13) • I7 = 0 → none. Tổng hợp: ∑m(1, 2, 3, 6, 8, 9, 13) ⇒ Đáp án A!',
        tip: 'Cặp k luôn là (2k cho d\', 2k+1 cho d). I3=d\' ⇒ số chẵn 2×3 = 6; I6=d ⇒ số lẻ 2×6+1 = 13!',
        distractors: 'C nhầm I3=d\' thành 7 (số lẻ); D nhầm I6=d thành 12 (số chẵn).'
      }
    }
  ];

  global.DS_QUESTIONS_P2 = PART2;
})(window);
