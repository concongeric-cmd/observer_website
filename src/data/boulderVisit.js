export const boulderVisit = {
  schoolId: 'boulder-journey-school',
  variant: 'boulder',
  nameLines: ['Boulder', 'Journey School'],
  checkedAt: '2026-12-14',
  factsSources: ['home', 'rooms', 'tour', 'rates'],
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
      label: ['跟班看一天', 'A day at Boulder'],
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
      title: ['教室门外也能做实验', 'Experiments beyond the classroom'],
      intro: [
        '从走廊到海水缸，看看孩子带着问题能去哪里。',
        'Follow a question down the hallway, into a studio or over to a saltwater tank.',
      ],
    },
    {
      title: [
        '全日班多出的时间用来做什么？',
        'What happens before and after class?',
      ],
      intro: [
        '三至四岁班的核心课程为09:00至13:00。全日班的孩子可以提前到园，午后休息或继续上午的活动。',
        'For three- and four-year-olds, class runs from 09:00 to 13:00. Children on the full-day plan arrive earlier and can rest or continue a project in the afternoon.',
      ],
    },
    {
      title: ['一个问题能走多远？', 'Where can a question lead?'],
      intro: [
        '从斜坡、材料和水族箱观察孩子怎样试验和回顾。',
        'Look at the tools children use to test an idea, change it and return to it.',
      ],
    },
  ],
  session: {
    name: ['三至四岁学前班，全天', 'Full-day preschool, ages 3–4'],
    days: ['周一至周五', 'Monday to Friday'],
    start: '08:00',
    end: '16:00',
    focus: ['全日班的时间安排', 'How the day fits together'],
    note: [
      '园方公布了三个时段。各班自行安排项目、户外活动和用餐的具体时间。',
      'The school lists three parts of the day. Each class decides when to work on projects, go outside and eat.',
    ],
    sourceIds: ['rooms', 'rates'],
    bands: [
      {
        label: ['全日在园时间', 'Full day at school'],
        start: '08:00',
        end: '16:00',
      },
      {
        label: ['其中的课堂时间', 'Class time within the day'],
        start: '09:00',
        end: '13:00',
      },
    ],
    bandNote: [
      '全日班共8小时，其中4小时是课堂时间。课前1小时，课后3小时。',
      'The eight-hour day includes four hours of class, one hour before class and three hours afterwards.',
    ],
    period: ['2026–27学年', '2026–27 school year'],
    lunchDays: [],
  },
  places: [
    {
      id: 'ramp',
      media: 'ramp',
      title: ['走廊', 'The hallway'],
      description: [
        '孩子、家长和老师一起布置走廊，在这里试一试坡度和表面材质怎样影响速度。',
        'Children, families and teachers helped design spaces to explore how slopes and surfaces affect speed.',
      ],
      sourceIds: ['tour'],
      sceneId: 'slope',
    },
    {
      id: 'shelf',
      media: 'shelf',
      title: ['材料室', 'Materials room'],
      description: [
        '孩子和老师一起挑选活动需要的材料，用完再把剩余的材料放回原处。',
        'Children choose supplies with a teacher and return leftover materials when they finish.',
      ],
      sourceIds: ['tour'],
      sceneId: 'shop',
    },
    {
      id: 'light',
      media: 'light',
      title: ['工作室', 'Studios'],
      description: [
        '每班有小工作室，也能使用共用大工作室。树枝等天然材料、回收物、颜料和陶土可以放在一起探索。',
        'Each classroom has a small studio alongside the larger shared one. Found and recycled items sit alongside paint, clay and paper.',
      ],
      sourceIds: ['tour', 'home'],
      sceneId: null,
    },
    {
      id: 'tank',
      media: 'tank',
      title: ['静思室', 'Reflection room'],
      description: [
        '海水缸旁陈列了长期探索水下环境的记录。',
        'A saltwater tank shares the room with records of a long investigation into underwater life.',
      ],
      sourceIds: ['tour'],
      sceneId: 'ocean',
    },
  ],
  schedule: [
    {
      id: 'shelf-1',
      start: '08:00',
      end: '09:00',
      media: 'shelf',
      title: ['准备一天', 'Getting ready'],
      description: [
        '浇水、喂养小动物、选书或整理材料，等同伴陆续到来。',
        'Early arrivals might water plants, feed pets, collect books or sort materials while friends arrive.',
      ],
      sourceIds: ['rooms', 'tour'],
      sceneId: 'shop',
    },
    {
      id: 'tools-2',
      start: '09:00',
      end: '13:00',
      media: 'tools',
      title: ['商量和探索', 'Meetings and projects'],
      description: [
        '孩子一起做计划、试验想法、吃午餐，还会去户外或工作室活动。',
        'Children make plans, test ideas, share lunch and explore outdoors or in the studios.',
      ],
      sourceIds: ['rooms', 'tour'],
      sceneId: 'slope',
    },
    {
      id: 'tank-3',
      start: '13:00',
      end: '16:00',
      media: 'tank',
      title: ['休息或继续上午的活动', 'Rest or continue a project'],
      description: [
        '可以睡觉、安静休息，也可以继续早上的项目，回顾一天。',
        'Children can nap, rest, return to a morning project or reflect on the day.',
      ],
      sourceIds: ['rooms', 'tour'],
      sceneId: 'ocean',
    },
  ],
  scenes: [
    {
      id: 'slope',
      media: 'ramp',
      label: ['斜坡', 'Slopes'],
      title: ['换个表面，还会一样快吗？', 'What changes the speed?'],
      children: [
        '孩子在走廊用材料探索坡度、质地和速度之间的关系。',
        'Children can investigate how a change in slope or texture affects movement.',
      ],
      teachers: [
        '老师和家长、孩子一起设计走廊，让想法有地方可以测试。',
        'Educators worked with families and children to make room for testing ideas in a shared passage.',
      ],
      environment: [
        '一段斜面能让速度的变化看得见。',
        'A slope makes differences in motion visible.',
      ],
      question: [
        '怎样看出孩子只改变了坡度，而没有换材料？',
        'How can you tell whether a child changed the slope while keeping the surface the same?',
      ],
      note: [
        '依据校园导览。插画展示原理，器材形状仅作示意。',
        'The tour describes the investigation. The ramp illustrates the idea.',
      ],
      sourceIds: ['tour', 'ideas'],
      status: 'school-reported',
    },
    {
      id: 'shop',
      media: 'shelf',
      label: ['挑材料', 'Materials'],
      title: ['谁来挑下一种材料？', 'Who chooses the next material?'],
      children: [
        '孩子带着老师找合适的东西，用完再归还。',
        'Children bring an adult along to choose supplies and return what they no longer need.',
      ],
      teachers: [
        '老师陪同挑选，园方强调认真倾听孩子的想法。',
        'Teachers accompany the search. The school encourages adults to take children’s theories seriously.',
      ],
      environment: [
        '材料室与班内工作室相连的是反复借还的过程。',
        'A shared supply room lets a project change without every classroom keeping every material.',
      ],
      question: [
        '孩子带回来的是哪一种意想不到的材料？',
        'What did a child bring back that surprised the teacher?',
      ],
      note: [
        '园方对材料室日常用途的介绍。',
        'Based on the school’s description of its materials room.',
      ],
      sourceIds: ['tour', 'ideas'],
      status: 'school-reported',
    },
    {
      id: 'ocean',
      media: 'tank',
      label: ['海水缸', 'Aquarium'],
      title: ['今天看到的和上次一样吗？', 'What looks different today?'],
      children: [
        '孩子观察海水缸，再对照以前的项目记录，看看有哪些变化。',
        'Children look into the saltwater tank and compare what they see with earlier project records.',
      ],
      teachers: [
        '园方把回顾项目记录列为课堂活动之一。',
        'Teachers make revisiting project records part of class time.',
      ],
      environment: [
        '观察对象和旧记录放在同一间安静的屋子里。',
        'The tank and earlier records share a quiet space where visitors can compare them.',
      ],
      question: [
        '哪张旧记录让孩子又回到水缸旁？',
        'Which earlier observation brings a child back to the tank?',
      ],
      note: [
        '学校还记录了另一个项目，孩子们试着从宠物鱼迪格姆的视角观察外面的世界。',
        'The school also describes a separate project about Diggum, a pet fish, and how the world might look from inside the bowl.',
      ],
      sourceIds: ['tour', 'rooms', 'tech'],
      status: 'school-reported',
    },
  ],
  questions: [
    {
      id: 'admissions',
      title: ['申请前先做什么？', 'What comes before applying?'],
      answer: [
        '园方请家庭先预约参观。婴儿入园起始周龄在两个页面上不同，请先确认。',
        'The school asks families to visit before applying. Confirm infant eligibility because the two school pages differ.',
      ],
      sourceIds: ['apply', 'rooms', 'home'],
      evidence: [
        {
          source: 'home',
          text: [
            '首页写8周至5岁。',
            'The homepage lists eight weeks as the minimum age.',
          ],
        },
        {
          source: 'rooms',
          text: [
            '班级说明写6周至5岁。',
            'The classroom guide lists six weeks.',
          ],
        },
      ],
    },
    {
      id: 'size',
      title: ['每班有多少孩子？', 'How many children are in each group?'],
      answer: [
        '三至四岁班列有12名孩子。四至五岁学前预备班另列15至27名孩子和2至4名教师。',
        'The three- to four-year-old group lists 12 children. The separate Pre-K programme for ages four to five lists 15 to 27 children with two to four teachers.',
      ],
      sourceIds: ['rooms'],
      evidence: [],
    },
    {
      id: 'staff',
      title: [
        '三至四岁班有几名老师？',
        'Who teaches the three- to four-year-olds?',
      ],
      answer: [
        '大龄学前班列出12名孩子和2名老师。指导教师也会与家庭共同工作。',
        'Older Preschool lists two teachers with twelve children. Mentor teachers also build relationships with families.',
      ],
      sourceIds: ['rooms'],
      evidence: [],
    },
    {
      id: 'fees',
      title: [
        '每周上五天的学费是多少？',
        'What is the tuition for five days a week?',
      ],
      answer: [
        '比较学前班十个月和十二个月的总额。新家庭另交1,200美元注册与材料费，在读家庭每年400美元。',
        'Compare preschool totals for ten and twelve months. Registration and materials add $1,200 for new families or $400 annually for returning families.',
      ],
      sourceIds: ['rates', 'aid'],
      evidence: [],
    },
    {
      id: 'care',
      title: ['能临时加时吗？', 'Can families add hours?'],
      answer: [
        '有空位时可提前登记，每小时16美元，临时每小时20美元。完整全日套餐已经包括相应时段。',
        'Subject to space, extra hours cost $16 when reserved or $20 for drop-in use. A full-day contract already covers its scheduled hours.',
      ],
      sourceIds: ['rates', 'rooms'],
      evidence: [],
    },
    {
      id: 'settling',
      title: ['早到的孩子可以做什么？', 'How can a child ease into the day?'],
      answer: [
        '照料植物、整理材料和选书都是园方列举的例子。具体新生过渡期需面谈。',
        'Watering plants, sorting supplies or choosing a book are published possibilities. Ask about an individual settling-in plan.',
      ],
      sourceIds: ['rooms'],
      evidence: [],
    },
    {
      id: 'family',
      title: ['家庭怎样参与？', 'Where do families contribute?'],
      answer: [
        '家长参与走廊设计，也会在课堂时段与老师和孩子交流。',
        'Families helped design the hallways. The daily rhythm also makes room to share ideas with children and teachers.',
      ],
      sourceIds: ['tour', 'rooms'],
      evidence: [],
    },
  ],
  hours: [
    {
      label: ['课堂', 'Class'],
      days: ['上课日', 'Enrolled days'],
      start: '09:00',
      end: '13:00',
      sourceIds: ['rooms'],
      kind: 'regular',
    },
    {
      label: ['早间活动', 'Morning'],
      days: ['按合同', 'As agreed with the school'],
      start: '08:00',
      end: '09:00',
      sourceIds: ['rates', 'rooms'],
      kind: 'extended',
    },
    {
      label: ['午后活动', 'Afternoon'],
      days: ['按合同', 'As agreed with the school'],
      start: '13:00',
      end: '16:00',
      sourceIds: ['rates', 'rooms'],
      kind: 'extended',
    },
  ],
  hoursSources: ['rooms', 'rates'],
  feeColumns: [
    ['2026–27学年，10个月总额', '2026–27, 10 months total'],
    ['2026–27学年，12个月总额', '2026–27, 12 months total'],
  ],
  fees: [
    {
      label: ['09:00–13:00', '09:00–13:00'],
      value: 19227,
      period: '2026–27',
      unit: 'total',
      sourceIds: ['rates'],
      currency: 'USD',
      comparison: {
        value: 23072,
        period: '2026–27',
      },
      comparisonStatus: 'listed',
    },
    {
      label: ['09:00–15:00', '09:00–15:00'],
      value: 24967,
      period: '2026–27',
      unit: 'total',
      sourceIds: ['rates'],
      currency: 'USD',
      comparison: {
        value: 29960,
        period: '2026–27',
      },
      comparisonStatus: 'listed',
    },
    {
      label: ['08:00–16:00', '08:00–16:00'],
      value: 30693,
      period: '2026–27',
      unit: 'total',
      sourceIds: ['rates'],
      currency: 'USD',
      comparison: {
        value: 36832,
        period: '2026–27',
      },
      comparisonStatus: 'listed',
    },
  ],
  takeaways: [
    [
      '在走廊留一处可重复试验的角落。',
      'Find a stretch of hallway where children could repeat a small investigation.',
    ],
    [
      '让孩子自己选一种材料，也安排归还的位置。',
      'Let children choose one material and decide where to return it.',
    ],
    [
      '把上次的记录放回观察对象旁边。',
      'Place an earlier observation beside the object children are studying.',
    ],
  ],
  policySources: ['rates'],
  related: [
    {
      to: '/japan/centres/wako-kindergarten',
      label: ['日本 · 和光幼稚园', 'Wako Kindergarten, Japan'],
    },
    {
      to: '/united-states/regions/colorado',
      label: ['科罗拉多州数据', 'Colorado data'],
    },
    {
      to: '/united-states/sector',
      label: ['美国政策解读', 'US policy guide'],
    },
  ],
  sources: {
    tech: {
      title: ['光影与科技探索', 'Light, projection and technology projects'],
      url: 'https://www.boulderjourneyschool.com/technology.html',
      checkedAt: '2026-12-15',
    },
    home: {
      title: ['园方概况', 'School overview'],
      url: 'https://www.boulderjourneyschool.com/',
      checkedAt: '2026-12-14',
    },
    rooms: {
      title: ['班级与作息', 'Classrooms and daily rhythm'],
      url: 'https://www.boulderjourneyschool.com/organization.html',
      checkedAt: '2026-12-14',
    },
    tour: {
      title: ['校园导览', 'Virtual campus tour'],
      url: 'https://www.boulderjourneyschool.com/virtual-tour.html',
      checkedAt: '2026-12-14',
    },
    ideas: {
      title: ['园方理念与照片', 'School philosophy and photos'],
      url: 'https://www.boulderjourneyschool.com/philosophy.html',
      checkedAt: '2026-12-14',
    },
    apply: {
      title: ['家庭参观', 'Family tours'],
      url: 'https://www.boulderjourneyschool.com/schedule-a-tour.html',
      checkedAt: '2026-12-14',
    },
    rates: {
      title: ['2026–27课程费用表', '2026–27 fee schedule · PDF'],
      url: 'https://www.boulderjourneyschool.com/uploads/1/5/5/2/15528746/2026-2027_class_offerings_and_tuition_rates.pdf',
      checkedAt: '2026-12-14',
    },
    aid: {
      title: ['学费与资助', 'Tuition and assistance'],
      url: 'https://www.boulderjourneyschool.com/tuition-and-rates.html',
      checkedAt: '2026-12-14',
    },
  },
  gallery: ['light', 'tools', 'ramp', 'tank', 'shelf'],
  publicGallery: ['light', 'tools', 'ramp', 'tank', 'shelf'],
  previewFolder: 'boulder-preview.local',
  media: {
    light: {
      caption: ['在灯光桌旁合作', 'Working together at a light table'],
      fallback: 'boulder-light',
      source: 'ideas',
      checkedAt: '2026-12-14',
      rights: 'review-only',
      original: 'https://www.boulderjourneyschool.com/philosophy.html',
      file: 'boulder-2.jpg',
    },
    tools: {
      caption: ['一起看工具', 'Looking at tools together'],
      fallback: 'boulder-tools',
      source: 'ideas',
      checkedAt: '2026-12-14',
      rights: 'review-only',
      original: 'https://www.boulderjourneyschool.com/philosophy.html',
      file: 'boulder-1.jpg',
    },
    ramp: {
      caption: ['滚动物体的斜坡', 'Exploring slopes and speed'],
      fallback: 'boulder-ramp',
      source: 'tour',
      checkedAt: '2026-12-14',
      rights: 'original-diagram',
    },
    tank: {
      caption: ['静思室里的海水缸', 'The saltwater tank'],
      fallback: 'boulder-tank',
      source: 'tour',
      checkedAt: '2026-12-14',
      rights: 'original-diagram',
    },
    shelf: {
      caption: ['材料室的开放材料', 'Materials to borrow and return'],
      fallback: 'boulder-shelf',
      source: 'tour',
      checkedAt: '2026-12-14',
      rights: 'original-diagram',
    },
  },
  introLabel: ['受瑞吉欧启发的私立学校', 'Reggio-inspired private school'],
  lead: [
    '孩子在走廊里测试斜坡，在材料室挑选零件，还会回到水族箱前观察鱼儿。',
    'Children test ramps in the hallway, choose supplies in the materials room and return to the aquarium to see what has changed.',
  ],
  location: ['美国 · 科罗拉多州博尔德', 'Boulder, Colorado · USA'],
  institutionType: ['私立幼儿学校', 'Private early childhood school'],
  operator: ['博尔德旅程学校', 'Boulder Journey School, Inc.'],
  address: [
    '科罗拉多州博尔德市雅茅斯大道1919号',
    '1919 Yarmouth Avenue, Boulder, CO 80304',
  ],
  hoursNote: [
    '实际在园时间以报名合同为准。临时增加时数须有空位。',
    'The family’s agreement sets attendance hours. Extra hours depend on availability.',
  ],
  scheduleNote: [
    '下方以每周五天的全日班为例，08:00至16:00已经包含早间和午后活动。',
    'The five-day plan shown here already includes morning and afternoon activities from 08:00 to 16:00.',
  ],
  policyNote: [
    '这里比较普通学前班。园方另列预备班费用和州资助，不能直接套用。',
    'These prices cover preschool. The school lists Pre-K and state contributions separately.',
  ],
  limitations: [
    '图示时段是园方提供的整体节奏。不同班级的具体项目和出勤人数可能不同。',
    'The schedule shows broad time blocks. Projects and attendance vary by classroom.',
  ],
  comparePrompt: [
    '比较走廊和户外怎样支持探索',
    'Compare investigations in shared spaces',
  ],
  detailsIntro: [
    '依据班级指南、校园导览和年度费表整理。',
    'Answers draw on classroom descriptions, the campus tour and the annual fee sheet.',
  ],
}
