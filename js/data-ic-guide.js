/* ==========================================================================
   CO1023 Digital Systems — Master 74xx IC Dictionary (Unlabeled Exam Prep),
   30 Exam Traps (including 2024 PDF errata), and 10/10 Formula Cheat Sheet
   ========================================================================== */
(function (global) {
  'use strict';

  const IC_DIRECTORY = [
    // --- Basic Gates (Labs 1–2) ---
    {
      code: '7400',
      family: 'Cổng Logic (Lab 1–2)',
      name: 'Quad 2-Input NAND Gate',
      pins: '4 cổng NAND 2 ngõ vào độc lập',
      active: 'Y = (A · B)\'',
      trigger: 'Tổ hợp (Combinational)',
      examTip: 'Cổng vạn năng (Universal Gate). Thiết kế Full Adder thuần NAND tốn 9 cổng NAND. Mạch phát hiện cạnh (Lab 3) thường dùng 3 cổng NAND nối tiếp làm NOT + 1 NAND cuối.'
    },
    {
      code: '7402',
      family: 'Cổng Logic (Lab 1–2)',
      name: 'Quad 2-Input NOR Gate',
      pins: '4 cổng NOR 2 ngõ vào độc lập',
      active: 'Y = (A + B)\'',
      trigger: 'Tổ hợp',
      examTip: 'Cổng vạn năng. CẨN THẬN BẪY DISABLE: Khi bị khóa (enable = 1), NOR cho ngõ ra = 0 (khác với NAND và OR cho ngõ ra = 1!).'
    },
    {
      code: '7404',
      family: 'Cổng Logic (Lab 1–2)',
      name: 'Hex Inverter (NOT Gate)',
      pins: '6 cổng NOT độc lập',
      active: 'Y = A\'',
      trigger: 'Tổ hợp',
      examTip: 'Dùng đo trễ truyền (t_pd) bằng chuỗi chẵn/lẻ cổng NOT trên dao động ký (Lab 3). Chuỗi lẻ cổng NOT tạo xung cạnh hẹp rộng k·t_pd.'
    },
    {
      code: '7408',
      family: 'Cổng Logic (Lab 1–2)',
      name: 'Quad 2-Input AND Gate',
      pins: '4 cổng AND 2 ngõ vào',
      active: 'Y = A · B',
      trigger: 'Tổ hợp',
      examTip: 'Khi bị khóa (enable = 0), ngõ ra = 0. Dùng trong bộ đếm đồng bộ (AND các ngõ ra tầng thấp để kích J=K=1 tầng cao).'
    },
    {
      code: '7432',
      family: 'Cổng Logic (Lab 1–2)',
      name: 'Quad 2-Input OR Gate',
      pins: '4 cổng OR 2 ngõ vào',
      active: 'Y = A + B',
      trigger: 'Tổ hợp',
      examTip: 'Khi bị khóa (enable = 1), ngõ ra = 1! Dùng gộp ngõ ra của hai IC 74151 thành MUX 16-to-1.'
    },
    {
      code: '7486',
      family: 'Cổng Logic (Lab 1–2)',
      name: 'Quad 2-Input XOR Gate',
      pins: '4 cổng XOR 2 ngõ vào',
      active: 'Y = A ⊕ B = A\'B + AB\'',
      trigger: 'Tổ hợp',
      examTip: 'Dùng trong mạch tạo bit chẵn/lẻ (Parity Generator — Lab 2), bộ cộng Full Adder (S = A⊕B⊕Cin), kiểm tra tràn có dấu (V = Cin⊕Cout), và đảo có điều kiện B⊕SUB.'
    },

    // --- Flip-Flops (Labs 2–3, 6) ---
    {
      code: '7473',
      family: 'Flip-Flop (Lab 2–3, 6)',
      name: 'Dual J-K Flip-Flop with Clear',
      pins: '2 JK-FF, ngõ vào J, K, CLK\', CLR\' (không có PRE\')',
      active: 'CLR\' tích cực MỨC THẤP bất đồng bộ',
      trigger: 'Cạnh xuống (NGT — Negative Edge)',
      examTip: 'RẤT HAY RA THI: NGT + nối Q vào CLK tầng kế = Đếm LÊN (Up); nối Q\' vào CLK tầng kế = Đếm XUỐNG (Down). Nối J=K=1 để Toggle.'
    },
    {
      code: '7474',
      family: 'Flip-Flop (Lab 2–3, 6)',
      name: 'Dual D-Type Flip-Flop with Preset & Clear',
      pins: '2 D-FF, có đủ PRE\' và CLR\' tích cực thấp',
      active: 'PRE\' = 0 → Q=1; CLR\' = 0 → Q=0 (bất đồng bộ)',
      trigger: 'Cạnh lên (PGT — Positive Edge)',
      examTip: 'NGƯỢC VỚI 7473: Vì là PGT nên muốn làm bộ đếm LÊN bất đồng bộ (Lab 3) phải nối Q\' vào CLK tầng sau (hoặc Q nối CLK tầng sau sẽ đếm XUỐNG!). Nối Q\' về D để chia đôi tần số.'
    },
    {
      code: '7476',
      family: 'Flip-Flop (Lab 2–3, 6)',
      name: 'Dual J-K Flip-Flop with Preset & Clear',
      pins: '2 JK-FF, có cả PRE\' và CLR\' tích cực thấp',
      active: 'PRE\' và CLR\' bất đồng bộ, tích cực mức 0',
      trigger: 'Cạnh xuống (NGT)',
      examTip: 'Giống 7473 nhưng có thêm chân PRE\' (Preset). Nếu PRE\'=0 và CLR\'=0 cùng lúc là trạng thái cấm/không xác định.'
    },
    {
      code: '74175',
      family: 'Flip-Flop (Lab 2–3, 6)',
      name: 'Quad D-Type Flip-Flop with Common Clock & Clear',
      pins: '4 D-FF chung 1 CLK, chung 1 CLR\', có đủ Q và Q\'',
      active: 'CLR\' bất đồng bộ tích cực mức THẤP',
      trigger: 'Cạnh lên (PGT)',
      examTip: 'Xuất hiện ở Lab 6 (thiết kế bộ tích lũy 8-bit Accumulator dùng hai IC 74175 + hai IC 7483/74283).'
    },

    // --- Arithmetic & ALU (Arithmetic Slides, Lab 4, 6) ---
    {
      code: '7483 / 74283',
      family: 'Số học & ALU',
      name: '4-Bit Binary Parallel Adder (with Fast Look-Ahead Carry)',
      pins: 'A3..A0, B3..B0, C0 (Cin) → Σ3..Σ0 (Sum), C4 (Cout)',
      active: 'Tích cực mức CAO toàn bộ',
      trigger: 'Tổ hợp (bên trong có mạch Carry Look-Ahead)',
      examTip: '7483 và 74283 (74LS283/74HC283) giống hệt chức năng (chỉ khác vị trí chân Vcc/GND). Nối tầng 8-bit: C4 tầng thấp → C0 tầng cao. Làm mạch trừ A−B: đảo B (1\'s comp) và nối C0 = 1! Dùng làm bộ chuyển đổi BCD-sang-Binary (2 IC 74HC83).'
    },
    {
      code: '74382',
      family: 'Số học & ALU',
      name: '4-Bit Arithmetic Logic Unit (74LS382 / 74HC382)',
      pins: 'A3..A0, B3..B0, CN, S2S1S0 → F3..F0, CN+4, OVR',
      active: 'S2S1S0 chọn 8 phép toán; OVR=1 báo tràn có dấu',
      trigger: 'Tổ hợp',
      examTip: 'THUỘC BẢNG S2S1S0: 000=CLEAR (0000), 001=B−A (cần CN=1), 010=A−B (cần CN=1), 011=A+B (cần CN=0), 100=A⊕B, 101=A+B (OR), 110=AB (AND), 111=PRESET (1111). Nối tầng 8-bit: CN+4(Z1) → CN(Z2), lấy OVR của Z2 (tầng cao)!'
    },

    // --- MSI Decoders, Encoders, MUX, Comparators (MSI Slides, Lab 5–6) ---
    {
      code: '74138',
      family: 'MSI Tổ hợp',
      name: '3-to-8 Line Decoder / Demultiplexer (74LS138 / 74ALS138)',
      pins: 'Địa chỉ A2,A1,A0; Enable: G1 (E3), G2A\' (E1\'), G2B\' (E2\'); Ngõ ra O0\'..O7\'',
      active: 'Ngõ ra tích cực MỨC THẤP! Enable khi G1=1, G2A\'=0, G2B\'=0',
      trigger: 'Tổ hợp',
      examTip: 'SIÊU QUAN TRỌNG: Phải nhớ đúng 3 chân Enable (1 cao, 2 thấp)! Dùng làm DEMUX 1-to-8: giữ E2\'=0, E3=1, đưa Data vào E1\'. Ghép 4 IC 74138 thành Decoder 5-to-32 (dùng A4, A3 nối vào các chân Enable).'
    },
    {
      code: '7442',
      family: 'MSI Tổ hợp',
      name: 'BCD-to-Decimal (1-of-10) Decoder (74LS42 / 74HC42)',
      pins: 'Ngõ vào D,C,B,A (BCD) → 10 ngõ ra O0\'..O9\'',
      active: 'Ngõ ra tích cực MỨC THẤP. KHÔNG có chân Enable!',
      trigger: 'Tổ hợp',
      examTip: 'Nếu ngõ vào là mã BCD không hợp lệ (1010 đến 1111 = 10..15) thì KHÔNG có ngõ ra nào tích cực (tất cả O0\'..O9\' đều = 1). 7445 giống 7442 nhưng ngõ ra open-collector chịu dòng/áp cao.'
    },
    {
      code: '7447 / 7446',
      family: 'MSI Tổ hợp',
      name: 'BCD-to-7-Segment Decoder/Driver (Active-LOW)',
      pins: 'D,C,B,A, LT\', BI\'/RBO\', RBI\' → a\', b\', c\', d\', e\', f\', g\'',
      active: 'Ngõ ra tích cực MỨC THẤP (0 = SÁNG, 1 = TẮT) — lái LED Common-Anode!',
      trigger: 'Tổ hợp',
      examTip: 'RA THI TRỰC TIẾP (Câu 32 đề 2024)! Số 4 bật b,c,f,g ⇒ a\'b\'c\'d\'e\'f\'g\' = 1001100! Nhớ phân biệt: 7447 lái Common-Anode (tích cực 0), còn 7448 lái Common-Cathode (tích cực 1).'
    },
    {
      code: '74147',
      family: 'MSI Tổ hợp',
      name: 'Decimal-to-BCD Priority Encoder (74LS147)',
      pins: '9 ngõ vào A1\'..A9\' (tích cực thấp) → 4 ngõ ra O3\'..O0\' (BCD đảo)',
      active: 'CẢ ngõ vào và ngõ ra đều tích cực MỨC THẤP (Inverted BCD)!',
      trigger: 'Tổ hợp',
      examTip: 'Không có chân A0\' (khi tất cả A1\'..A9\' = 1 thì ngõ ra O3\'..O0\' = 1111 tương ứng đảo của 0000). Nếu nhiều chân = 0 cùng lúc, chân CÓ SỐ LỚN NHẤT thắng (VD: A3\'=0 và A7\'=0 → xuất đảo của 7 = 1000).'
    },
    {
      code: '74151',
      family: 'MSI Tổ hợp',
      name: '8-to-1 Line Multiplexer / Data Selector (74ALS151 / 74HC151)',
      pins: 'Data I0..I7, Select S2,S1,S0, Enable E\' → Ngõ ra Z và Z\'',
      active: 'E\' tích cực MỨC THẤP (E\'=1 thì Z=0, Z\'=1)',
      trigger: 'Tổ hợp',
      examTip: 'RA THI 3 CÂU LIÊN TIẾP (Câu 40–42 đề 2024)! Khi thực hiện hàm 4 biến Z(a,b,c,d): nối S2=a, S1=b, S0=c; mỗi cặp minterm (2k, 2k+1) quyết định Ik ∈ {0, 1, d, d\'}. Ghép 2 IC 74151 + 1 cổng OR thành MUX 16-to-1.'
    },
    {
      code: '74157',
      family: 'MSI Tổ hợp',
      name: 'Quad 2-to-1 Multiplexer (74ALS157 / 74HC157)',
      pins: '4 bộ MUX 2:1 (I0a..d, I1a..d), 1 chân chọn S chung, 1 chân E\' chung → Za..Zd',
      active: 'E\'=1 → toàn bộ Z=0; E\'=0, S=0 → chọn I0; E\'=0, S=1 → chọn I1',
      trigger: 'Tổ hợp',
      examTip: 'Chuyển mạch đồng thời cả bus 4-bit giữa 2 nguồn dữ liệu 4-bit.'
    },
    {
      code: '7485',
      family: 'MSI Tổ hợp',
      name: '4-Bit Magnitude Comparator (74LS85 / 74HC85)',
      pins: 'A3..A0, B3..B0; Cascade In: I(A>B), I(A<B), I(A=B) → Out: O(A>B), O(A<B), O(A=B)',
      active: 'Ngõ vào/ra tích cực MỨC CAO (so sánh số KHÔNG DẤU — unsigned)',
      trigger: 'Tổ hợp',
      examTip: 'RA THI CỰC GẮT (Câu 23 & 36–39 đề 2024)! 1) Nối tầng: ngõ ra tầng THẤP → ngõ vào tầng CAO; tầng thấp nhất nối (I>=0, I<=0, I==1). 2) BẪY 5-BIT: Khi I(A=B)=1 thì I(A>B) & I(A<B) là don\'t care ⇒ So sánh 5 bit chỉ cần 1 IC 7485 + 1 cổng XNOR (nối I>=A0, I<=B0, I==A0 XNOR B0)!'
    },

    // --- Counters (Counters Slides, Exam 2024, Lab 5) ---
    {
      code: '74293',
      family: 'Bộ đếm (Counter)',
      name: '4-Bit Asynchronous Ripple Counter (74LS293)',
      pins: 'CP0\' (cho Q0), CP1\' (cho Q1..Q3), MR1 & MR2 (Reset), Q3..Q0',
      active: 'Reset bất đồng bộ tích cực CAO: MR1=1 VÀ MR2=1 → 0000',
      trigger: 'Cạnh xuống (NGT) trên CP0\' và CP1\'',
      examTip: 'Gồm 2 khối rời: MOD-2 (Q0) và MOD-8 (Q1,Q2,Q3). Muốn đếm MOD-16 phải nối ngoài Q0 → CP1\'. Muốn MOD-10: nối Q3→MR1, Q1→MR2 (reset tại 1010 = 10).'
    },
    {
      code: '74160 / 74161',
      family: 'Bộ đếm (Counter)',
      name: '4-Bit Synchronous Up Counter (Async Clear)',
      pins: 'CLK, ENT, ENP, CLR\', LOAD\', D,C,B,A → QD..QA, RCO',
      active: 'CLR\' = BẤT ĐỒNG BỘ (tích cực 0); LOAD\' = ĐỒNG BỘ (tích cực 0)',
      trigger: 'Cạnh lên (PGT)',
      examTip: '74160 = MOD-10 (BCD 0..9), 74161 = MOD-16 (0..15). Đếm khi ENT=ENP=CLR\'=LOAD\'=1. RCO = 1 khi ở trạng thái cực đại (9 hoặc 15) VÀ ENT=1 (ENP không ảnh hưởng RCO!).'
    },
    {
      code: '74162 / 74163',
      family: 'Bộ đếm (Counter)',
      name: '4-Bit Synchronous Up Counter (Sync Clear)',
      pins: 'CLK, ENT, ENP, CLR\', LOAD\', D,C,B,A → QD..QA, RCO',
      active: 'CẢ CLR\' VÀ LOAD\' đều ĐỒNG BỘ (tích cực 0 — chỉ tác dụng tại cạnh lên CLK kế tiếp!)',
      trigger: 'Cạnh lên (PGT)',
      examTip: 'RA THI ĐỀ 2024 (Câu 36–39)! 74162 = MOD-10, 74163 = MOD-16. Vì LOAD\' ĐỒNG BỘ: nếu NAND phát hiện số 12 (1100) để nạp số 3 (0011), bộ đếm GIỮ SỐ 12 trọn 1 chu kỳ rồi xung kế mới về 3 ⇒ đếm TỪ 3 ĐẾN 12 (10 trạng thái), KHÔNG phải 3..11!'
    },
    {
      code: '74190 / 74191',
      family: 'Bộ đếm (Counter)',
      name: '4-Bit Synchronous Up/Down Counter (Async Load)',
      pins: 'CLK, CTEN\', D/U\', LOAD\', D..A → QD..QA, MAX/MIN, RCO\'',
      active: 'LOAD\' = BẤT ĐỒNG BỘ (tích cực 0)! CTEN\'=0 cho phép đếm. D/U\'=0 là ĐẾM LÊN, D/U\'=1 là ĐẾM XUỐNG!',
      trigger: 'Cạnh lên (PGT)',
      examTip: '74190 = MOD-10, 74191 = MOD-16. KHÁC 74163: Vì LOAD\' BẤT ĐỒNG BỘ nên nếu NAND phát hiện 1100 (12) để nạp 0001 (1), trạng thái 12 bị xóa tức thì (glitch) ⇒ chỉ đếm 1..11 (MOD-11)! MAX/MIN=1 khi đếm lên tới max (9/15) hoặc đếm xuống tới 0.'
    },
    {
      code: '74193',
      family: 'Bộ đếm (Counter)',
      name: '4-Bit Synchronous Up/Down Binary Counter (Dual Clock)',
      pins: 'CPU (Count Up CLK), CPD (Count Down CLK), PL\' (Async Load), MR (Async Reset HIGH), CO\', BO\'',
      active: 'MR tích cực CAO bất đồng bộ; PL\' tích cực THẤP bất đồng bộ',
      trigger: 'Cạnh lên (PGT) trên CPU hoặc CPD (chân còn lại giữ mức 1)',
      examTip: 'Dùng trong Lab 5 (thiết kế MOD-100 down counter). Khi đếm xuống qua 0000, ngõ ra Borrow (BO\') xuất xung mức thấp để kích CPD tầng cao.'
    },

    // --- Registers & Bus (Counters/Registers & MSI Slides) ---
    {
      code: '74164',
      family: 'Thanh ghi & Bus',
      name: '8-Bit Serial-In Parallel-Out (SIPO) Shift Register',
      pins: 'Ngõ vào nối tiếp A & B (nối cổng AND nội), CP, MR\' → 8 ngõ ra Q0..Q7',
      active: 'MR\' tích cực MỨC THẤP bất đồng bộ. Dữ liệu vào = A · B',
      trigger: 'PGT chuẩn datasheet (lưu ý slide có ký hiệu đặc biệt, luôn xem kỹ mũi tên/bong bóng trên đề)',
      examTip: 'Mỗi xung clock dịch dữ liệu từ Q0 → Q1 → ... → Q7; cả 8 ngõ ra đều truy xuất song song được.'
    },
    {
      code: '74165',
      family: 'Thanh ghi & Bus',
      name: '8-Bit Parallel-In Serial-Out (PISO) Shift Register',
      pins: 'DS (serial in), P0..P7 (parallel in), SH/LD\', CP, CP INH → chỉ ra Q7 và Q7\'',
      active: 'SH/LD\' = 0: Nạp song song BẤT ĐỒNG BỘ; SH/LD\' = 1: Dịch khi CP (hoặc CP INH) cạnh lên và chân còn lại = 0',
      trigger: 'Cạnh lên (PGT) khi CP INH = 0',
      examTip: 'CỰC HAY HỎI LÝ THUYẾT: Chỉ truy xuất được ngõ ra Q7 và Q7\'! Nạp song song bất đồng bộ bất chấp CP và CP INH.'
    },
    {
      code: '74194',
      family: 'Thanh ghi & Bus',
      name: '4-Bit Bidirectional Universal Shift Register',
      pins: 'S1, S0 (chọn chế độ), SR/SL serial in, P0..P3, CLR\', CLK → Q0..Q3',
      active: 'S1S0: 00=Giữ, 01=Dịch phải, 10=Dịch trái, 11=Nạp song song',
      trigger: 'Cạnh lên (PGT)',
      examTip: 'Thanh ghi dịch đa năng 4-bit (Universal): làm được cả Shift Left, Shift Right, Parallel In, Parallel Out.'
    },
    {
      code: '74173',
      family: 'Thanh ghi & Bus',
      name: '4-Bit Tri-State D Register (74ALS173 / 74HC173)',
      pins: 'D3..D0, IE1\', IE2\', OE1\', OE2\', CP, MR → O3..O0 (3 trạng thái Hi-Z)',
      active: 'MR tích cực CAO bất đồng bộ; IE1\'=IE2\'=0 cho nạp; OE1\'=OE2\'=0 mở bus (ngược lại Hi-Z)',
      trigger: 'Cạnh lên (PGT)',
      examTip: 'Dùng cho Data Bus! Để chuyển [A] → [C]: bật OE_A\'=0 (OE_B\'=OE_C\'=1 để tránh xung đột bus), bật IE_C\'=0 (IE_A\'=IE_B\'=1), rồi cấp 1 cạnh lên CLK.'
    },
    {
      code: '74373 / 74374',
      family: 'Thanh ghi & Bus',
      name: 'Octal (8-Bit) PIPO Tri-State Latch (373) / Flip-Flop (374)',
      pins: '8 ngõ vào D0..D7, 8 ngõ ra 3 trạng thái Q0..Q7, OE\'',
      active: 'OE\' = 1 → ngõ ra Hi-Z; 74373 = 8 D-Latches (level), 74374 = 8 D-FFs (edge)',
      trigger: '74373 kích MỨC (Latch); 74374 kích CẠNH LÊN (Edge-triggered FF)',
      examTip: 'Hay hỏi phân biệt cặp 74373 vs 74374 (Slide 56 Counters & Registers): 373 dùng D-Latch, 374 dùng D-FF kích cạnh, cả hai đều là 8-bit PIPO có ngõ ra Tri-state!'
    }
  ];

  const EXAM_TRAPS = [
    {
      id: 1,
      cat: 'Đề 2024 (Sửa lỗi PDF)',
      title: 'Câu 9 đề 2024: Highlight PDF sai (C → đúng là B)',
      detail: 'Mạch D-FF với D = Y·Q\' + X\'·Q là JK-FF với J=Y, K=X. Với X=01101111, Y=01010101, Z₀=0: từng xung cho Z = 0,1,0,1,0,1,0,1 (B), KHÔNG phải 01101111 (C)!'
    },
    {
      id: 2,
      cat: 'Đề 2024 (Sửa lỗi PDF)',
      title: 'Câu 12 đề 2024: POS của XNOR bị highlight nhầm thành XOR!',
      detail: 'F = A\'B\' + AB = XNOR (bằng 0 tại 01 và 10). Dạng POS chuẩn lấy maxterm tại F=0 ⇒ (A + B\')(A\' + B) (Đáp án B). Đáp án A (A\'+B\')(A+B) là XOR — PDF highlight sai!'
    },
    {
      id: 3,
      cat: 'Đề 2024 (Sửa lỗi PDF)',
      title: 'Câu 14 đề 2024: Cổng nào xuất 1 ở trạng thái Disabled?',
      detail: 'AND bị khóa (E=0) → 0; NOR bị khóa (E=1) → 0; OR bị khóa (E=1) → 1; NAND bị khóa (E=0) → 1! Đáp án đúng là NAND & OR (B), KHÔNG phải NAND & NOR (D như PDF highlight)!'
    },
    {
      id: 4,
      cat: 'Đề 2024 (Sửa lỗi PDF)',
      title: 'Câu 15 đề 2024: Nhìn nhầm cổng NOR 3 ngõ vào thành NAND!',
      detail: 'Cổng có lưng cong là 3-input NOR: (b1 + b2\' + b3)\'. Nó chỉ bằng 1 khi b1b2b3 = 010. Do đó CẢ 110, 011, 101 đều làm NOR=0 ⇒ Y=0 ⇒ Đáp án D (All are correct)!'
    },
    {
      id: 5,
      cat: 'Đề 2024 (Sửa lỗi PDF)',
      title: 'Câu 20 đề 2024: Quên cộng Carry-In Cin = 1!',
      detail: '0001 + 1111 + Cin(1) = 1 + 15 + 1 = 17 = 10001₂ ⇒ Sum = 0001, Cout = 1 (Đáp án B). PDF highlight A (0000, Cout=1) vì quên cộng Cin=1!'
    },
    {
      id: 6,
      cat: 'Đề 2024 (Sửa lỗi PDF)',
      title: 'Câu 22 đề 2024: Công thức trễ Worst-Case của Ripple-Carry Adder!',
      detail: '4 FA với t_carry = 12ns, t_sum = 18ns: Carry truyền qua 3 FA đầu mất 3×12 = 36ns. Sau đó S₃ mất 36+18 = 54ns, còn C₄ mất 36+12 = 48ns ⇒ Worst-case = max(54, 48) = 54 ns (B), KHÔNG phải 4×(12+18)=120ns!'
    },
    {
      id: 7,
      cat: 'Đề 2024 (Sửa lỗi PDF)',
      title: 'Câu 23 đề 2024: Bộ so sánh 5-bit chỉ dùng 1 IC 7485 + 1 cổng XNOR!',
      detail: 'Bảng chân trị 7485: khi I(A=B)=1 thì I(A>B) và I(A<B) là X (don\'t care). Nối I(A>B)=A0, I(A<B)=B0, I(A=B)=A0 XNOR B0 ⇒ Đáp án A (XNOR), KHÔNG phải XOR (B)!'
    },
    {
      id: 8,
      cat: 'Đề 2024 (Sửa lỗi PDF)',
      title: 'Câu 36 đề 2024: 74ALS163 có LOAD\' ĐỒNG BỘ ⇒ đếm 3..12 (không phải 3..11)!',
      detail: 'NAND nối QD, QC kích LOAD\'=0 tại 1100 (12). Vì 74ALS163 nạp đồng bộ nên giữ 12 trọn 1 chu kỳ rồi mới về 3 ⇒ đếm 3..12 (10 trạng thái), khớp chính xác Câu 38 (X=6/10=60%) và Câu 39 (Y=3/10=30%)!'
    },
    {
      id: 9,
      cat: 'Đề 2024 (Sửa lỗi PDF)',
      title: 'Câu 30 đề 2024: Chiều dịch Johnson Counter (Q0 là LSB, FF cuối)',
      detail: 'Q3→Q2→Q1→Q0 và Q0\' hồi tiếp về Q3. Từ 0111: n+1=0011, n+2=0001, n+3=0000 ⇒ None of the above (D)! Dịch ngược sẽ ra bẫy C (1100).'
    },
    {
      id: 10,
      cat: 'Đề 2024 (Sửa lỗi PDF)',
      title: 'Câu 41 đề 2024: Kiểm tra nhanh I0 = 0 của 74151!',
      detail: 'Vì I0 = 0 nên minterm 0 và 1 chắc chắn KHÔNG có trong Z(a,b,c,d). Cả 3 phương án A, B, C đều chứa m(0) hoặc m(1) ⇒ loại ngay, chọn D (None of the above)! Kết quả đúng là ∑m(2,3,5,7,11,13).'
    },
    {
      id: 11,
      cat: 'Final Review 2026',
      title: 'Slide 7 Final Review: Sai trọng số 2 bit cao A4, A3 khi viết minterm!',
      detail: 'A4A3A2A1A0 = 00010 (2), 01011 (11), 10100 (20), 11101 (29) ⇒ F = ∑m(2, 11, 20, 29), KHÔNG phải ∑m(2,3,4,5)!'
    },
    {
      id: 12,
      cat: 'Số học & Tràn',
      title: 'Carry-out (Cout) KHÁC hoàn toàn Signed Overflow (V)!',
      detail: 'Cout = 1 chỉ báo tràn cho số KHÔNG DẤU (unsigned). Với số CÓ DẤU bù 2: V = C_in(MSB) ⊕ C_out(MSB) = x\'y\'z + xyz\' (cộng 2 số dương ra âm, hoặc 2 số âm ra dương). Phép cộng 2 số khác dấu KHÔNG BAO GIỜ tràn!'
    },
    {
      id: 13,
      cat: 'Số học & Tràn',
      title: 'Phạm vi 8-bit bù 2: +128 KHÔNG biểu diễn được!',
      detail: 'n-bit 2\'s complement biểu diễn từ −2^(n−1) đến +(2^(n−1) − 1). Với 8-bit là [−128, +127]. Số 10000000₂ là −128, KHÔNG phải +128!'
    },
    {
      id: 14,
      cat: 'Số học & Tràn',
      title: 'Độ rộng tối thiểu phép nhân 2 số không dấu n-bit = 2n bit',
      detail: 'Hai số 4-bit lớn nhất là 15 × 15 = 225 < 255 = 2⁸ − 1 ⇒ cần tối thiểu 4 + 4 = 8 bit để không bao giờ tràn.'
    },
    {
      id: 15,
      cat: 'Số học & Tràn',
      title: 'Cộng BCD: Cộng thêm 6 (0110) khi tổng > 9 HOẶC có nhớ C = 1!',
      detail: 'Nhiều bạn quên trường hợp tổng 4-bit ra 0000..0101 NHƯNG có carry-out = 1 (ví dụ 9+8 = 17 = 1_0001₂ → phần 4-bit là 1 ≤ 9 nhưng CÓ nhớ 1 nên VẪN PHẢI cộng 0110 → 0111, kết quả 0001 0111_BCD = 17!).'
    },
    {
      id: 16,
      cat: 'Timing & Tần số',
      title: 'Độ trễ 4-bit RCA vs Chu kỳ xung nhịp tối thiểu T_min',
      detail: 't_comb = max((n−1)·t_carry + t_sum, n·t_carry). Khi kẹp giữa 2 thanh ghi: T_min = t_cq + t_comb + t_setup ⇒ f_max = 1 / T_min. Chú ý đổi đơn vị: 1 / (ns) = GHz = 1000 MHz!'
    },
    {
      id: 17,
      cat: 'MSI & Decoder',
      title: 'Bẫy ngõ vào nghịch đảo trên 3-to-8 Decoder (Câu 43–45)',
      detail: 'S2 nối với x\' (không phải x!) khiến mọi minterm bị lật bit MSB (0↔4, 1↔5, 2↔6, 3↔7)! Vì vậy S không còn là Full Adder Sum mà thành XNOR, còn C thành Borrow của Full Subtractor!'
    },
    {
      id: 18,
      cat: 'MSI & Decoder',
      title: 'Bẫy bong bóng đảo ở ngõ ra MUX (Câu 31) & Inverter sau 74LS138',
      detail: 'Luôn soi thật kỹ xem ngõ ra MUX có dấu tròn đảo (bubble) hay không! Ở Câu 31, Y1 = D\' nhưng qua bubble ngõ ra thành F = D.'
    },
    {
      id: 19,
      cat: 'MSI & 7-Segment',
      title: '7447 tích cực mức THẤP (0 = Sáng) vs 7448 tích cực mức CAO (1 = Sáng)',
      detail: '7447 lái Common-Anode: đoạn nào SÁNG thì bit bằng 0! Đừng bao giờ nhầm viết 0110011 (active-high) cho số 4 của 7447!'
    },
    {
      id: 20,
      cat: 'Bộ đếm',
      title: 'Đếm LÊN vs Đếm XUỐNG ở Ripple Counter phụ thuộc cạnh CLK!',
      detail: 'Cạnh xuống (NGT, có bubble): Q→CLK = Đếm LÊN; Q\'→CLK = Đếm XUỐNG. Cạnh lên (PGT, không bubble, như 7474): Q\'→CLK = Đếm LÊN; Q→CLK = Đếm XUỐNG!'
    },
    {
      id: 21,
      cat: 'Bộ đếm',
      title: 'Exact-State Reset (4-bit) vs Minimal-NAND Reset (2-bit) khi bắt đầu ở trạng thái lạ!',
      detail: 'Trong MOD-10: Nếu chỉ dùng NAND(Qd, Qb), trạng thái 1110 bị xóa ngay về 0000. Nếu dùng mạch giải mã đủ 4 bit cho riêng 1010 (Câu 1–3 đề 2024), 1110 KHÔNG bị xóa mà đếm 1110→1111→0000→...!'
    },
    {
      id: 22,
      cat: 'Bộ đếm',
      title: 'Tần số & Duty Cycle của từng chân Q trong bộ đếm MOD < 2^N',
      detail: 'Đừng mặc định Duty Cycle = 50% hay f_Qk = f_CLK / 2^(k+1)! Phải liệt kê hết các trạng thái hợp lệ (0..MOD-1): đếm xem Q_k có mấy chu kỳ lặp trong 1 vòng MOD (⇒ f = f_CLK × số_chu_kỳ / MOD) và bao nhiêu trạng thái Q_k = 1 (⇒ Duty = số_trạng_thái_1 / MOD).'
    },
    {
      id: 23,
      cat: 'Bộ đếm & Glitch',
      title: 'Decoding Glitch trong Ripple Counter xảy ra khi ≥ 2 bit đổi cùng lúc!',
      detail: 'Ví dụ bộ đếm lên 2-bit: chuyển 01 → 10 sẽ lướt qua trạng thái giả 00 (do QA đổi 1→0 trước, QB đổi 0→1 sau). Cổng XNOR (bằng 1 tại 00 và 11) sẽ xuất xung nhiễu 0→1→0!'
    },
    {
      id: 24,
      cat: 'Bộ đếm',
      title: '74ALS160–163: RCO phụ thuộc ENT, KHÔNG phụ thuộc ENP!',
      detail: 'Slide 30 Counters & Registers nhấn mạnh: khi đang ở trạng thái max (1001 hoặc 1111), kéo ENT=0 sẽ kéo RCO=0 ngay lập tức, nhưng kéo ENP=0 chỉ dừng đếm chứ KHÔNG làm RCO tụt xuống 0!'
    },
    {
      id: 25,
      cat: 'Thanh ghi & Johnson',
      title: 'Số FF thừa của Johnson Counter so với Binary Counter cùng MOD',
      detail: 'Cùng MOD-M: Binary cần ⌈log₂(M)⌉ FF; Johnson cần M/2 FF; Ring cần M FF. VD MOD-32: Johnson cần 16 FF, Binary cần 5 FF ⇒ thừa 16 − 5 = 11 FF (Câu 29 đề 2024)!'
    },
    {
      id: 26,
      cat: 'Thanh ghi & Bus',
      title: 'Xung đột Bus (Bus Contention) với 74HC173',
      detail: 'Tại mọi thời điểm, CHỈ TỐI ĐA 1 thanh ghi được mở ngõ ra (OE\'=0); tất cả thanh ghi khác bắt buộc giữ OE\'=1 (Hi-Z) để không chập mạch bus.'
    }
  ];

  const FORMULAS = [
    {
      group: '1. Hệ đếm, Số có dấu & BCD',
      items: [
        { k: 'Phạm vi n-bit Unsigned', v: '0  →  2ⁿ − 1' },
        { k: 'Phạm vi n-bit Signed (2\'s comp)', v: '−2ⁿ⁻¹  →  +(2ⁿ⁻¹ − 1)   (VD: 8-bit: −128..+127; 4-bit: −8..+7)' },
        { k: 'Giá trị số bù 2', v: 'x = −bₙ₋₁·2ⁿ⁻¹ + bₙ₋₂·2ⁿ⁻² + ... + b₀·2⁰' },
        { k: 'Mở rộng dấu (Sign Extension)', v: 'Nhân bản bit dấu (MSB) sang trái (0011 → 00000011; 1011 → 11111011)' },
        { k: 'Cờ tràn có dấu (Overflow)', v: 'V = C_in(MSB) ⊕ C_out(MSB) = x\'·y\'·z + x·y·z\'' },
        { k: 'Phép trừ bù 2', v: 'A − B = A + B\' + 1   (đảo từng bit B rồi đặt C₀ = 1)' },
        { k: 'Hiệu chỉnh BCD', v: 'Cộng 0110 (+6) cho mỗi chữ số nếu tổng > 9 HOẶC có Carry-out = 1' },
        { k: 'Độ rộng tích 2 số n-bit unsigned', v: 'Tối thiểu 2n bit (VD: 4-bit × 4-bit → 8-bit)' }
      ]
    },
    {
      group: '2. Đại số Boolean, Cổng Logic & Timing',
      items: [
        { k: 'Định lý DeMorgan', v: '(A·B)\' = A\' + B\'   |   (A + B)\' = A\' · B\'' },
        { k: 'XOR & XNOR (SOP / POS)', v: 'A⊕B = A\'B+AB\' = (A+B)(A\'+B\')  |  (A⊕B)\' = A\'B\'+AB = (A\'+B)(A+B\')' },
        { k: 'Ngõ ra khi Disabled (Khóa)', v: 'AND→0, NOR→0  |  OR→1, NAND→1' },
        { k: 'Full Adder', v: 'S = A ⊕ B ⊕ C_in   |   C_out = AB + C_in(A ⊕ B) = AB + AC_in + BC_in' },
        { k: 'Trễ Worst-Case n-bit RCA', v: 't_comb = max( (n−1)·t_carry + t_sum ,  n·t_carry )' },
        { k: 'Tần số cực đại mạch có Reg', v: 'T_min = t_cq + t_comb + t_setup   ⇒   f_max = 1 / T_min' }
      ]
    },
    {
      group: '3. Bảng kích thích Flip-Flop (Excitation Table)',
      items: [
        { k: 'Q → Q⁺ = 0 → 0', v: 'SR: S=0, R=X  |  JK: J=0, K=X  |  D: D=0  |  T: T=0' },
        { k: 'Q → Q⁺ = 0 → 1', v: 'SR: S=1, R=0  |  JK: J=1, K=X  |  D: D=1  |  T: T=1' },
        { k: 'Q → Q⁺ = 1 → 0', v: 'SR: S=0, R=1  |  JK: J=X, K=1  |  D: D=0  |  T: T=1' },
        { k: 'Q → Q⁺ = 1 → 1', v: 'SR: S=X, R=0  |  JK: J=X, K=0  |  D: D=1  |  T: T=0' },
        { k: 'Phương trình đặc trưng', v: 'JK: Q⁺ = JQ\' + K\'Q  |  D: Q⁺ = D  |  T: Q⁺ = T ⊕ Q  |  SR: Q⁺ = S + R\'Q' },
        { k: 'Tạo D-FF từ SR / JK', v: 'Nối cổng NOT: S=D, R=D\' hoặc J=D, K=D\'' }
      ]
    },
    {
      group: '4. Bộ đếm (Counters) & Thanh ghi dịch',
      items: [
        { k: 'Tần số ngõ ra FF cuối', v: 'f_out = f_CLK / MOD   ⇒   MOD = f_CLK / f_out' },
        { k: 'Tần số cực đại Ripple Counter', v: 'T_CLK ≥ N · t_pd   ⇒   f_max = 1 / (N · t_pd)' },
        { k: 'Độ trễ Sync Counter', v: 't_total = t_pd(FF) + t_pd(1 cổng AND) — không phụ thuộc số tầng N!' },
        { k: 'Duty Cycle của Q_k', v: 'Duty(Q_k) = (Số trạng thái Q_k = 1 trong 1 chu kỳ) / MOD × 100%' },
        { k: 'Số FF cho MOD-M', v: 'Binary: ⌈log₂(M)⌉  |  Johnson: M / 2  |  Ring: M' },
        { k: 'Ghép 2-to-4 Decoder → 4-to-16', v: 'Cần 1 + 4 = 5 decoder (tổng quát: (2ⁿ/4) + ... = 5)' }
      ]
    },
    {
      group: '5. Bảng 7-Segment IC 7447 (Active-LOW: a\'b\'c\'d\'e\'f\'g\', 0 = SÁNG)',
      items: [
        { k: '0  |  1  |  2', v: '0: 0000001   |   1: 1001111   |   2: 0010010' },
        { k: '3  |  4  |  5', v: '3: 0000110   |   4: 1001100   |   5: 0100100' },
        { k: '6  |  7  |  8  |  9', v: '6: 0100000 (hoặc 1100000) | 7: 0001111 | 8: 0000000 | 9: 0000100 (hoặc 0001100)' }
      ]
    }
  ];

  global.DS_GUIDE = {
    ics: IC_DIRECTORY,
    traps: EXAM_TRAPS,
    formulas: FORMULAS
  };
})(window);
