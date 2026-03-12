let currentQuestion = 0;
let answers = [];

const questions = [
    { 
        question: "忙碌数日后迎来假期，你更想做的是？",
        dimension: "self",
        options: [
            { text: "A. 彻底独处，窝在安静角落看书/思考/发呆，拒绝所有社交", score: 1 },
            { text: "B. 只见1位灵魂挚友，浅聊心事，不参与多人聚会", score: 0 },
            { text: "C. 强迫自己出门社交，怕被说孤僻，硬撑着融入", score: -1 }
        ]
    },
    { 
        question: "深夜陷入自我怀疑时，你会？",
        dimension: "self",
        options: [
            { text: "A. 梳理心绪，接纳自己的敏感与不完美，和自己和解", score: 1 },
            { text: "B. 听治愈的内容，慢慢平复，不钻牛角尖", score: 0 },
            { text: "C. 深陷情绪无法自拔，反复纠结，越想越压抑", score: -1 }
        ]
    },
    { 
        question: "当外界评价和自我认知相悖时，你会？",
        dimension: "self",
        options: [
            { text: "A. 坚守自我本心，不在意世俗的刻板评判", score: 1 },
            { text: "B. 理性看待，不被影响，也不刻意反驳", score: 0 },
            { text: "C. 动摇自我，怀疑自己是不是真的\"格格不入\"", score: -1 }
        ]
    },
    { 
        question: "你对自己的精神世界，态度是？",
        dimension: "self",
        options: [
            { text: "A. 视若珍宝，这是自己最珍贵的避风港", score: 1 },
            { text: "B. 偶尔沉浸，是放松自己的方式", score: 0 },
            { text: "C. 觉得无用，想抛弃却又控制不住胡思乱想", score: -1 }
        ]
    },
    { 
        question: "面对无意义的内耗，你能做到？",
        dimension: "self",
        options: [
            { text: "A. 及时止损，快速跳出情绪怪圈", score: 1 },
            { text: "B. 慢慢调整，花费些时间走出来", score: 0 },
            { text: "C. 被内耗牵着走，长时间无法释怀", score: -1 }
        ]
    },
    { 
        question: "你是否会刻意伪装自己，迎合他人？",
        dimension: "self",
        options: [
            { text: "A. 绝不，宁愿独处也不戴面具生活", score: 1 },
            { text: "B. 偶尔应付场面，不会长久伪装", score: 0 },
            { text: "C. 经常伪装，怕被孤立，活成别人喜欢的样子", score: -1 }
        ]
    },
    { 
        question: "与周围人格格不入时，你会？",
        dimension: "self",
        options: [
            { text: "A. 坦然接纳差异，享受独属于自己的精神天地", score: 1 },
            { text: "B. 保持礼貌距离，不深交也不得罪", score: 0 },
            { text: "C. 强行迎合，逼自己变得和他人一样", score: -1 }
        ]
    },
    { 
        question: "陌生人/普通朋友疯狂倾诉负面情绪，你会？",
        dimension: "boundary",
        options: [
            { text: "A. 明确划清边界，委婉拒绝，不消耗自己", score: 1 },
            { text: "B. 耐心听几句，找借口离开，不委屈自己", score: 0 },
            { text: "C. 硬着头皮听完，内心疲惫也怕对方难过", score: -1 }
        ]
    },
    { 
        question: "面对大型陌生聚会，你的第一反应是？",
        dimension: "boundary",
        options: [
            { text: "A. 直接拒绝，不想陷入虚浮社交内耗", score: 1 },
            { text: "B. 勉强答应，提前想好离场借口，浅待片刻", score: 0 },
            { text: "C. 强迫自己参与，强装开朗，结束后身心俱疲", score: -1 }
        ]
    },
    { 
        question: "身边人虚伪逢迎，你会？",
        dimension: "boundary",
        options: [
            { text: "A. 果断远离，绝不与这类人深交", score: 1 },
            { text: "B. 表面应付，心里默默疏远", score: 0 },
            { text: "C. 为融入圈子，学着变得虚伪", score: -1 }
        ]
    },
    { 
        question: "遭遇他人道德绑架，要求无条件付出，你会？",
        dimension: "boundary",
        options: [
            { text: "A. 果断拒绝，牢牢守护自身底线", score: 1 },
            { text: "B. 委婉避开，不与其争辩", score: 0 },
            { text: "C. 默默承受，觉得拒绝就是自私", score: -1 }
        ]
    },
    { 
        question: "你更偏爱结交的朋友是？",
        dimension: "boundary",
        options: [
            { text: "A. 懂自己沉默、尊重边界、灵魂同频的知己", score: 1 },
            { text: "B. 相处舒服、没有心机的普通朋友", score: 0 },
            { text: "C. 人脉广、能带来好处的人，哪怕三观不合", score: -1 }
        ]
    },
    { 
        question: "被朋友误解时，你会？",
        dimension: "boundary",
        options: [
            { text: "A. 懂我的人自然懂，不刻意解释", score: 1 },
            { text: "B. 简单解释几句，信不信由对方", score: 0 },
            { text: "C. 拼命解释，生怕失去这段友情", score: -1 }
        ]
    },
    { 
        question: "社交过后，你的感受是？",
        dimension: "boundary",
        options: [
            { text: "A. 身心俱疲，需要长时间独处回血", score: 1 },
            { text: "B. 略有疲惫，休息片刻即可恢复", score: 0 },
            { text: "C. 毫无疲惫感，甚至享受热闹氛围", score: -1 }
        ]
    },
    { 
        question: "选择工作时，你最看重的是？",
        dimension: "ideal",
        options: [
            { text: "A. 工作有意义、自由度高，契合精神追求", score: 1 },
            { text: "B. 工作氛围舒服，无内卷内耗，薪资稳定", score: 0 },
            { text: "C. 薪资高、有社会地位，哪怕工作毫无意义", score: -1 }
        ]
    },
    { 
        question: "工作中遭遇不公对待，你会？",
        dimension: "ideal",
        options: [
            { text: "A. 果断抽身，寻找适配自己的新环境", score: 1 },
            { text: "B. 隐忍蓄力，提升自己等待合适时机", score: 0 },
            { text: "C. 默默忍受，不敢反抗，怕丢失工作", score: -1 }
        ]
    },
    { 
        question: "你对事业的核心追求是？",
        dimension: "ideal",
        options: [
            { text: "A. 深耕热爱领域，用能力温暖、影响他人", score: 1 },
            { text: "B. 做好本职工作，安稳度日，不追名逐利", score: 0 },
            { text: "C. 拼命内卷，追求名利巅峰，忽略内心感受", score: -1 }
        ]
    },
    { 
        question: "当事业与内心理想相悖，你会？",
        dimension: "ideal",
        options: [
            { text: "A. 坚守理想，放弃违背本心的工作", score: 1 },
            { text: "B. 兼顾两者，业余时间追逐理想", score: 0 },
            { text: "C. 抛弃理想，向现实妥协，变得麻木", score: -1 }
        ]
    },
    { 
        question: "职场中，你对待职场社交的态度是？",
        dimension: "ideal",
        options: [
            { text: "A. 极简社交，专注工作，远离勾心斗角", score: 1 },
            { text: "B. 维持表面和气，不站队、不深交", score: 0 },
            { text: "C. 主动迎合同事领导，苦心经营人脉", score: -1 }
        ]
    },
    { 
        question: "个人创意被领导无故否定，你会？",
        dimension: "ideal",
        options: [
            { text: "A. 坚持自我，用行动证明想法的可行性", score: 1 },
            { text: "B. 适度调整，兼顾领导意见与自身思路", score: 0 },
            { text: "C. 彻底放弃，完全听从安排，失去工作热情", score: -1 }
        ]
    },
    { 
        question: "你愿意为事业，牺牲自己的独处时光吗？",
        dimension: "ideal",
        options: [
            { text: "A. 绝对不愿意，独处是自身底线", score: 1 },
            { text: "B. 偶尔牺牲，适度平衡工作与生活", score: 0 },
            { text: "C. 愿意，只要能升职加薪，牺牲一切都值得", score: -1 }
        ]
    },
    { 
        question: "面对爱情，你的核心态度是？",
        dimension: "emotion",
        options: [
            { text: "A. 宁缺毋滥，只等精神同频的灵魂伴侣", score: 1 },
            { text: "B. 遇到合适的人，再慢慢相处磨合", score: 0 },
            { text: "C. 为了脱单，随便接受一段感情", score: -1 }
        ]
    },
    { 
        question: "恋人不理解你的独处需求，抱怨你冷漠，你会？",
        dimension: "emotion",
        options: [
            { text: "A. 坦诚沟通，坚守自身边界，绝不妥协", score: 1 },
            { text: "B. 适度陪伴，保留独处空间，找到相处平衡", score: 0 },
            { text: "C. 放弃独处，全程陪伴，彻底失去自我", score: -1 }
        ]
    },
    { 
        question: "感情中遭遇伤害与背叛，你会？",
        dimension: "emotion",
        options: [
            { text: "A. 果断放手，及时止损，绝不回头", score: 1 },
            { text: "B. 冷静考量，无可挽回便彻底离开", score: 0 },
            { text: "C. 苦苦挽留，自我欺骗，陷入痛苦泥潭", score: -1 }
        ]
    },
    { 
        question: "你理想的爱情状态是？",
        dimension: "emotion",
        options: [
            { text: "A. 双向治愈、互不束缚，精神高度契合", score: 1 },
            { text: "B. 平淡安稳、互相陪伴，无需轰轰烈烈", score: 0 },
            { text: "C. 依附对方，把爱情当成人生的全部", score: -1 }
        ]
    },
    { 
        question: "家人催婚，逼你接受不喜欢的人，你会？",
        dimension: "emotion",
        options: [
            { text: "A. 坚守本心，拒绝妥协，绝不将就", score: 1 },
            { text: "B. 耐心沟通，争取家人的理解与支持", score: 0 },
            { text: "C. 顺从家人安排，牺牲自己的人生幸福", score: -1 }
        ]
    },
    { 
        question: "遇到心动的人，你会？",
        dimension: "emotion",
        options: [
            { text: "A. 慢慢靠近，确认同频后再真心交心", score: 1 },
            { text: "B. 保持观望，等待对方主动迈出一步", score: 0 },
            { text: "C. 胆怯退缩，不敢表达，独自遗憾错过", score: -1 }
        ]
    },
    { 
        question: "感情让你过度内耗、失去自我，你会？",
        dimension: "emotion",
        options: [
            { text: "A. 立刻抽身，先爱自己再爱别人", score: 1 },
            { text: "B. 尝试修复，依旧内耗就果断放手", score: 0 },
            { text: "C. 继续沉沦，自我感动式付出不肯抽身", score: -1 }
        ]
    }
];

