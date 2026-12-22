export const ochanomizuVisit = {
  schoolId: 'ochanomizu-kindergarten',
  variant: 'ochanomizu',
  nameLines: ['Ochanomizu', 'University Kindergarten'],
  checkedAt: '2026-12-14',
  factsSources: ['summary', 'mission', 'classes', 'guide', 'life'],
  stops: [
    {
      id: 'overview',
      icon: 'home',
      label: ['概览', 'Overview'],
    },
    {
      id: 'campus',
      icon: 'map',
      label: ['走进校园', 'Campus tour'],
    },
    {
      id: 'day',
      icon: 'clock',
      label: ['跟班看一天', 'A day at Ochanomizu'],
    },
    {
      id: 'scenes',
      icon: 'book',
      label: ['教学场景', 'Teaching scenes'],
    },
    {
      id: 'questions',
      icon: 'chat',
      label: ['园务问答', 'School Q&A'],
    },
    {
      id: 'after',
      icon: 'notes',
      label: ['参访复盘', 'After the visit'],
    },
  ],
  chapters: [
    {
      title: ['从教室到小山', 'From the classroom to the hill'],
      intro: [
        '每间教室的门都通向园庭。走出教室，看看孩子可以从哪几条路走上小山。',
        'Each classroom opens onto the garden. Follow the different paths children can take up the hill.',
      ],
    },
    {
      title: ['三岁班几点离园？', 'What time is pickup at age 3?'],
      intro: [
        '第一学期从五月中旬左右开始，三岁班每周二自带午餐，吃完再回家。其他上课日，孩子在午饭前离园。',
        'Around mid-May, three-year-olds start bringing lunch from home on Tuesdays. For the rest of the first term, they go home before lunch on all other school days.',
      ],
    },
    {
      title: ['孩子怎样适应幼儿园？', 'How do children settle in?'],
      intro: [
        '看看家长何时陪伴孩子，老师又如何鼓励孩子自己选择游戏、照顾动植物。',
        'See when parents join in, how children choose a game and how they learn to care for plants and animals.',
      ],
    },
  ],
  session: {
    name: ['三岁班', 'Three-year-olds'],
    days: ['周二，自带午餐', 'Tuesday with a packed lunch'],
    start: '09:00',
    end: '13:00',
    focus: ['第一学期，三岁班', 'Age 3, first term'],
    note: [
      '园方未公布游戏和午餐的具体时间。',
      'The school gives no exact times for play or lunch.',
    ],
    sourceIds: ['life', 'guide'],
    bands: [
      {
        label: ['周二，在园吃午餐', 'Tuesday with lunch'],
        start: '09:00',
        end: '13:00',
      },
      {
        label: ['其他上课日，午饭前离园', 'Other days, before lunch'],
        start: '09:00',
        end: '11:00',
      },
    ],
    bandNote: [
      '周二到园时间不变，离园时间晚两小时。',
      'On Tuesdays, children arrive at the same time and stay two hours longer.',
    ],
    period: ['第一学期，约五月中旬起', 'First term, from around mid-May'],
    lunchDays: [
      [
        ['3岁', 'Age 3'],
        ['周二', 'Tue'],
        ['周二、四', 'Tue, Thu'],
        ['周二、四、五', 'Tue, Thu, Fri'],
      ],
      [
        ['4岁', 'Age 4'],
        ['周二、四、五', 'Tue, Thu, Fri'],
        ['周二、四、五', 'Tue, Thu, Fri'],
        ['周一、二、四、五', 'Mon, Tue, Thu, Fri'],
      ],
      [
        ['5岁', 'Age 5'],
        ['周一、二、四、五', 'Mon, Tue, Thu, Fri'],
        ['周一、二、四、五', 'Mon, Tue, Thu, Fri'],
        ['周一、二、四、五', 'Mon, Tue, Thu, Fri'],
      ],
    ],
  },
  places: [
    {
      id: 'gate',
      media: 'gate',
      title: ['园门', 'The entrance'],
      description: [
        '第一次入园前，家长可以陪孩子到园里看看。入园初期由家长接送。',
        'Children can explore with a parent before the entrance ceremony. Parents handle the first drop-offs and pickups.',
      ],
      sourceIds: ['guide'],
      sceneId: 'entry',
    },
    {
      id: 'path',
      media: 'doors',
      title: ['教室门口', 'Classroom doors'],
      description: [
        '六间教室并排，每间都可以直接走进园庭。',
        'Each of the six rooms in a row has its own door to the garden.',
      ],
      sourceIds: ['guide'],
      sceneId: null,
    },
    {
      id: 'hill',
      media: 'hill',
      title: ['小山', 'The hill'],
      description: [
        '孩子把高地叫作“小山”。环形园庭里有好几条路可以上下。',
        'Children call the raised ground oyama, or little hill. Several paths lead up and back through the garden.',
      ],
      sourceIds: ['guide'],
      sceneId: 'play',
    },
    {
      id: 'sprout',
      media: 'sprout',
      title: ['照料动植物', 'Living things'],
      description: [
        '园长把照顾动植物列为孩子长大后逐渐愿意承担的工作。',
        'The director describes tending plants and animals as a responsibility children grow into.',
      ],
      sourceIds: ['head'],
      sceneId: 'care',
    },
  ],
  schedule: [
    {
      id: 'gate-1',
      start: '09:00',
      end: '',
      media: 'gate',
      title: ['到园', 'Arrival'],
      description: [
        '常规日各年龄班都在09:00入园。三岁班刚入园时另有09:30至10:30的短时安排。',
        'All age groups arrive at 09:00 on regular days. Three-year-olds start with shorter visits from 09:30 to 10:30 when they first join.',
      ],
      sourceIds: ['life', 'guide'],
      sceneId: 'entry',
    },
    {
      id: 'hill-2',
      start: null,
      end: '',
      media: 'hill',
      title: ['自主游戏', 'Choosing a game'],
      description: [
        '大部分时间孩子自己选活动，想办法让游戏延续下去。',
        'Children spend much of the day choosing what to play and changing the game as they go.',
      ],
      sourceIds: ['head', 'mission'],
      sceneId: 'play',
    },
    {
      id: 'lunch-3',
      start: null,
      end: '',
      media: 'lunch',
      title: ['吃自带午餐', 'Packed lunch'],
      description: [
        '三岁班第一学期约从五月中旬起每周二带午餐。第二学期增加周四，第三学期再增加周五。',
        'Three-year-olds start bringing lunch on Tuesdays around mid-May. In the second term they also bring lunch on Thursdays. In the third term they add Fridays.',
      ],
      sourceIds: ['life', 'guide'],
      sceneId: null,
    },
    {
      id: 'path-4',
      start: '13:00',
      end: '',
      media: 'gate',
      title: ['离园', 'Pickup'],
      description: [
        '三岁班便当日13:00离园。四岁班和五岁班在各自的便当日分别于13:15和13:30离园。',
        'On days when children bring lunch, pickup is at 13:00 for three-year-olds, 13:15 for four-year-olds and 13:30 for five-year-olds.',
      ],
      sourceIds: ['life'],
      sceneId: null,
    },
  ],
  scenes: [
    {
      id: 'entry',
      media: 'gate',
      label: ['初来园', 'First visit'],
      title: ['第一次来，谁陪着？', 'Who comes along the first time?'],
      children: [
        '孩子牵着家长的手，先熟悉房间和院子。',
        'Children get to explore the rooms and yard with a parent before school starts.',
      ],
      teachers: [
        '园方把班级分成两组，隔天来园。三岁班还会经历短时入园。',
        'Staff split the group for alternating attendance and introduce short sessions for three-year-olds.',
      ],
      environment: [
        '正式入园前就能在同一间教室玩。',
        'A familiar room gives the next visit a starting point.',
      ],
      question: [
        '老师怎样判断孩子可以多留一会儿了？',
        'What tells a teacher a child is ready to stay longer?',
      ],
      note: [
        '依据入园过渡安排，各阶段日期每年可能变化。',
        'The sequence comes from the family briefing. Dates vary by year.',
      ],
      sourceIds: ['guide'],
      status: 'school-reported',
    },
    {
      id: 'play',
      media: 'hill',
      label: ['自主游戏', 'Choosing play'],
      title: ['从哪边上山？', 'Which way up?'],
      children: [
        '孩子可从不同方向来回走，也可以换一种玩法。',
        'Children can approach the hill from several directions and change course along the way.',
      ],
      teachers: [
        '老师留出时间，让孩子自己产生想试一试的念头。',
        'Teachers describe making time for a child to decide what to try.',
      ],
      environment: [
        '几条路通向同一处高地，孩子可以分开走再汇合。',
        'Paths that meet at one hill let friends separate and meet again.',
      ],
      question: [
        '孩子停在路边时，老师会先看什么？',
        'What does a teacher watch for when a child pauses at the edge?',
      ],
      note: [
        '结合园庭介绍和教育方针解读。',
        'An interpretation of the garden plan and teaching approach.',
      ],
      sourceIds: ['guide', 'mission'],
      status: 'school-reported',
    },
    {
      id: 'care',
      media: 'sprout',
      label: ['共同照料', 'Caring together'],
      title: [
        '孩子怎样学会照顾动植物？',
        'How do children care for plants and animals?',
      ],
      children: [
        '随着年龄增长，孩子会照料动植物，也会帮小朋友。',
        'Older children begin to care for plants and animals and help younger classmates.',
      ],
      teachers: [
        '园长鼓励教师让孩子自己尝试，也让同伴互相帮助。',
        'The director encourages teachers to let children try things for themselves and help one another.',
      ],
      environment: [
        '活的植物需要反复照料，孩子有机会看到变化。',
        'A living plant gives children a reason to come back and notice changes.',
      ],
      question: [
        '谁会发现需要浇水了？',
        'Who notices when a plant needs water?',
      ],
      note: [
        '园长介绍了孩子随年龄增长逐渐承担的工作。',
        'The director describes how children take on more responsibility as they grow.',
      ],
      sourceIds: ['head'],
      status: 'school-reported',
    },
  ],
  questions: [
    {
      id: 'admissions',
      title: ['入园有哪些条件？', 'Who can apply?'],
      answer: [
        '园方要求与监护人同住、符合居住范围规定，步行或乘公共交通来园。2027年度入园考查已结束。',
        'Families must live together within the designated area and travel on foot or by public transit. The school has closed its 2027 selection process.',
      ],
      sourceIds: ['apply', 'guide'],
      evidence: [],
    },
    {
      id: 'size',
      title: ['每班有多少名额？', 'How many places per class?'],
      answer: [
        '每个年龄段有两个班。三岁班每班最多20人，四岁班和五岁班每班最多30人。',
        'There are two classes per age group. Each class has up to 20 places for three-year-olds or 30 places for four- and five-year-olds.',
      ],
      sourceIds: ['classes'],
      evidence: [],
    },
    {
      id: 'staff',
      title: ['有哪些教职员？', 'Who works at the school?'],
      answer: [
        '2025年园方资料列出10名教师、园长、副园长、保健教师和咨询师，未列出每天各班的教师人数。',
        'The 2025 school profile lists ten teachers, a director, a deputy, a health teacher and a counsellor. It does not say how many teachers work in each room each day.',
      ],
      sourceIds: ['summary'],
      evidence: [],
    },
    {
      id: 'fees',
      title: ['入园时要准备哪些费用？', 'What costs are listed?'],
      answer: [
        '说明会列出入园费和年保育费，并注明无偿化制度退款。另收约35,000日元教材和家长会等费用，具体退款请向园方核实。',
        'The school lists a one-time entry fee and yearly tuition. Materials and parent association fees add about ¥35,000. Ask the school which charges families can claim back.',
      ],
      sourceIds: ['guide'],
      evidence: [],
    },
    {
      id: 'care',
      title: ['可以延长托管吗？', 'Can children stay later?'],
      answer: [
        '园方明确没有延时托管。下表列出带便当和不带便当的两种离园时间。',
        'The school offers no extended care. Pickup depends on age and whether lunch is scheduled.',
      ],
      sourceIds: ['guide', 'life'],
      evidence: [],
    },
    {
      id: 'settling',
      title: ['开始时可以只来一小时吗？', 'Is there a shorter start?'],
      answer: [
        '入园初期三岁班有09:30至10:30的短时安排。',
        'Three-year-olds have an introductory period with a 09:30–10:30 session.',
      ],
      sourceIds: ['guide'],
      evidence: [],
    },
    {
      id: 'family',
      title: ['家长什么时候来园？', 'When do families participate?'],
      answer: [
        '家长参加孩子生日月份的庆祝活动，也会参加亲子游戏和面谈。',
        'Parents join the birthday gathering in their child’s month, family play days and meetings.',
      ],
      sourceIds: ['guide'],
      evidence: [],
    },
  ],
  hours: [
    {
      label: ['3岁', 'Age 3'],
      days: ['午饭前离园', 'Home before lunch'],
      start: '09:00',
      end: '11:00',
      sourceIds: ['life'],
      kind: 'regular',
    },
    {
      label: ['3岁', 'Age 3'],
      days: ['在园吃自带午餐', 'Packed lunch at school'],
      start: '09:00',
      end: '13:00',
      sourceIds: ['life'],
      kind: 'regular',
    },
    {
      label: ['4岁', 'Age 4'],
      days: ['午饭前离园', 'Home before lunch'],
      start: '09:00',
      end: '11:15',
      sourceIds: ['life'],
      kind: 'regular',
    },
    {
      label: ['4岁', 'Age 4'],
      days: ['在园吃自带午餐', 'Packed lunch at school'],
      start: '09:00',
      end: '13:15',
      sourceIds: ['life'],
      kind: 'regular',
    },
    {
      label: ['5岁', 'Age 5'],
      days: ['午饭前离园', 'Home before lunch'],
      start: '09:00',
      end: '11:30',
      sourceIds: ['life'],
      kind: 'regular',
    },
    {
      label: ['5岁', 'Age 5'],
      days: ['在园吃自带午餐', 'Packed lunch at school'],
      start: '09:00',
      end: '13:30',
      sourceIds: ['life'],
      kind: 'regular',
    },
  ],
  hoursSources: ['life', 'guide'],
  feeColumns: [['2027年入园', '2027 entry']],
  fees: [
    {
      label: ['入园费 · 一次', 'Entry · once'],
      value: 31300,
      period: '2027',
      unit: 'once',
      sourceIds: ['guide'],
      currency: 'JPY',
      comparison: null,
      comparisonStatus: 'not-applicable',
    },
    {
      label: ['保育费 · 每年', 'Tuition · yearly'],
      value: 73200,
      period: '2027',
      unit: 'year',
      sourceIds: ['guide'],
      currency: 'JPY',
      comparison: null,
      comparisonStatus: 'not-applicable',
    },
  ],
  takeaways: [
    [
      '对照第一次参观和第一次独自入园，找出孩子已经熟悉的地点。',
      'Map the places a child recognises on their first arrival without a parent.',
    ],
    [
      '做一张按年龄和学期区分的接送表，让家长一眼看懂明天几点来。',
      'Give families a pickup calendar that accounts for both age and term.',
    ],
    [
      '在园庭里找一处可以从不同方向到达的地方。',
      'Find one place in your yard that children can reach in several ways.',
    ],
  ],
  policySources: ['mission', 'summary'],
  related: [
    {
      to: '/united-states/centres/bing-nursery-school',
      label: ['美国 · 宾幼儿学校', 'Bing Nursery School, US'],
    },
    {
      to: '/japan/regions/tokyo',
      label: ['东京都托育数据', 'Tokyo childcare data'],
    },
    {
      to: '/japan/sector',
      label: ['日本政策解读', 'Japan policy guide'],
    },
  ],
  sources: {
    home: {
      title: ['园方首页与照片', 'School entrance and grounds'],
      url: 'https://www.fz.ocha.ac.jp/fy/',
      checkedAt: '2026-12-14',
    },
    guide: {
      title: ['2027入园说明会资料', '2027 family briefing · PDF'],
      url: 'https://www.fz.ocha.ac.jp/fy/news/info/2026/d018122_d/fil/2027setumeikai.pdf',
      checkedAt: '2026-12-14',
    },
    life: {
      title: ['保育时间和便当日', 'Hours and lunch calendar'],
      url: 'https://www.fz.ocha.ac.jp/fy/outline/seikatu.html',
      checkedAt: '2026-12-14',
    },
    mission: {
      title: ['教育目标与实践', 'Teaching and research'],
      url: 'https://www.fz.ocha.ac.jp/fy/outline/education.html',
      checkedAt: '2026-12-14',
    },
    summary: {
      title: ['地址和人员配置', 'Location and staff'],
      url: 'https://www.fz.ocha.ac.jp/fy/outline/summary.html',
      checkedAt: '2026-12-14',
    },
    classes: {
      title: ['各班定员', 'Class capacities'],
      url: 'https://www.fz.ocha.ac.jp/fy/outline/class.html',
      checkedAt: '2026-12-14',
    },
    head: {
      title: [
        '园长谈游戏与季节活动',
        'The director on play and seasonal events',
      ],
      url: 'https://www.fz.ocha.ac.jp/fy/menu/about/greeting.html',
      checkedAt: '2026-12-14',
    },
    apply: {
      title: ['2027招生公告', '2027 admissions notice'],
      url: 'https://www.fz.ocha.ac.jp/fy/news/info/2026/d018535.html',
      checkedAt: '2026-12-14',
    },
  },
  gallery: ['gate', 'doors', 'path', 'hill', 'lunch', 'sprout'],
  publicGallery: ['gate', 'doors', 'path', 'hill', 'lunch', 'sprout'],
  previewFolder: 'ochanomizu-preview.local',
  media: {
    doors: {
      caption: [
        '六间教室通向同一座园庭',
        'Six classrooms open onto the garden',
      ],
      fallback: 'ochanomizu-doors',
      source: 'guide',
      checkedAt: '2026-12-15',
      rights: 'original-diagram',
    },
    path: {
      caption: ['树荫下的小路', 'A shaded path through the grounds'],
      fallback: 'ochanomizu-path',
      source: 'home',
      checkedAt: '2026-12-14',
      rights: 'review-only',
      original: 'https://www.fz.ocha.ac.jp/fy/',
      file: 'ochanomizu-2.jpg',
      photoCaption: ['园内的紫藤架', 'Wisteria in the school garden'],
    },
    gate: {
      caption: ['幼稚园入口', 'The kindergarten entrance'],
      fallback: 'ochanomizu-gate',
      source: 'home',
      checkedAt: '2026-12-14',
      rights: 'review-only',
      original: 'https://www.fz.ocha.ac.jp/fy/',
      file: 'ochanomizu-1.jpg',
    },
    hill: {
      caption: ['通向小山的路', 'Paths up the garden hill'],
      fallback: 'ochanomizu-hill',
      source: 'guide',
      checkedAt: '2026-12-14',
      rights: 'original-diagram',
    },
    lunch: {
      caption: ['家庭准备的便当', 'A packed lunch'],
      fallback: 'ochanomizu-lunch',
      source: 'life',
      checkedAt: '2026-12-14',
      rights: 'original-diagram',
    },
    sprout: {
      caption: ['观察植物生长', 'Caring for plants'],
      fallback: 'ochanomizu-sprout',
      source: 'head',
      checkedAt: '2026-12-14',
      rights: 'original-diagram',
    },
  },
  introLabel: ['大学附属幼稚园', 'University kindergarten'],
  lead: [
    '六间教室都通向同一座园庭。看看三岁班的孩子如何从家长陪伴参观，慢慢适应留在园里吃午餐。',
    'Six classrooms open onto a shared garden. See how three-year-olds go from visiting with a parent to staying for lunch.',
  ],
  location: ['日本 · 东京文京区', 'Bunkyo, Tokyo · Japan'],
  institutionType: ['国立大学附属幼稚园', 'University-affiliated kindergarten'],
  operator: ['御茶水女子大学', 'Ochanomizu University'],
  address: ['东京都文京区大塚2-1-1', '2-1-1 Otsuka, Bunkyo, Tokyo 112-8610'],
  hoursNote: [
    '园方不提供延时托管。入园初期三岁班有09:30至10:30的短时安排。最初一两次，三岁和四岁各有一个班留园吃午餐，另一个班上午离园。',
    'There is no extended care. Three-year-olds start with shorter visits from 09:30 to 10:30. For the first one or two lunches, only one class in each of the younger two age groups stays for lunch.',
  ],
  scheduleNote: [
    '三岁班约从五月中旬开始带午餐，四岁班约从四月底开始，五岁班约从四月第二周开始。',
    'Packed lunches start around mid-May for age 3, late April for age 4 and the second week of April for age 5.',
  ],
  policyNote: [
    '大学附属园还承担教育研究和学生实习。实习生与正式教师的职责需分开看。',
    'The kindergarten hosts university research and student placements. A student placement is different from a teaching post.',
  ],
  limitations: [
    '依据公开资料整理。实际出勤、每日分工和游戏时长尚待现场确认。',
    'Published capacities and hours leave daily attendance, staff assignments and play duration open for a visit.',
  ],
  comparePrompt: [
    '比较大学附属园怎样安排自主游戏',
    'Compare play at two university schools',
  ],
  detailsIntro: [
    '以下内容来自园方的招生简章、班级人数表和作息表。',
    'These answers come from the school’s admissions guide, class lists and timetable.',
  ],
}
