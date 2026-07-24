export type QuizQuestion = {
  id: string;
  unit: string;
  number: number;
  question: string;
  answer?: string[];
  bullets?: boolean;
  image?: string;
  imageAlt?: string;
  symbols?: Array<{ label: string; image: string }>;
};

export const questions: QuizQuestion[] = [
  {
    id: "u1-1",
    unit: "單元 1",
    number: 1,
    question: "請指出第四類氣體裝置工程類別的定義。",
    answer: [
      "住宅式氣體用具裝置到鄰近已有的氣體供應點，並將住宅式氣體用具投入運作及予以維修。",
    ],
  },
  {
    id: "u1-2",
    unit: "單元 1",
    number: 2,
    question: "請指出第四類氣體裝置技工須具備的資歷。",
    answer: [
      "職業訓練局氣體應用單元課程四及二十四個月有關的實際工作經驗。",
    ],
  },
  {
    id: "u2-1",
    unit: "單元 2",
    number: 1,
    question: "氣體燃料有哪 4 種？",
    answer: ["煤氣、石油氣、天然氣、代天然氣"],
  },
  {
    id: "u2-2",
    unit: "單元 2",
    number: 2,
    question: "現時香港煤氣是以甚麼作為原材料呢？",
    answer: ["天然氣、石腦油、堆填區沼氣"],
  },
  {
    id: "u2-3",
    unit: "單元 2",
    number: 3,
    question: "現時香港石油氣的主要成份是甚麼？其比例是多少呢？",
    answer: ["丙烷、丁烷（30% + 70%）"],
  },
  {
    id: "u2-4",
    unit: "單元 2",
    number: 4,
    question: "請分別指出煤氣和石油氣的特性各 5 個。",
    answer: ["比重、燃燒理論空氣量、熱值、華白指數、燃燒界限"],
  },
  {
    id: "u3-1",
    unit: "單元 3",
    number: 1,
    question: "請指出燃燒的 3 個元素。",
    answer: ["燃料、氧氣、溫度"],
  },
  {
    id: "u3-2",
    unit: "單元 3",
    number: 2,
    question: "請指出常見的 4 種燃燒方法及其一次、二次空氣量。",
    answer: [
      "本生式：40–70 / 60–30",
      "半本生式：30–40 / 70–60",
      "紅火式：0 / 100",
      "全一次空氣式：100 / 0",
    ],
    bullets: true,
  },
  {
    id: "u3-3",
    unit: "單元 3",
    number: 3,
    question: "請指出不完全燃燒的定義。",
    answer: [
      "燃燒過程中，無法完全燃燒，令一氧化碳產生就稱為「不完全燃燒」。",
    ],
  },
  {
    id: "u3-4",
    unit: "單元 3",
    number: 4,
    question: "請指出 4 個不完全燃燒之原因。",
    answer: [
      "燃氣與空氣混合不充分",
      "燃氣量過多或空氣量不足",
      "廢氣排出不良",
      "火焰溫度降低",
    ],
    bullets: true,
  },
  {
    id: "u3-5",
    unit: "單元 3",
    number: 5,
    question:
      "在測定爐具是否正常，一般以檢定廢氣中的甚麼比率呢？其公式和標準是甚麼呢？",
    answer: [
      "廢氣中一氧化碳及二氧化碳量比率",
      "英國標準 5258：CO / CO₂ ≤ 0.02",
    ],
  },
  {
    id: "u3-6",
    unit: "單元 3",
    number: 6,
    question: "請指出形成回火的其中 2 個原因。",
    answer: [
      "燃氣壓力過低",
      "一次空氣調校過大",
      "燃燒器受到高溫",
      "燃燒器焰孔增大",
    ],
    bullets: true,
  },
  {
    id: "u3-7",
    unit: "單元 3",
    number: 7,
    question: "請指出形成浮火的其中 2 個原因。",
    answer: [
      "燃氣壓力過高",
      "一次空氣調校過大",
      "燃燒室內排廢氣不良",
      "燃燒器焰孔堵塞",
    ],
    bullets: true,
  },
  {
    id: "u3-8",
    unit: "單元 3",
    number: 8,
    question: "請指出形成黃火的原因。",
    answer: ["第一次空氣不足"],
  },
  {
    id: "u4-1",
    unit: "單元 4",
    number: 1,
    question: "請解釋慢燃點氣閥的操作原理。",
    answer: ["參考原圖："],
    image: "/diagrams/slow-ignition-valve.jpg",
    imageAlt: "慢燃點氣閥操作原理圖",
  },
  {
    id: "u4-2",
    unit: "單元 4",
    number: 2,
    question: "請解釋液體膨脹恆溫器的操作原理。",
    answer: ["參考原圖："],
    image: "/diagrams/liquid-expansion-thermostat.jpg",
    imageAlt: "液體膨脹恆溫器操作原理圖",
  },
  {
    id: "u4-3",
    unit: "單元 4",
    number: 3,
    question: "請解釋熱電式熄火安全掣的操作原理。",
    answer: [
      "當熱電偶受熱時產生電壓差，通過線圈產生磁力，令氣閥吸住；當失去熱力時，氣閥便會因彈簧的作用力所關閉，停止供氣。",
    ],
    image: "/diagrams/thermoelectric-flame-failure.jpg",
    imageAlt: "熱電式熄火安全掣操作原理圖",
  },
  {
    id: "u5-1",
    unit: "單元 5",
    number: 1,
    question: "請指出造成喉管壓力損耗的其中 3 個原因。",
    answer: ["流速", "喉管長度", "喉管內徑", "喉管內壁"],
    bullets: true,
  },
  {
    id: "u5-2",
    unit: "單元 5",
    number: 2,
    question: "已知 1 米相當於 3.28 尺，那麼 4 立方米相當於多少立方尺呢？",
    answer: [
      "1 米 = 3.28 尺",
      "1 立方米 = 3.28 × 3.28 × 3.28 = 35.29 立方尺",
      "4 立方米 = 35.29 × 4 = 141.16 立方尺",
    ],
  },
  {
    id: "u5-3",
    unit: "單元 5",
    number: 3,
    question:
      "已知 1 米相當於 3.28 尺，那麼 2.8 平方米相當於多少平方尺呢？",
    answer: [
      "1 米 = 3.28 尺",
      "1 平方米 = 3.28 × 3.28 = 10.76 平方尺",
      "2.8 平方米 = 10.76 × 2.8 = 30.128 平方尺",
    ],
  },
  {
    id: "u5-4",
    unit: "單元 5",
    number: 4,
    question:
      "已知 1 kPa = 4 英吋水柱 = 100 毫米水柱 = 0.145 PSI，那麼正常石油氣的供氣壓力 300 毫米水柱相當於多少 kPa、英吋水柱及 PSI？",
    answer: [
      "全部 × 3 倍",
      "3 kPa = 12 英吋水柱 = 300 毫米水柱 = 0.435 PSI",
    ],
  },
  {
    id: "u5-5",
    unit: "單元 5",
    number: 5,
    question:
      "已知 1 kPa = 4 英吋水柱 = 100 毫米水柱 = 0.145 PSI，那麼 1 PSI 相當於多少 kPa、毫米水柱及英吋水柱？",
    answer: [
      "1 ÷ 0.145 = 6.89，全部 × 6.89 倍",
      "6.89 kPa = 27.56 英吋水柱 = 689 毫米水柱 = 1 PSI",
    ],
  },
  {
    id: "u5-6",
    unit: "單元 5",
    number: 6,
    question:
      "已知 1 kW = 3.6 MJ/h = 860 kcal/h = 3412 BTU/h，如果熱水爐的耗氣量是 79 MJ/h，即相當於多少 kW、kcal/h 及 BTU/h？",
    answer: [
      "79 ÷ 3.6 = 21.94，全部 × 21.94 倍",
      "21.94 kW = 79 MJ/h = 18,868 kcal/h = 74,859.28 BTU/h",
    ],
  },
  {
    id: "u5-7",
    unit: "單元 5",
    number: 7,
    question:
      "已知 1 kW = 3.6 MJ/h = 860 kcal/h = 3412 BTU/h，如果平頭爐的耗氣量是 4100 kcal/h，相當於多少 kW、MJ/h 及 BTU/h？",
    answer: [
      "4100 ÷ 860 = 4.77，全部 × 4.77 倍",
      "4.77 kW = 17.172 MJ/h = 4100 kcal/h = 16,275.24 BTU/h",
    ],
  },
  {
    id: "u5-8",
    unit: "單元 5",
    number: 8,
    question: "請指出其中 2 個壓力單位。",
    answer: ["PSI、Pa、bar、mm W.C."],
  },
  {
    id: "u5-9",
    unit: "單元 5",
    number: 9,
    question: "請指出其中 2 個熱值單位。",
    answer: ["BTU、兆焦耳／立方米、千卡路里／立方米"],
  },
  {
    id: "u5-10",
    unit: "單元 5",
    number: 10,
    question: "請指出其中 2 個功率單位。",
    answer: ["hp、watt、BTU/h"],
  },
  {
    id: "u7-1",
    unit: "單元 7",
    number: 1,
    question:
      "根據 GU03，在浴室或淋浴室內裝置機動排煙式氣體熱水爐，應符合甚麼規例和工作守則的規定呢？",
    answer: [
      "《氣體安全（氣體供應）規例》（第 51 章）",
      "《氣體安全（裝置及使用）規例》（第 51 章）",
      "《氣體安全（雜項）規例》（第 51 章）",
      "《氣體安全（氣體裝置技工及氣體工程承辦商註冊）規例》（第 51 章）",
      "《氣體安全（氣體供應公司註冊）規例》（第 51 章）",
      "《建築物（設計）規例》（第 123F 章）第 35A 條",
      "《水務設施規例》（第 102 章）",
      "《電力（線路）規例》（第 406 章）",
    ],
    bullets: true,
  },
  {
    id: "u7-2",
    unit: "單元 7",
    number: 2,
    question:
      "根據 GU03，在浴室或淋浴室內裝置機動排煙式氣體熱水爐，同時亦需安裝甚麼安全器件呢？",
    answer: ["電流式漏電斷路器"],
  },
  {
    id: "u7-3",
    unit: "單元 7",
    number: 3,
    question:
      "根據 GU05，在取得氣體安全監督的批准後，煮食爐具的功能備用零件最低供應年期是多少年？",
    answer: ["煮食爐具 10 年；熱水爐 15 年（由批准日起計）"],
  },
  {
    id: "u7-4",
    unit: "單元 7",
    number: 4,
    question:
      "根據法例第 123 章《建築物（規劃）規例》第 35 條，在何年何日起建築物內須就裝置密封式氣體熱水爐提供適當孔口？",
    answer: ["1983 年 5 月 20 日"],
  },
  {
    id: "u7-5",
    unit: "單元 7",
    number: 5,
    question:
      "根據《工作守則：氣體應用指南之一》，氣體接駁軟喉的核准標記或標籤包括些甚麼資料？",
    answer: [
      "製造商、進口商、型號、註冊商標",
      "批次資料：批號、EXPIRY 期限（MM/YYYY）",
      "提示字句：「勿超逾 2 米」",
    ],
    bullets: true,
  },
  {
    id: "u7-6",
    unit: "單元 7",
    number: 6,
    question:
      "根據《工作守則：氣體應用指南之四》，溢流控制閥的安裝只適用於甚麼範圍呢？",
    answer: [
      "用於新安裝、重新安裝或改裝，經截止閥及橡膠製氣體接駁軟喉後，連接管道式氣體供應住宅式氣體煮食爐。",
    ],
  },
  {
    id: "u7-7",
    unit: "單元 7",
    number: 7,
    question: "根據 GU04，溢流控制閥可以用哪 2 種方式安裝呢？",
    answer: [
      "於截止閥出口與氣體接駁軟喉入口之間安裝溢流控制閥",
      "把溢流控制閥和截止閥合而為一，並與氣體接駁軟喉的入口接駁",
    ],
    bullets: true,
  },
  {
    id: "u7-8",
    unit: "單元 7",
    number: 8,
    question:
      "根據 GU04，溢流控制閥表面須刻上或永久註明甚麼標記或標籤呢？",
    answer: [
      "製造商的名稱或商標",
      "型號或類別編號",
      "認可核證機構的名稱或標誌",
      "顯示批號或製造日期的編號",
      "流向",
      "氣體類別",
      "在標稱入口壓力下的切斷流量（因應氣體類別而定）",
    ],
    bullets: true,
  },
  {
    id: "u10-1",
    unit: "單元 10",
    number: 1,
    question: "根據 OP1，請指出處理緊急事故時的先後次序。",
    answer: ["生命、財產、煤氣洩漏、最後調查事故起因"],
  },
  {
    id: "u10-2",
    unit: "單元 10",
    number: 2,
    question: "根據 OP1，請指出客戶服務人員在現場修復之一般注意要點。",
    answer: ["應採取必要步驟保障人命及財產安全，及配合警方／消防等其他部門。"],
  },
  {
    id: "u10-3",
    unit: "單元 10",
    number: 3,
    question:
      "根據 OP1，請指出客戶服務人員處理已受控制之煤氣洩漏、不安全之爐具及煤氣裝置程序。",
    answer: [
      "試漏、檢查爐具及裝置完整；如無法維修，應加上「危險氣體裝置通告」，關及鎖上控制閥。",
    ],
  },
  {
    id: "u10-4",
    unit: "單元 10",
    number: 4,
    question: "請指出石油氣安全檢查的程序。",
    answer: [
      "關閉調壓器",
      "放清喉底氣",
      "記錄種類",
      "記錄位置",
      "檢查及測試爐具",
    ],
    bullets: true,
  },
  {
    id: "u11-1",
    unit: "單元 11",
    number: 1,
    question: "直流電和交流電的英文簡寫是甚麼？",
    answer: ["直流電：DC；交流電：AC"],
  },
  {
    id: "u11-2",
    unit: "單元 11",
    number: 2,
    question: "直流電和交流電的電流方向有甚麼分別呢？",
    answer: ["直流電的流動方向固定；交流電的流動方向具有週期性的變化。"],
  },
  {
    id: "u11-3",
    unit: "單元 11",
    number: 3,
    question: "電流的單位是甚麼？",
    answer: ["安培"],
  },
  {
    id: "u11-4",
    unit: "單元 11",
    number: 4,
    question: "電路由哪 3 部份組成？",
    answer: ["電源、負載、導體"],
  },
  {
    id: "u11-5",
    unit: "單元 11",
    number: 5,
    question: "觸電的嚴重程度依甚麼因素而定呢？",
    answer: ["因應電流大小而定"],
  },
  {
    id: "u11-6",
    unit: "單元 11",
    number: 6,
    question: "電壓的單位是甚麼？",
    answer: ["伏特"],
  },
  {
    id: "u11-7",
    unit: "單元 11",
    number: 7,
    question: "電力供應系統可分為哪 3 個階段呢？",
    answer: ["發電、輸電、配電"],
  },
  {
    id: "u11-9",
    unit: "單元 11",
    number: 9,
    question: "請指出 3 個電路上的危險性。",
    answer: ["短路、極性、漏電"],
  },
  {
    id: "u12-1",
    unit: "單元 12",
    number: 1,
    question: "請指出歐姆定律的公式。",
    answer: ["V = I × R"],
  },
  {
    id: "u12-2",
    unit: "單元 12",
    number: 2,
    question: "請解釋何謂串聯電路。",
    answer: ["串聯是指在電路裡把負載一個接一個順序地連接起來。"],
  },
  {
    id: "u12-3",
    unit: "單元 12",
    number: 3,
    question: "請解釋何謂並聯電路。",
    answer: ["把各負載的一端連接在一起，而另一端亦同樣地連接在一起。"],
  },
  {
    id: "u12-4",
    unit: "單元 12",
    number: 4,
    question:
      "請劃出交流電源、接地、電阻器、按關按鈕、按開按鈕及電池組的電路符號。",
    symbols: [
      { label: "交流電源", image: "/diagrams/ac-power.jpg" },
      { label: "接地", image: "/diagrams/earth.jpg" },
      { label: "電阻器", image: "/diagrams/resistor.jpg" },
      { label: "按關按鈕", image: "/diagrams/normally-closed-button.jpg" },
      { label: "按開按鈕", image: "/diagrams/normally-open-button.jpg" },
      { label: "電池組", image: "/diagrams/battery.jpg" },
    ],
  },
  {
    id: "u12-5",
    unit: "單元 12",
    number: 5,
    question: "請解釋溫度感應器的原理。",
    answer: ["因應環境的溫度而改變預設的電阻值。"],
  },
  {
    id: "u12-6",
    unit: "單元 12",
    number: 6,
    question: "請解釋發光二極管的原理。",
    answer: ["當電流通過它時會發光。"],
  },
  {
    id: "u12-7",
    unit: "單元 12",
    number: 7,
    question: "請指出電阻器的功能。",
    answer: ["控制電路中的電流量"],
  },
  {
    id: "u12-8",
    unit: "單元 12",
    number: 8,
    question: "請指出電容器的功能。",
    answer: ["儲存電荷"],
  },
  {
    id: "u12-9",
    unit: "單元 12",
    number: 9,
    question: "請指出電磁繼電器的原理。",
    answer: [
      "電流流入電磁鐵線圈時，產生磁場吸引開關觸點，從而接通／切斷電路。",
    ],
  },
  {
    id: "u15-1",
    unit: "單元 15",
    number: 1,
    question: "請指出水氣連動裝置的功能。",
    answer: [
      "為了防止停止出熱水時主燃燒器繼續燃燒，使水管內的水過熱，令水管或熱交換器爆裂。",
    ],
  },
  {
    id: "u15-2",
    unit: "單元 15",
    number: 2,
    question: "請指出熱交換器的功能。",
    answer: ["是將燃燒時所產生的熱量傳給水的部件。"],
  },
  {
    id: "u15-3",
    unit: "單元 15",
    number: 3,
    question: "請指出過熱保護裝置的功能。",
    answer: [
      "當熱水爐爐體溫度過高，爐內背部之過熱保護裝置便會斷路，中斷熱電偶電流，使磁吸掣關閉，停止供氣。",
    ],
  },
  {
    id: "u15-4",
    unit: "單元 15",
    number: 4,
    question: "請指出壓力過高放洩閥的功能。",
    answer: [
      "水管內的水過熱氣化使水壓升高，這時壓力過高放洩閥便開啟，讓過高的壓力及水蒸氣排出。",
    ],
  },
];