const goodEndings = [
    { 
        id: 'hermit', 
        title: '精神归处·隐世雅士', 
        story: '你彻底守住INFJ本心，远离世俗喧嚣与虚浮社交，寻得专属静谧天地。无需迎合他人、勉强自己，在独处中深耕热爱，在精神世界里觅得安宁。事业上深耕有意义、不内耗的领域，爱情里遇见懂你沉默、守你边界的灵魂伴侣，日子平淡却丰盈，活成INFJ最向往的理想模样。', 
        svg: `<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#8bc34a;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#558b2f;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="hairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#689f38;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#33691e;stop-opacity:1" />
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <circle cx="200" cy="160" r="70" fill="url(#skinGrad)"/>
  <ellipse cx="200" cy="100" rx="55" ry="45" fill="url(#hairGrad)"/>
  <circle cx="170" cy="155" r="12" fill="#fff"/>
  <circle cx="230" cy="155" r="12" fill="#fff"/>
  <circle cx="172" cy="157" r="7" fill="#2e7d32"/>
  <circle cx="228" cy="157" r="7" fill="#2e7d32"/>
  <circle cx="173" cy="156" r="3" fill="#fff"/>
  <circle cx="227" cy="156" r="3" fill="#fff"/>
  <ellipse cx="155" cy="175" rx="10" ry="6" fill="#81c784" opacity="0.5"/>
  <ellipse cx="245" cy="175" rx="10" ry="6" fill="#81c784" opacity="0.5"/>
  <path d="M 180 185 Q 200 200 220 185" stroke="#1b5e20" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M 150 220 Q 130 260 140 320 L 260 320 Q 270 260 250 220" fill="#3e2723"/>
  <circle cx="130" cy="120" r="25" fill="#c8e6c9" opacity="0.6" filter="url(#glow)"/>
  <circle cx="270" cy="130" r="20" fill="#c8e6c9" opacity="0.5" filter="url(#glow)"/>
  <path d="M 80 200 Q 60 220 70 240 Q 80 250 90 240" stroke="#81c784" stroke-width="4" fill="none" filter="url(#glow)"/>
  <path d="M 320 190 Q 340 210 330 230 Q 320 240 310 230" stroke="#81c784" stroke-width="4" fill="none" filter="url(#glow)"/>
</svg>` 
    },
    { 
        id: 'guide', 
        title: '温柔有光·灵魂摆渡人', 
        story: '你发挥INFJ天生的共情力与洞察力，活成温暖且有力量的人。事业上深耕治愈、创作、教育等领域，成为照亮他人、治愈人心的存在，收获满满价值感；社交中拥有三两知己，无虚情假意，全是真心相待；爱情里双向奔赴、彼此滋养，温柔且坚定，既能温暖他人，也能被世界善待。', 
        svg: `<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="skinGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#a5d6a7;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#66bb6a;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="hairGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#81c784;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#43a047;stop-opacity:1" />
    </linearGradient>
    <filter id="glow2">
      <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <circle cx="200" cy="70" r="35" fill="#ffd700" opacity="0.4" filter="url(#glow2)"/>
  <circle cx="200" cy="70" r="20" fill="#ffd700" opacity="0.6" filter="url(#glow2)"/>
  <circle cx="200" cy="160" r="70" fill="url(#skinGrad2)"/>
  <ellipse cx="200" cy="100" rx="60" ry="50" fill="url(#hairGrad2)"/>
  <circle cx="168" cy="152" r="14" fill="#fff"/>
  <circle cx="232" cy="152" r="14" fill="#fff"/>
  <circle cx="170" cy="154" r="8" fill="#1b5e20"/>
  <circle cx="230" cy="154" r="8" fill="#1b5e20"/>
  <circle cx="172" cy="152" r="4" fill="#fff"/>
  <circle cx="228" cy="152" r="4" fill="#fff"/>
  <path d="M 158 172 Q 200 205 242 172" stroke="#0d3d14" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M 145 220 Q 120 265 135 330 L 265 330 Q 280 265 255 220" fill="#2e7d32"/>
  <path d="M 100 100 L 115 115 L 100 130 L 85 115 Z" fill="#ffd700" filter="url(#glow2)"/>
  <path d="M 300 90 L 315 105 L 300 120 L 285 105 Z" fill="#ffd700" filter="url(#glow2)"/>
  <path d="M 70 200 L 85 215 L 70 230 L 55 215 Z" fill="#a5d6a7" filter="url(#glow2)"/>
  <path d="M 330 210 L 345 225 L 330 240 L 315 225 Z" fill="#a5d6a7" filter="url(#glow2)"/>
</svg>` 
    },
    { 
        id: 'balanced', 
        title: '自在平衡·从容行者', 
        story: '你找到属于INFJ的最优生活节奏，在世俗与自我间实现完美平衡。事业稳步前行，不内卷、不内耗，拥有充足独处时光；社交张弛有度，远离无效圈子，只留真心情谊；爱情舒适安稳，互不束缚、互相陪伴。不被外界定义，不被情绪裹挟，心境平和从容，一生自在洒脱。', 
        svg: `<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="skinGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#81c784;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#4caf50;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="hairGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#66bb6a;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#388e3c;stop-opacity:1" />
    </linearGradient>
    <filter id="glow3">
      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <circle cx="200" cy="155" r="72" fill="url(#skinGrad3)"/>
  <ellipse cx="200" cy="95" rx="58" ry="48" fill="url(#hairGrad3)"/>
  <rect x="175" y="60" width="50" height="15" rx="7" fill="#33691e"/>
  <rect x="180" y="45" width="40" height="20" rx="5" fill="#43a047"/>
  <circle cx="170" cy="150" r="13" fill="#fff"/>
  <circle cx="230" cy="150" r="13" fill="#fff"/>
  <circle cx="172" cy="152" r="7" fill="#0d3d14"/>
  <circle cx="228" cy="152" r="7" fill="#0d3d14"/>
  <circle cx="174" cy="151" r="3" fill="#fff"/>
  <circle cx="226" cy="151" r="3" fill="#fff"/>
  <path d="M 175 178 L 200 165 L 225 178" stroke="#052a0a" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M 142 215 Q 115 260 130 335 L 270 335 Q 285 260 258 215" fill="#1b5e20"/>
  <polygon points="130,240 150,220 170,245 150,235" fill="#ffd700" filter="url(#glow3)"/>
  <polygon points="270,235 250,215 230,240 250,230" fill="#ffd700" filter="url(#glow3)"/>
  <circle cx="200" cy="50" r="20" fill="#ffd700" opacity="0.5" filter="url(#glow3)"/>
  <circle cx="200" cy="50" r="12" fill="#ffd700" opacity="0.7" filter="url(#glow3)"/>
  <circle cx="200" cy="50" r="6" fill="#ffd700" filter="url(#glow3)"/>
</svg>` 
    },
    { 
        id: 'persistent', 
        title: '坚守本心·微光逐光者', 
        story: '你从未丢掉INFJ的理想与赤诚，哪怕历经生活坎坷，依旧初心不改。事业上坚守热爱，不向现实妥协，小有所成；爱情里宁缺毋滥，即便独身也活得通透，或遇平淡知己相伴；生活中简单纯粹，避开世俗纷争，守护自我精神世界，靠内心微光笃定前行，平凡却不普通。', 
        svg: `<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="skinGrad4" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#a5d6a7;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#66bb6a;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="hairGrad4" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#81c784;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#43a047;stop-opacity:1" />
    </linearGradient>
    <filter id="glow4">
      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <polygon points="200,20 260,80 260,140 200,170 140,140 140,80" fill="#2e7d32" opacity="0.3"/>
  <polygon points="200,35 250,85 250,130 200,155 150,130 150,85" fill="#388e3c" opacity="0.4"/>
  <circle cx="200" cy="165" r="68" fill="url(#skinGrad4)"/>
  <ellipse cx="200" cy="105" rx="55" ry="45" fill="url(#hairGrad4)"/>
  <path d="M 145 100 Q 135 130 145 160 Q 160 175 180 170" stroke="#4caf50" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M 255 100 Q 265 130 255 160 Q 240 175 220 170" stroke="#4caf50" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="172" cy="158" r="12" fill="#fff"/>
  <circle cx="228" cy="158" r="12" fill="#fff"/>
  <circle cx="174" cy="160" r="7" fill="#1b5e20"/>
  <circle cx="226" cy="160" r="7" fill="#1b5e20"/>
  <circle cx="175" cy="159" r="3" fill="#fff"/>
  <circle cx="225" cy="159" r="3" fill="#fff"/>
  <path d="M 178 185 Q 200 198 222 185" stroke="#0d3d14" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M 148 218 Q 125 260 138 340 L 262 340 Q 275 260 252 218" fill="#1b5e20"/>
  <circle cx="120" cy="200" r="18" fill="#81c784" opacity="0.6" filter="url(#glow4)"/>
  <circle cx="280" cy="210" r="16" fill="#81c784" opacity="0.5" filter="url(#glow4)"/>
  <circle cx="100" cy="280" r="14" fill="#a5d6a7" opacity="0.4" filter="url(#glow4)"/>
  <circle cx="300" cy="290" r="12" fill="#a5d6a7" opacity="0.4" filter="url(#glow4)"/>
</svg>` 
    }
];

