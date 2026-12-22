export const greenspringVisit = {
  schoolId: 'greenspring-montessori',
  variant: 'greenspring',
  nameLines: ['Greenspring', 'Montessori'],
  checkedAt: '2026-12-14',
  factsSources: ['program', 'apply', 'visit', 'school', 'pickup'],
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
      label: ['跟班看一天', 'A day at Greenspring'],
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
      title: ['一间教室，几种工作', 'What can a child work on?'],
      intro: [
        '从混龄教室走到菜园，看看孩子能自己做哪些事。',
        'Move from a mixed-age classroom to the garden. Look for jobs children can do for themselves.',
      ],
    },
    {
      title: [
        '半日班和全日班几点离园？',
        'When do half-day and full-day children leave?',
      ],
      intro: [
        '儿童之家的两种班次都在早上到园。下面以全日班为例，孩子午后继续在园，约14:40离园。',
        'Both Children’s House groups arrive in the morning. Follow the full-day group, which stays through the afternoon until about 14:40.',
      ],
    },
    {
      title: [
        '老师什么时候示范？',
        'When does the teacher demonstrate a skill?',
      ],
      intro: [
        '看看孩子怎样练习做面包、数珠子和照料植物。',
        'See how children learn the steps of baking bread, count with beads and decide when a plant needs water.',
      ],
    },
  ],
  session: {
    name: ['儿童之家全日班', 'Children’s House, full day'],
    days: ['周一至周五', 'Monday to Friday'],
    start: '08:10',
    end: '14:40',
    focus: ['课程时间（约）', 'Programme hours (approx.)'],
    note: [
      '到园和离园有公布的时间，其他活动为示例，园方没有列出固定时间。',
      'The school lists arrival and pickup times. The other activities are examples without a fixed timetable.',
    ],
    sourceIds: ['program', 'pickup'],
    bands: [
      {
        label: ['半日班', 'Half day'],
        start: '08:10',
        end: '12:10',
      },
      {
        label: ['全日班', 'Full day'],
        start: '08:10',
        end: '14:40',
      },
    ],
    bandNote: [
      '半日班课程页写约12:10结束，接送表写12:00接孩子。请向园方确认接送时间。',
      'For half days, the programme page says about 12:10. The pickup guide says 12:00. Check the pickup time with the school.',
    ],
    period: ['课程时间为约数', 'Approximate programme hours'],
    lunchDays: [],
  },
  places: [
    {
      id: 'room',
      media: 'room',
      title: ['混龄教室', 'Mixed-age room'],
      description: [
        '小一些的孩子可以看年长伙伴怎样工作，大孩子也有机会承担责任。',
        'Younger children see older classmates at work. Older children take on responsibility within the group.',
      ],
      sourceIds: ['program'],
      sceneId: null,
    },
    {
      id: 'bread',
      media: 'bread',
      title: ['日常生活技能', 'Everyday skills'],
      description: [
        '烤面包、扫地和照料植物是第一年课程的例子。',
        'Baking bread, sweeping and caring for plants are examples from the first year.',
      ],
      sourceIds: ['program'],
      sceneId: 'bake',
    },
    {
      id: 'beads',
      media: 'beads',
      title: ['数学材料', 'Maths materials'],
      description: [
        '一颗珠子代表一，十颗串成一条，一百颗排成正方形，一千颗组成正方体。',
        'One bead stands for one. Ten beads form a bar, a hundred form a square and a thousand form a cube.',
      ],
      sourceIds: ['math', 'program'],
      sceneId: 'math',
    },
    {
      id: 'garden',
      media: 'garden',
      title: ['户外与菜园', 'Outdoor learning'],
      description: [
        '每间教室直接通向户外学习区。校园还有菜园、树林和草地。',
        'Every classroom opens directly onto outdoor learning space. The grounds include vegetable gardens, woods and meadows.',
      ],
      sourceIds: ['program'],
      sceneId: 'plant',
    },
  ],
  schedule: [
    {
      id: 'room-1',
      start: '08:10',
      end: '08:20',
      media: 'room',
      title: ['到园', 'Drop-off'],
      description: [
        '各班在两个指定地点之一下车，家长按所在班级选择地点。',
        'Families drop children off at one of two locations, depending on their class.',
      ],
      sourceIds: ['pickup'],
      sceneId: null,
    },
    {
      id: 'bread-2',
      start: null,
      end: '',
      media: 'bread',
      title: ['练习日常生活技能', 'Everyday skills'],
      description: [
        '第一年入班的孩子会练习做面包、扫地或照顾教室里的动植物。',
        'First-year children may bake bread, sweep or care for classroom plants and animals.',
      ],
      sourceIds: ['program'],
      sceneId: 'bake',
    },
    {
      id: 'beads-3',
      start: null,
      end: '',
      media: 'beads',
      title: ['个人或小组活动', 'Individual or group work'],
      description: [
        '老师观察孩子的进度，再向个人或小组示范如何使用教具。',
        'A teacher watches what children can already do, then shows one child or a small group how to use a new material.',
      ],
      sourceIds: ['program', 'math'],
      sceneId: 'math',
    },
    {
      id: 'garden-4',
      start: null,
      end: '',
      media: 'garden',
      title: ['户外活动', 'Outdoor play'],
      description: [
        '每间教室都可以直接走到户外活动区。',
        'Children can go straight from each classroom to an outdoor learning area.',
      ],
      sourceIds: ['program'],
      sceneId: 'plant',
    },
    {
      id: 'care-5',
      start: '14:40',
      end: '',
      media: 'care',
      title: ['全日班离园', 'Full-day pickup'],
      description: [
        '全日班在14:40结束。报名参加课后托管的孩子可留园参加Discovery活动。',
        'The full day ends at 14:40. Children enrolled in Discovery, the school’s optional care programme, can stay later.',
      ],
      sourceIds: ['program', 'pickup', 'extra'],
      sceneId: null,
    },
  ],
  scenes: [
    {
      id: 'bake',
      media: 'bread',
      label: ['烤面包', 'Baking'],
      title: ['下一步能自己做吗？', 'Which step can I do myself?'],
      children: [
        '孩子在日常生活练习中烤面包，尝试按步骤准备食物。',
        'Children practise preparing food in sequence. Baking bread is one first-year example.',
      ],
      teachers: [
        '教师先示范日常生活技能，再让孩子自己练习。',
        'Teachers demonstrate everyday tasks and give children time to practise on their own.',
      ],
      environment: [
        '制作面包时，孩子能看到每一步如何改变食材。',
        'While making bread, children can see how each step changes the ingredients.',
      ],
      question: [
        '怎样看出孩子记得下一步？',
        'How can a teacher tell a child remembers the next step?',
      ],
      note: [
        '来自课程示例与家园过渡建议。',
        'Drawn from the curriculum and transition guide.',
      ],
      sourceIds: ['program', 'entry'],
      status: 'school-reported',
    },
    {
      id: 'math',
      media: 'beads',
      label: ['金色串珠', 'Golden beads'],
      title: ['一千颗珠子有多重？', 'How heavy are a thousand beads?'],
      children: [
        '孩子把单颗珠子和一百颗组成的正方形作比较，再拿起一千颗组成的正方体。',
        'Children compare one bead with a square of 100 beads, then lift a cube of 1,000 beads.',
      ],
      teachers: [
        '教师说出个、十、百、千，让孩子拿起对应的珠子教具。',
        'The teacher names ones, tens, hundreds and thousands as children handle the beads.',
      ],
      environment: [
        '大小、形状和重量都成为比较的线索。',
        'Size, shape and weight offer different clues to quantity.',
      ],
      question: [
        '孩子如何用手中的材料解释十个一？',
        'How would a child show ten ones using the materials?',
      ],
      note: [
        '根据学校数学教具文章。',
        'Based on the school’s maths materials article.',
      ],
      sourceIds: ['math', 'program'],
      status: 'school-reported',
    },
    {
      id: 'plant',
      media: 'garden',
      label: ['照料植物', 'Plant care'],
      title: ['照顾教室里的植物', 'A living part of the classroom'],
      children: [
        '第一年孩子会学习照顾教室里的植物和动物。',
        'Caring for classroom plants and animals is part of first-year practical life.',
      ],
      teachers: [
        '老师观察每个孩子的兴趣，让他们按自己的步调练习。',
        'Teachers watch what each child is interested in and let them practise at their own pace.',
      ],
      environment: [
        '教室里的植物和校园菜园提供两种观察环境。',
        'Classroom plants and the vegetable gardens offer two places to notice growth.',
      ],
      question: [
        '孩子如何判断今天需不需要浇水？',
        'How might children decide whether to water today?',
      ],
      note: [
        '照料植物属于课程示例，园方没有给出固定园艺时段。',
        'Plant care is a curriculum example with no fixed gardening period listed.',
      ],
      sourceIds: ['program'],
      status: 'school-reported',
    },
  ],
  questions: [
    {
      id: 'admissions',
      title: ['几岁可以申请？', 'Which ages are listed?'],
      answer: [
        '课程页覆盖三到六岁，参观页列三到五岁。入学年龄请确认。申请费75美元，流程包括家长面谈，四岁以上儿童还要到班参观。',
        'The programme covers ages three to six. The visit page lists three to five. Confirm entry eligibility. The $75 application includes a parent interview and a classroom visit for children over four.',
      ],
      sourceIds: ['program', 'visit', 'apply'],
      evidence: [],
    },
    {
      id: 'size',
      title: ['每个混龄班有多少人？', 'How large is a mixed-age class?'],
      answer: [
        '儿童之家是混龄班。所查资料没有列出每班人数或各年龄段人数。',
        'Children of different ages share a classroom. The pages reviewed do not give the class size or the number of children in each age group.',
      ],
      sourceIds: ['program'],
      evidence: [],
    },
    {
      id: 'staff',
      title: ['老师怎样带班？', 'Who teaches the group?'],
      answer: [
        '蒙台梭利教师也称为引导员。他们观察孩子，再进行个别或小组示范。课程页未列出每班成人数。',
        'The school calls its Montessori teachers “guides”. They observe children and teach individually or in small groups. The programme page does not give a staff count per room.',
      ],
      sourceIds: ['program'],
      evidence: [],
    },
    {
      id: 'fees',
      title: ['半日班和全日班相差多少？', 'How do the two fees compare?'],
      answer: [
        '每周上五天，全日班每年比半日班多7,590美元。西班牙语双语课程另加1,130美元，早晚托管另计。',
        'For five days a week, the full day costs $7,590 more per year. The Spanish bilingual option adds $1,130. Before- and after-school care costs extra.',
      ],
      sourceIds: ['fees'],
      evidence: [],
    },
    {
      id: 'care',
      title: [
        '可以提前到园或晚些接孩子吗？',
        'Can families drop off early or pick up later?',
      ],
      answer: [
        '园方称早晚托管为Discovery。最早07:30入园，下午可在16:15、17:00或17:30接孩子。',
        'Discovery is the school’s optional care programme. It starts at 07:30, with afternoon pickup at 16:15, 17:00 or 17:30.',
      ],
      sourceIds: ['program', 'extra', 'fees', 'pickup'],
      evidence: [
        {
          source: 'program',
          text: ['课程约12:10结束。', 'Half-day programme ends around 12:10.'],
        },
        {
          source: 'pickup',
          text: ['车队接送表列12:00。', 'Carline pickup is listed at noon.'],
        },
      ],
    },
    {
      id: 'settling',
      title: ['换教室前能先去看看吗？', 'Can children visit before the move?'],
      answer: [
        '从托班过渡到儿童之家的家庭可以在开学前一周走进新教室，认识老师和同伴。',
        'The transition guide describes a walk-through the week before classes resume so children can meet teachers and classmates.',
      ],
      sourceIds: ['entry'],
      evidence: [],
    },
    {
      id: 'family',
      title: ['在家怎样衔接？', 'What can families do at home?'],
      answer: [
        '学校建议邀请孩子摆餐桌、参与做饭，给孩子时间练习自己穿衣。',
        'The school suggests setting the table together, cooking and allowing extra time for independent dressing.',
      ],
      sourceIds: ['entry'],
      evidence: [],
    },
  ],
  hours: [
    {
      label: ['半日 · 约', 'Half · approx.'],
      days: ['周一至五', 'Mon–Fri'],
      start: '08:10',
      end: '12:10',
      sourceIds: ['program'],
      kind: 'regular',
    },
    {
      label: ['全日 · 约', 'Full · approx.'],
      days: ['周一至五', 'Mon–Fri'],
      start: '08:10',
      end: '14:40',
      sourceIds: ['program'],
      kind: 'regular',
    },
    {
      label: ['早托', 'Before school'],
      days: ['另选', 'Optional'],
      start: '07:30',
      end: '08:10',
      sourceIds: ['extra', 'program'],
      kind: 'extended',
    },
    {
      label: ['最晚接送', 'Latest pickup'],
      days: ['另选', 'Optional'],
      start: '14:40',
      end: '17:30',
      sourceIds: ['extra', 'program'],
      kind: 'extended',
    },
  ],
  hoursSources: ['program', 'extra', 'pickup', 'fees'],
  feeColumns: [['2026–27学年年费', '2026–27 annual fee']],
  fees: [
    {
      label: ['半日班，每周五天', 'Half day, five days a week'],
      value: 18490,
      period: '2026–27',
      unit: 'year',
      sourceIds: ['fees'],
      currency: 'USD',
      comparison: null,
      comparisonStatus: 'not-applicable',
    },
    {
      label: ['全日班，每周五天', 'Full day, five days a week'],
      value: 26080,
      period: '2026–27',
      unit: 'year',
      sourceIds: ['fees'],
      currency: 'USD',
      comparison: null,
      comparisonStatus: 'not-applicable',
    },
  ],
  takeaways: [
    [
      '给孩子留出完成最后一步的时间。',
      'Leave time for a child to finish the last step independently.',
    ],
    [
      '用可以拿起来比较的材料引入数量。',
      'Introduce a quantity with objects children can lift and compare.',
    ],
    [
      '在接送通知里把课程结束和接车时间分别写清。',
      'List classroom dismissal and pickup separately in family notices.',
    ],
  ],
  policySources: ['fees', 'program'],
  related: [
    {
      to: '/japan/centres/ochanomizu-kindergarten',
      label: [
        '日本 · 御茶水女子大学附属幼稚园',
        'Ochanomizu University Kindergarten, Japan',
      ],
    },
    {
      to: '/united-states/regions/maryland',
      label: ['马里兰州数据', 'Maryland data'],
    },
    {
      to: '/united-states/sector',
      label: ['美国政策解读', 'US policy guide'],
    },
  ],
  sources: {
    workspace: {
      title: ['儿童之家教室照片', 'Children’s House classroom photograph'],
      url: 'https://greenspringmontessori.org/wp-content/uploads/2026/09/CH-Classroom-scaled.jpg',
      checkedAt: '2026-12-15',
    },
    program: {
      title: ['儿童之家课程', 'Children’s House programme'],
      url: 'https://greenspringmontessori.org/programs/primary-program/',
      checkedAt: '2026-12-14',
    },
    school: {
      title: ['学校介绍', 'About Greenspring'],
      url: 'https://greenspringmontessori.org/discover/',
      checkedAt: '2026-12-14',
    },
    visit: {
      title: ['参观与入学年龄', 'Visit and entry ages'],
      url: 'https://greenspringmontessori.org/visit/',
      checkedAt: '2026-12-14',
    },
    apply: {
      title: ['幼儿部招生', 'Early childhood admissions'],
      url: 'https://greenspringmontessori.org/admissions/early-childhood-admission/',
      checkedAt: '2026-12-14',
    },
    fees: {
      title: ['2026–27年费用', '2026–27 tuition and care fees'],
      url: 'https://greenspringmontessori.org/admissions/affording-greenspring/',
      checkedAt: '2026-12-14',
    },
    extra: {
      title: ['早晚托管计划', 'Discovery before and after school'],
      url: 'https://greenspringmontessori.org/programs/before-and-after-school-discovery/',
      checkedAt: '2026-12-14',
    },
    pickup: {
      title: ['接送时间表', 'Carline pickup schedule'],
      url: 'https://greenspringmontessori.org/back-to-school-information/carline-information/',
      checkedAt: '2026-12-14',
    },
    math: {
      title: ['蒙台梭利数学材料', 'Maths with Montessori materials'],
      url: 'https://greenspringmontessori.org/how-do-montessori-materials-spark-a-love-of-mathematics/',
      checkedAt: '2026-12-14',
    },
    entry: {
      title: ['从托班到儿童之家', 'Moving from Toddlers to Children’s House'],
      url: 'https://greenspringmontessori.org/transitioning-from-the-toddler-community-to-the-childrens-house/',
      checkedAt: '2026-12-14',
    },
  },
  gallery: ['room', 'beads', 'bread', 'garden', 'care'],
  publicGallery: ['room', 'beads', 'bread', 'garden', 'care'],
  previewFolder: 'greenspring-preview.local',
  media: {
    room: {
      caption: ['儿童之家教室', 'Inside a Children’s House classroom'],
      fallback: 'greenspring-room',
      source: 'program',
      checkedAt: '2026-12-14',
      rights: 'review-only',
      original: 'https://greenspringmontessori.org/programs/primary-program/',
      file: 'greenspring-1.jpg',
    },
    beads: {
      caption: ['用金色串珠探索数学', 'Exploring maths with golden beads'],
      fallback: 'greenspring-beads',
      source: 'program',
      checkedAt: '2026-12-14',
      rights: 'review-only',
      original: 'https://greenspringmontessori.org/programs/primary-program/',
      file: 'greenspring-2.jpg',
    },
    bread: {
      caption: ['日常生活中的面包制作', 'Baking bread'],
      fallback: 'greenspring-bread',
      source: 'program',
      checkedAt: '2026-12-14',
      rights: 'original-diagram',
    },
    garden: {
      caption: ['菜园里的植物', 'Vegetable garden'],
      fallback: 'greenspring-garden',
      source: 'program',
      checkedAt: '2026-12-14',
      rights: 'original-diagram',
    },
    care: {
      caption: ['托管时段的阅读和美术', 'Books and art during Discovery'],
      fallback: 'greenspring-care',
      source: 'extra',
      checkedAt: '2026-12-14',
      rights: 'original-diagram',
    },
  },
  introLabel: ['蒙台梭利混龄学前班', 'Mixed-age Montessori preschool'],
  lead: [
    '儿童之家是本校的混龄学前班。孩子学做面包、用串珠学数数，也会照顾教室里的植物。',
    'Children’s House is the school’s mixed-age preschool programme. Children bake bread, explore numbers with beads and care for classroom plants.',
  ],
  location: ['美国 · 马里兰州', 'Lutherville-Timonium, Maryland · USA'],
  institutionType: [
    '私立蒙台梭利学校的儿童之家',
    'Children’s House at a private Montessori school',
  ],
  operator: ['绿泉蒙台梭利学校', 'Greenspring Montessori School'],
  address: [
    '马里兰州卢瑟维尔蒂莫尼姆托尼大道10807号',
    '10807 Tony Drive, Lutherville-Timonium, MD 21093',
  ],
  hoursNote: [
    '可另选早晚托管，早上07:30开始，下午可在16:15、17:00或17:30接孩子。',
    'Optional care starts at 07:30. Afternoon pickup options are 16:15, 17:00 and 17:30.',
  ],
  scheduleNote: [
    '课程页列出的半日班结束时间约为12:10，接送表列出的时间是12:00。全日班两份资料均列14:40。',
    'The programme page gives about 12:10 for the half day, while the pickup guide says 12:00. Both list 14:40 for the full day.',
  ],
  policyNote: [
    '儿童之家是学校中的一个学段。托班、小学和课后项目的费用与时间各不相同。',
    'Children’s House is one programme within a larger school. Toddler, elementary and after-school fees follow their own schedules.',
  ],
  limitations: [
    '活动来自课程说明。具体班额、排班和半日接送时间仍需向学校确认。',
    'The activities come from programme descriptions. Verify current group size, staffing and half-day pickup with the school.',
  ],
  comparePrompt: [
    '比较两所园的入园过渡安排',
    'Compare how schools welcome newcomers',
  ],
  detailsIntro: [
    '综合学校课程、招生、接送和收费资料。',
    'These answers bring together the school’s programme, admissions, pickup and fee information.',
  ],
}