const badEndings = [
    { 
        id: 'isolated', 
        title: '自我封闭·孤岛囚鸟', 
        story: '你放大INFJ的敏感与疏离特质，因害怕受伤、恐惧社交筑起心墙，彻底隔绝外界。不仅远离无效社交，更推开所有温暖与善意，愈发封闭自我。事业上不敢尝试、错失机遇，爱情里畏惧靠近、始终孤身，看似避开伤害，却困在孤独牢笼中，深夜被孤寂吞噬。', 
        svg: `<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="badSkin1" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#78909c;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#546e7a;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="badHair1" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#607d8b;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#455a64;stop-opacity:1" />
    </linearGradient>
    <filter id="sadGlow">
      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect x="50" y="100" width="300" height="300" fill="none" stroke="#455a64" stroke-width="8" stroke-dasharray="15,10" opacity="0.5"/>
  <circle cx="200" cy="170" r="65" fill="url(#badSkin1)"/>
  <ellipse cx="200" cy="112" rx="52" ry="42" fill="url(#badHair1)"/>
  <circle cx="175" cy="162" r="11" fill="#fff"/>
  <circle cx="225" cy="162" r="11" fill="#fff"/>
  <circle cx="177" cy="164" r="6" fill="#263238"/>
  <circle cx="223" cy="164" r="6" fill="#263238"/>
  <line x1="165" y1="145" x2="185" y2="155" stroke="#263238" stroke-width="3" stroke-linecap="round"/>
  <line x1="235" y1="145" x2="215" y2="155" stroke="#263238" stroke-width="3" stroke-linecap="round"/>
  <path d="M 180 190 L 190 185 L 200 190 L 210 185 L 220 190" stroke="#263238" stroke-width="2" fill="none"/>
  <path d="M 148 222 Q 125 265 138 345 L 262 345 Q 275 265 252 222" fill="#263238"/>
  <circle cx="80" cy="180" r="15" fill="#546e7a" opacity="0.3"/>
  <circle cx="320" cy="200" r="12" fill="#546e7a" opacity="0.3"/>
  <circle cx="100" cy="300" r="10" fill="#546e7a" opacity="0.2"/>
  <circle cx="300" cy="320" r="8" fill="#546e7a" opacity="0.2"/>
</svg>` 
    },
    { 
        id: 'lost', 
        title: '迷失自我·迎合傀儡', 
        story: '你丢掉INFJ的本心与棱角，为融入世俗、迎合他人不断伪装妥协。事业上做着违背内心的工作，麻木度日；社交中戴着面具周旋，身心俱疲；爱情里卑微讨好、失去底线，始终不被珍惜。活成别人眼中的模样，却弄丢最真实的自己，只剩无尽空虚与悔恨。', 
        svg: `<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="badSkin2" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#607d8b;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#455a64;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="badHair2" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#546e7a;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#37474f;stop-opacity:1" />
    </linearGradient>
    <filter id="islandGlow">
      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <circle cx="200" cy="165" r="70" fill="url(#badSkin2)"/>
  <ellipse cx="200" cy="105" rx="55" ry="45" fill="url(#badHair2)"/>
  <path d="M 150 115 Q 175 100 200 115" stroke="#37474f" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M 250 115 Q 225 100 200 115" stroke="#37474f" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="172" cy="158" r="12" fill="#fff"/>
  <circle cx="228" cy="158" r="12" fill="#fff"/>
  <circle cx="174" cy="160" r="7" fill="#263238"/>
  <circle cx="226" cy="160" r="7" fill="#263238"/>
  <circle cx="170" cy="155" r="4" fill="#263238"/>
  <circle cx="230" cy="155" r="4" fill="#263238"/>
  <path d="M 178 188 Q 200 175 222 188" stroke="#263238" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="160" cy="180" rx="8" ry="5" fill="#546e7a" opacity="0.6"/>
  <ellipse cx="240" cy="180" rx="8" ry="5" fill="#546e7a" opacity="0.6"/>
  <path d="M 145 220 Q 120 265 135 340 L 265 340 Q 280 265 255 220" fill="#263238"/>
  <path d="M 100 150 Q 80 170 90 190 Q 100 200 110 190 Q 120 180 110 170 Q 100 160 100 150" stroke="#546e7a" stroke-width="3" fill="none" filter="url(#islandGlow)"/>
  <path d="M 300 160 Q 280 180 290 200 Q 300 210 310 200 Q 320 190 310 180 Q 300 170 300 160" stroke="#546e7a" stroke-width="3" fill="none" filter="url(#islandGlow)"/>
</svg>` 
    },
    { 
        id: 'exhausted', 
        title: '内耗缠身·精神囚徒', 
        story: '你深陷INFJ的精神内耗无法自拔，被敏感、纠结、自我怀疑反复拉扯。面对抉择优柔寡断，面对伤害隐忍退让，面对不公不敢反抗，将委屈尽数藏于心底。事业停滞不前，社交一团糟，爱情满是遗憾，长期内耗拖垮身心，一生都在与自己较劲。', 
        svg: `<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="badSkin3" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#6d4c41;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#4e342e;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="badHair3" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#5d4037;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#3e2723;stop-opacity:1" />
    </linearGradient>
    <filter id="brokenGlow">
      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <path d="M 120 140 L 180 200 L 150 220 L 200 280 L 180 300" stroke="#8b4513" stroke-width="3" fill="none" opacity="0.5"/>
  <path d="M 280 130 L 220 190 L 250 210 L 200 270 L 220 290" stroke="#8b4513" stroke-width="3" fill="none" opacity="0.5"/>
  <circle cx="200" cy="168" r="68" fill="url(#badSkin3)"/>
  <ellipse cx="200" cy="110" rx="53" ry="43" fill="url(#badHair3)"/>
  <circle cx="173" cy="160" r="11" fill="#fff"/>
  <circle cx="227" cy="160" r="11" fill="#fff"/>
  <circle cx="175" cy="162" r="6" fill="#3e2723"/>
  <circle cx="225" cy="162" r="6" fill="#3e2723"/>
  <path d="M 168 152 L 180 158" stroke="#3e2723" stroke-width="3"/>
  <path d="M 232 152 L 220 158" stroke="#3e2723" stroke-width="3"/>
  <path d="M 160 180 L 190 185" stroke="#3e2723" stroke-width="2" opacity="0.6"/>
  <path d="M 240 180 L 210 185" stroke="#3e2723" stroke-width="2" opacity="0.6"/>
  <path d="M 175 190 L 200 178 L 225 190" stroke="#1b0000" stroke-width="3" fill="none"/>
  <path d="M 145 222 Q 120 265 135 350 L 265 350 Q 280 265 255 222" fill="#3e2723"/>
  <path d="M 150 100 L 170 120 L 150 140 L 180 150 L 150 160" stroke="#8b4513" stroke-width="2" fill="none"/>
  <path d="M 250 95 L 230 115 L 250 135 L 220 145 L 250 155" stroke="#8b4513" stroke-width="2" fill="none"/>
</svg>` 
    },
    { 
        id: 'fallen', 
        title: '理想崩塌·世俗囚徒', 
        story: '你彻底抛弃INFJ的理想主义，沦为世俗名利的囚徒。为所谓成功与利益，违背本心、放弃底线，在尔虞我诈中迷失方向。事业看似小有成就却毫无意义，社交全是利益往来、无真心可言，爱情充满功利、毫无温暖，得到世俗一切，却丢了最珍贵的灵魂。', 
        svg: `<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="badSkin4" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#4e342e;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#2d1b1b;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="badHair4" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#3e2723;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#1b0000;stop-opacity:1" />
    </linearGradient>
    <filter id="monsterGlow">
      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <polygon points="140,120 160,60 180,100" fill="#4e342e"/>
  <polygon points="260,120 240,60 220,100" fill="#4e342e"/>
  <circle cx="200" cy="165" r="72" fill="url(#badSkin4)"/>
  <ellipse cx="200" cy="108" rx="58" ry="47" fill="url(#badHair4)"/>
  <circle cx="168" cy="155" r="14" fill="#b71c1c" filter="url(#monsterGlow)"/>
  <circle cx="232" cy="155" r="14" fill="#b71c1c" filter="url(#monsterGlow)"/>
  <circle cx="170" cy="157" r="7" fill="#ff1744" filter="url(#monsterGlow)"/>
  <circle cx="230" cy="157" r="7" fill="#ff1744" filter="url(#monsterGlow)"/>
  <circle cx="171" cy="156" r="3" fill="#fff"/>
  <circle cx="229" cy="156" r="3" fill="#fff"/>
  <path d="M 155 140 L 185 150" stroke="#1b0000" stroke-width="4" stroke-linecap="round"/>
  <path d="M 245 140 L 215 150" stroke="#1b0000" stroke-width="4" stroke-linecap="round"/>
  <path d="M 160 190 L 180 200 L 200 190 L 220 200 L 240 190" stroke="#1b0000" stroke-width="4" fill="none" stroke-linecap="round"/>
  <polygon points="175,185 185,205 180,185" fill="#fff"/>
  <polygon points="225,185 215,205 220,185" fill="#fff"/>
  <path d="M 142 220 Q 115 265 130 360 L 270 360 Q 285 265 258 220" fill="#1b0000"/>
  <path d="M 90 180 Q 70 200 80 220 Q 90 230 100 220 Q 110 210 100 200 Q 90 190 90 180" stroke="#4e342e" stroke-width="3" fill="none" filter="url(#monsterGlow)"/>
  <path d="M 310 175 Q 330 195 320 215 Q 310 225 300 215 Q 290 205 300 195 Q 310 185 310 175" stroke="#4e342e" stroke-width="3" fill="none" filter="url(#monsterGlow)"/>
</svg>` 
    }
];

function getSummaryText(selfPos, boundaryPos, idealPos, emotionPos) {
    const posCount = [selfPos, boundaryPos, idealPos, emotionPos].filter(x => x).length;
    
    if (posCount >= 3) {
        return "你是一个坚守本心、边界清晰、理想执着的INFJ。你的人生将在自我成长与理想追求中找到真正的意义。";
    } else if (posCount >= 2) {
        return "你在某些维度上表现出色，在其他维度上还有成长空间。保持你的优势，逐渐完善其他方面。";
    } else if (posCount >= 1) {
        return "你在某个维度上还有正向的倾向，这是你宝贵的特质。继续保持，让它成为你人生的闪光点。";
    } else {
        return "你正在经历一些挑战，但这正是成长的契机。认识到问题是改变的第一步，你可以重新找回自己。";
    }
}

function calculateResult() {
    const scores = {
        self: { positive: 0, negative: 0 },
        boundary: { positive: 0, negative: 0 },
        ideal: { positive: 0, negative: 0 },
        emotion: { positive: 0, negative: 0 }
    };
    
    questions.forEach((q, index) => {
        const answer = answers[index];
        const dimension = q.dimension;
        if (answer.score > 0) {
            scores[dimension].positive++;
        } else if (answer.score < 0) {
            scores[dimension].negative++;
        }
    });
    
    const selfPositive = scores.self.positive > scores.self.negative;
    const boundaryPositive = scores.boundary.positive > scores.boundary.negative;
    const idealPositive = scores.ideal.positive > scores.ideal.negative;
    const emotionPositive = scores.emotion.positive > scores.emotion.negative;
    
    let goodIndex = 0;
    let badIndex = 0;
    
    const positiveCount = [selfPositive, boundaryPositive, idealPositive, emotionPositive].filter(x => x).length;
    
    if (selfPositive && boundaryPositive && idealPositive && emotionPositive) {
        goodIndex = 0;
        badIndex = 2;
    } else if (positiveCount === 3) {
        goodIndex = 0;
        badIndex = 3;
    } else if (positiveCount === 2) {
        if ((selfPositive && boundaryPositive) || (selfPositive && idealPositive)) {
            goodIndex = 1;
            badIndex = 0;
        } else {
            goodIndex = 1;
            badIndex = 1;
        }
    } else if (positiveCount === 1) {
        goodIndex = 2;
        badIndex = 2;
    } else {
        goodIndex = 2;
        badIndex = 3;
    }
    
    if (selfPositive && boundaryPositive && !idealPositive && !emotionPositive) {
        goodIndex = 3;
        badIndex = 0;
    } else if (!selfPositive && !boundaryPositive && idealPositive && emotionPositive) {
        goodIndex = 3;
        badIndex = 1;
    }
    
    const summary = getSummaryText(selfPositive, boundaryPositive, idealPositive, emotionPositive);
    const goodEnding = goodEndings[goodIndex];
    const badEnding = badEndings[badIndex];
    
    showResult(summary, goodEnding, badEnding, false);
}

function startTest() {
    currentQuestion = 0;
    answers = [];
    showScreen('test-screen');
    displayQuestion();
}

function displayQuestion() {
    const question = questions[currentQuestion];
    document.getElementById('question-number').textContent = `第 ${currentQuestion + 1} 题 / 共 ${questions.length} 题`;
    document.getElementById('question-text').textContent = question.question;
    
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option.text;
        btn.onclick = () => selectOption(index);
        optionsContainer.appendChild(btn);
    });
}

function selectOption(index) {
    const question = questions[currentQuestion];
    answers.push(question.options[index]);
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        displayQuestion();
    } else {
        calculateResult();
    }
}

function showResult(summaryText, goodEnding, badEnding, isEasterEgg) {
    showScreen('result-screen');
    
    document.getElementById('summary-text').textContent = summaryText;
    
    document.getElementById('good-ending-illustration').innerHTML = goodEnding.svg;
    document.getElementById('good-ending-title').textContent = goodEnding.title;
    document.getElementById('good-ending-story').textContent = goodEnding.story;
    
    document.getElementById('bad-ending-illustration').innerHTML = badEnding.svg;
    document.getElementById('bad-ending-title').textContent = badEnding.title;
    document.getElementById('bad-ending-story').textContent = badEnding.story;
    
    const easterSection = document.getElementById('easter-egg-section');
    easterSection.style.display = 'none';
    
    window.scrollTo(0, 0);
}

function restartTest() {
    showScreen('home-screen');
}

function shareResult() {
    if (navigator.share) {
        navigator.share({
            title: 'INFJ 绿老头 - 人生结局测试',
            text: '我做了这个INFJ结局测试，太准了！你也来试试吧~',
            url: window.location.href
        });
    } else {
        alert('截图分享给你的朋友吧！🌿');
    }
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}
