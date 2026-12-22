// Bilingual text pairs use [Chinese, English]. See docs/school-visits.md.
export const bingVisit = {
  schoolId: 'bing-nursery-school',
  variant: 'bing',
  nameLines: ['Bing', 'Nursery School'],
  introLabel: [
    '斯坦福大学附属研究幼儿园',
    'Stanford University’s teaching and research preschool',
  ],
  lead: [
    '从沙地里的小厨房到接孩子时的故事会，看看老师怎样在半日班里给孩子留出自主游戏的时间。',
    'A sand kitchen, a song on the patio and a story before home. Follow a morning built around children’s choices.',
  ],
  location: ['美国 · 加州斯坦福', 'Stanford, California · USA'],
  institutionType: [
    '大学附属实验幼儿学校',
    'University laboratory nursery school',
  ],
  operator: [
    '斯坦福大学人文与科学学院',
    'Stanford University, School of Humanities and Sciences',
  ],
  address: [
    '美国加州斯坦福市埃斯孔迪多路850号，邮编94305',
    '850 Escondido Road, Stanford, CA 94305',
  ],
  checkedAt: '2026-12-14',
  factsSources: ['home', 'overview', 'tuition', 'faq'],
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
      label: ['跟班看一天', 'A day at Bing'],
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
      title: ['孩子可以在哪里玩？', 'Where can children play?'],
      intro: [
        '从游戏屋到沙地，孩子可以自己选地方，也能在游戏中换材料。',
        'Explore the playhouse, sand yard and patio. See how children choose where to play and what to use.',
      ],
    },
    {
      title: ['孩子到园就能开始游戏吗？', 'When can children start playing?'],
      intro: [
        '幼儿班上午班共三个半小时。孩子到园后就能选活动，不用等全班到齐。',
        'The morning Nursery session lasts three and a half hours. Children can start playing as soon as they arrive.',
      ],
    },
    {
      title: ['教师何时加入游戏？', 'When does a teacher join in?'],
      intro: [
        '跟着老师提出的问题、发出的音乐邀请和结束前的故事，看看孩子如何回应。',
        'Follow a question in the sand, an invitation to sing and the last story of the morning. Notice who decides what happens next.',
      ],
    },
  ],
  session: {
    name: ['幼儿班上午班，3至5岁', 'Morning Nursery, ages 3–5'],
    days: ['按报名的上课日', 'On the child’s enrolled weekdays'],
    start: '08:15',
    end: '11:45',
    focus: ['上午的前两小时', 'First two hours'],
    note: [
      '照片来自不同日期，展示上午班可能进行的活动。',
      'The photos show examples from different days.',
    ],
    sourceIds: ['tuition', 'faq'],
    bands: [
      {
        label: ['陆续到园', 'Arrival window'],
        start: '08:15',
        end: '08:45',
      },
      {
        label: ['室内外自主游戏', 'Indoor and outdoor play'],
        start: '08:15',
        end: '10:15',
      },
    ],
    bandNote: [
      '入园的半小时包含在两小时的游戏时间内。08:45到园的孩子在点心前还有90分钟游戏时间。',
      'The arrival window is part of playtime. Children who arrive at 08:45 have 90 minutes to play before snack.',
    ],
    period: ['2026–27学年', '2026–27 school year'],
    lunchDays: [],
  },
  places: [
    {
      id: 'arrival',
      media: 'arrival',
      title: ['校门口', 'The entrance'],
      description: [
        '孩子领取名牌，把带来的水果、蔬菜或奶酪放入篮子，收好随身物品后洗手。',
        'A teacher greets each child. Name tags, a shared food basket and individual cubbies give arrivals a familiar order before handwashing.',
      ],
      sourceIds: ['faq'],
      sceneId: null,
    },
    {
      id: 'room',
      media: 'room',
      title: ['角色游戏区', 'The playhouse'],
      description: [
        '孩子可以一起做一顿想象中的饭。留意日常物件如何变成分工合作的道具。',
        'Two children can make an imaginary meal together. Look at the everyday objects they can turn into props for a shared story.',
      ],
      sourceIds: ['home', 'overview'],
      sceneId: null,
    },
    {
      id: 'sand',
      media: 'sandplay',
      title: ['沙地', 'The sand yard'],
      description: [
        '每班有约半英亩的户外场地。沙地里可移动的桶、铲子和容器让孩子可以边搭建边改变计划。',
        'Bing describes about half an acre of grounds per class. In the sand, buckets, shovels and bowls can change jobs as a game develops.',
      ],
      sourceIds: ['faq', 'sand', 'yard'],
      sceneId: 'sand',
    },
    {
      id: 'patio',
      media: 'musicTime',
      title: ['户外音乐区', 'The patio'],
      description: [
        '点心后，老师邀请孩子到露台唱歌和律动。孩子也可继续原来的室内外活动。',
        'After snack, teachers invite children to the patio for music and movement. The indoor and outdoor activities remain available.',
      ],
      sourceIds: ['music', 'faq'],
      sceneId: 'music',
    },
  ],
  schedule: [
    {
      id: 'arrival',
      start: '08:15',
      end: '08:45',
      media: 'arrival',
      title: ['陆续入园', 'Gradual arrival'],
      description: [
        '老师迎接孩子。孩子领取名牌、放好东西、洗手。早到的孩子可以先开始玩。',
        'A teacher welcomes arrivals. Children collect a name tag, put belongings away and wash their hands. Early arrivals can start playing.',
      ],
      sceneId: null,
      sourceIds: ['faq'],
    },
    {
      id: 'choice',
      start: '08:15',
      end: '10:15',
      media: 'sandplay',
      title: ['室内外自主游戏', 'Indoor and outdoor play'],
      description: [
        '孩子可选积木、黏土、画画、木工、玩沙或玩水。这个时段和入园时间同时开始。',
        'Play starts during drop-off. Children can build with blocks, work with clay or wood, paint, or play with sand and water.',
      ],
      sceneId: 'sand',
      sourceIds: ['faq'],
    },
    {
      id: 'snack',
      start: '10:15',
      end: '10:45',
      media: 'snack',
      title: ['点心和交谈', 'Snack & conversation'],
      description: [
        '洗手后孩子分小组吃点心、聊天。水果、蔬菜、奶酪和米饼都是园方列举的食物。',
        'After handwashing, children sit in small groups to talk over a snack. The menu can include fruit, vegetables, cheese or rice cakes.',
      ],
      sceneId: null,
      sourceIds: ['faq'],
    },
    {
      id: 'music',
      start: '10:45',
      end: '11:15',
      media: 'musicTime',
      title: ['音乐或继续游戏', 'Music or more play'],
      description: [
        '孩子可以去露台参加老师带领的音乐律动，也可以留在原来的游戏中。',
        'Children can join music and movement on the patio or stay with the activity they have already started.',
      ],
      sceneId: 'music',
      sourceIds: ['faq', 'music'],
    },
    {
      id: 'story',
      start: '11:15',
      end: '11:30',
      media: 'story',
      title: ['故事会', 'Closing story'],
      description: [
        '歌曲、手指游戏和故事让大家聚在一起。接孩子的家长或照护人也可以加入。',
        'Songs and finger games lead into a story. Adults arriving for pickup are invited to sit with the children.',
      ],
      sceneId: 'story',
      sourceIds: ['faq'],
    },
    {
      id: 'pickup',
      start: '11:30',
      end: '11:45',
      media: 'arrival',
      title: ['陆续离园', 'Gradual departure'],
      description: [
        '老师在交接时向家长简短介绍孩子的情况。签约午餐托管的孩子在11:45后继续留园。',
        'Teachers share a short update with each caregiver. A separate lunch-care contract can extend the morning beyond 11:45.',
      ],
      sceneId: null,
      sourceIds: ['faq', 'tuition'],
    },
  ],
  scenes: [
    {
      id: 'sand',
      media: 'sandplay',
      label: ['沙地', 'Sand play'],
      title: ['沙厨房里的提问', 'Who is the cake for?'],
      children: [
        '两位孩子把装满沙的碗一起抬到游戏屋。回到沙地，她们继续做蛋糕。',
        'Two children lift a heavy bowl of sand together and deliver it to their pretend shop. Back in the sand, they start cooking again.',
      ],
      teachers: [
        '同伴扮作马跑来时，老师问小厨师们愿不愿意给马分点吃的。孩子说食物是留给人的，继续自己的故事。',
        'As classmates gallop over pretending to be horses, a teacher asks whether the cooks might feed them. The cooks decide the food is for people and keep playing.',
      ],
      environment: [
        '装满沙的碗需要两人合力。沙地和游戏屋之间的路变成了送货路线。',
        'The weight of the bowl makes carrying it a shared job. The short trip to the playhouse becomes a delivery route.',
      ],
      question: [
        '孩子没有采纳老师的提议时，老师怎样跟随孩子的想法？',
        'What does the teacher do when the children take the story in another direction?',
      ],
      note: [
        '情节来自2014年教师记录，配图展示同类游戏。',
        'A teacher documented this exchange in 2014. The image illustrates similar play.',
      ],
      sourceIds: ['sand', 'yard'],
      status: 'school-reported',
    },
    {
      id: 'music',
      media: 'musicTime',
      label: ['音乐', 'Music'],
      title: ['加入一首歌，或继续玩', 'Join a song or keep playing'],
      children: [
        '有的孩子参加集体音乐活动，有的继续游戏。园方还记录了孩子在游戏里用锅和桶打节奏。',
        'Some children join music time while others keep playing. Bing also describes children tapping out rhythms on pots and buckets during play.',
      ],
      teachers: [
        '老师邀请孩子到露台，带领大家一起唱歌和律动。孩子也能带来自己的旋律和想法。',
        'A teacher invites the group to the patio and leads a shared activity. Children can bring their own tunes and ideas into the music.',
      ],
      environment: [
        '音乐区与其他活动同时开放。孩子可以听见音乐，再决定要不要加入。',
        'Keeping other activities open lets a child listen before deciding whether to join.',
      ],
      question: [
        '当孩子选择继续原来的活动时，教师如何保持联系？',
        'How do staff stay connected with children who choose to keep playing?',
      ],
      note: [
        '音乐活动的安排见作息表及园方音乐介绍。',
        'Bing describes this invitation in its schedule and music guide.',
      ],
      sourceIds: ['music', 'faq'],
      status: 'school-reported',
    },
    {
      id: 'story',
      media: 'story',
      label: ['故事', 'Story time'],
      title: ['接孩子的人也可以坐下来', 'A story to share before home'],
      children: [
        '孩子们唱歌、做手指游戏、听故事。来接孩子的家人也可以一起参加。',
        'Children sing, join finger games and listen to a story. A caregiver arriving early can join the group.',
      ],
      teachers: [
        '园方邀请家人参与故事会。接下来的分批离园时，教师向每个家庭简短介绍孩子的情况。',
        'Bing invites caregivers into the closing routine. During the pickup window that follows, teachers give families a brief update.',
      ],
      environment: [
        '故事会和离园各有15分钟，家长可以先参与活动，再接孩子回家。',
        'A 15-minute story period comes before a separate 15-minute departure window. Families have time to participate before leaving.',
      ],
      question: [
        '孩子还在搭建时，老师如何帮助他们停下来或保存作品？',
        'How do teachers help a child pause or save an unfinished project before the story?',
      ],
      note: [
        '作息依据园方问答。收纳方法仍待访谈。',
        'The FAQ lists the sequence. How the group puts materials away remains an interview question.',
      ],
      sourceIds: ['faq'],
      status: 'school-reported',
    },
  ],
  questions: [
    {
      id: 'admissions',
      title: ['如何申请幼儿班？', 'How do families apply?'],
      answer: [
        '全年可以申请，园方按班级组成和研究需求安排学位。网上申请55美元，纸质申请用现金或支票支付50美元。学年预留费800美元，不予退还，计入学费。',
        'Applications are accepted year-round. Placement considers classroom needs and research participation. The FAQ lists $55 online or $50 by cash or cheque with a paper form. An $800 non-refundable reservation payment counts toward annual tuition.',
      ],
      sourceIds: ['faq', 'tuition', 'overview'],
      evidence: [],
    },
    {
      id: 'size',
      title: ['每班究竟有多少孩子？', 'How many children share a room?'],
      answer: [
        '两份资料都写了36名幼儿，但一份按班级列示，另一份提到三个教室。园方需确认每间教室的实际人数。',
        'Both pages mention 36 children. One describes a class and the other mentions three rooms. Confirm how many children share each room before calculating a staffing ratio.',
      ],
      sourceIds: ['tuition', 'faq'],
      evidence: [
        {
          source: 'tuition',
          text: [
            '每班36名儿童，3至5岁混龄。',
            '36 children per mixed-age class, ages 3–5.',
          ],
        },
        {
          source: 'faq',
          text: [
            '三个教室有36名儿童，至少6名受薪员工。',
            '36 children in three rooms, with at least six paid staff.',
          ],
        },
      ],
    },
    {
      id: 'staff',
      title: ['谁在教室里工作？', 'Who works with the children?'],
      answer: [
        '园方问答提到至少6名受薪员工，另有斯坦福大学学生和研究人员参与。没有公布本班次的教师排班。',
        'The FAQ mentions at least six paid staff, as well as Stanford students and researchers. It does not give a teacher roster for this morning group.',
      ],
      sourceIds: ['faq', 'overview'],
      evidence: [],
      context: [
        '官网所列，2026年12月查阅 · 未标班次排班年份',
        'Published staffing description, checked Dec 2026. No year-specific roster supplied.',
      ],
    },
    {
      id: 'fees',
      title: ['2026–27学年的学费是多少？', 'How much is tuition for 2026–27?'],
      answer: [
        '以下为幼儿班学年学费，每周5天名额有限。符合条件的斯坦福雇员家庭和全日制学生家庭可享八折。录取后可申请按需助学金。',
        'These are Nursery fees for the academic year. Five-day places are limited. Eligible Stanford employees and full-time students receive a 20% reduction. Families may request need-based aid after admission.',
      ],
      sourceIds: ['tuition', 'overview'],
      evidence: [],
    },
    {
      id: 'care',
      title: [
        '可以同时上上午班和下午班吗？',
        'Can children attend both sessions?',
      ],
      answer: [
        '孩子只能选择一个半日班。可另签托管协议。上午班午餐托管到12:30，下午班放学后托管到17:00。',
        'Families choose one half-day session. A separate care agreement can extend the morning through 12:30 or the afternoon through 17:00.',
      ],
      sourceIds: ['tuition'],
      evidence: [],
    },
    {
      id: 'settling',
      title: ['新生如何适应？', 'How do children settle in?'],
      answer: [
        '幼儿班到园时有教师迎接和固定的整理流程。园方另有两岁班的亲子分离安排，不能直接用于3至5岁的幼儿班。',
        'A teacher greets each child and familiar arrival tasks follow. Bing describes an individual separation plan for the Two’s programme. The Nursery group’s first-week plan needs confirmation.',
      ],
      sourceIds: ['overview', 'faq'],
      evidence: [],
    },
    {
      id: 'family',
      title: [
        '家长怎样了解孩子的一天？',
        'How do families hear about the day?',
      ],
      answer: [
        '照护者可以加入结束前的故事会。分批离园时，教师会与来接孩子的人简短交流。',
        'Caregivers can sit in for the final story. The teacher shares a brief update at pickup.',
      ],
      sourceIds: ['faq'],
      evidence: [],
    },
    {
      id: 'research',
      title: ['孩子可以拒绝参与研究吗？', 'Can children decline a study?'],
      answer: [
        '学校希望家庭同意参与研究。研究经过斯坦福大学相关委员会和园方研究协调人审核。孩子可以接受或拒绝具体邀请。',
        'Bing expects family consent. Stanford’s review committee and Bing’s research coordinator review studies. A child can still say yes or no to a particular invitation.',
      ],
      sourceIds: ['faq', 'overview'],
      evidence: [],
    },
  ],
  hours: [
    {
      label: ['上午班', 'AM Nursery'],
      days: ['按上课日', 'Enrolled days'],
      start: '08:15',
      end: '11:45',
      kind: 'regular',
      sourceIds: ['tuition', 'faq'],
    },
    {
      label: ['下午班', 'PM Nursery'],
      days: ['按上课日', 'Enrolled days'],
      start: '12:45',
      end: '16:15',
      kind: 'regular',
      sourceIds: ['tuition', 'faq'],
    },
    {
      label: ['早间托管', 'Early care'],
      days: ['上午班', 'AM only'],
      start: '07:45',
      end: '08:15',
      kind: 'extended',
      sourceIds: ['tuition', 'faq'],
    },
    {
      label: ['午餐托管', 'Lunch care'],
      days: ['上午班', 'AM only'],
      start: '11:45',
      end: '12:30',
      kind: 'extended',
      sourceIds: ['tuition', 'faq'],
    },
    {
      label: ['放学后托管', 'Late care'],
      days: ['下午班', 'PM only'],
      start: '16:15',
      end: '17:00',
      kind: 'extended',
      sourceIds: ['tuition', 'faq'],
    },
  ],
  hoursNote: [
    '上午班可以另选早托或午餐托管，下午班可以另选放学后托管。托管需另签协议，作息表没有列出价格。',
    'Morning families can book early care or lunch care. Afternoon families can book care after class. These options require a separate agreement. The timetable does not list prices.',
  ],
  hoursSources: ['tuition', 'faq'],
  scheduleNote: [
    '幼儿班每天选上午班或下午班。两岁班另有作息。',
    'Families choose a morning or afternoon Nursery session. The programme for two-year-olds has its own hours.',
  ],
  feeColumns: [
    ['标准年费', 'Standard annual fee'],
    ['斯坦福优惠年费', 'Stanford discounted annual fee'],
  ],
  fees: [
    {
      label: ['每周2天 · 周二、四', '2 days · Tue, Thu'],
      period: '2026–27',
      currency: 'USD',
      unit: 'academic-year',
      sourceIds: ['tuition'],
      value: 10860,
      comparison: {
        value: 8688,
        period: '2026–27',
      },
      comparisonStatus: 'listed',
    },
    {
      label: ['每周3天 · 周一、三、五', '3 days · Mon, Wed, Fri'],
      period: '2026–27',
      currency: 'USD',
      unit: 'academic-year',
      sourceIds: ['tuition'],
      value: 14740,
      comparison: {
        value: 11792,
        period: '2026–27',
      },
      comparisonStatus: 'listed',
    },
    {
      label: ['每周5天 · 周一至五', '5 days · Mon–Fri'],
      period: '2026–27',
      currency: 'USD',
      unit: 'academic-year',
      sourceIds: ['tuition'],
      value: 25600,
      comparison: {
        value: 20480,
        period: '2026–27',
      },
      comparisonStatus: 'listed',
    },
  ],
  takeaways: [
    [
      '在一天的安排中，把入园与第一次游戏的时间画在同一条时间线上。最后到的孩子还能自由玩多久？',
      'Put arrival and the first play period on the same timeline. How much uninterrupted time does the last child to arrive get?',
    ],
    [
      '尝试在游戏进行时邀请孩子唱歌。观察哪些孩子继续玩，哪些会加入，又有哪些孩子把歌曲带回游戏。',
      'Invite children to sing while play continues. Notice who stays, who joins and who takes a song back into play.',
    ],
  ],
  policyNote: [
    '宾幼儿学校是大学实验园。学校要求家庭同意参与研究，具体活动由孩子选择是否参加。研究人员和大学生不应自动算作任课教师。',
    'At this university laboratory school, families are expected to consent to research. Each child can decline an invitation. Visiting researchers and students should not be counted as classroom teachers.',
  ],
  policySources: ['overview', 'faq'],
  limitations: [
    '本页仅介绍3至5岁幼儿班上午班。内容依据园方资料和老师发表的观察记录。研究资源、人员安排及实际出勤情况不能直接推广到其他学校。',
    'This visit covers one Nursery morning. It combines school publications with teachers’ accounts. Stanford’s research resources and staffing arrangements may differ from those in a community preschool.',
  ],
  related: [
    {
      to: '/japan/centres/fuji-kindergarten',
      label: ['日本 · 藤幼儿园', 'Fuji Kindergarten, Japan'],
    },
    {
      to: '/united-states/regions/california',
      label: ['加州幼教数据', 'California data'],
    },
    {
      to: '/united-states/sector',
      label: ['美国政策解读', 'US policy guide'],
    },
  ],
  comparePrompt: [
    '比较两所园如何支持自主选择',
    'Compare how each school supports choice',
  ],
  detailsIntro: [
    '以下回答来自园方公开资料。大学研究项目的参与规则见最后一问。',
    'These answers come from Bing’s published information. The last question explains how children take part in Stanford research.',
  ],
  sources: {
    home: {
      title: ['斯坦福宾幼儿学校', 'Bing at Stanford'],
      url: 'https://bingschool.stanford.edu/',
      checkedAt: '2026-12-14',
    },
    overview: {
      title: ['课程与研究职责', 'Programme overview'],
      url: 'https://bingschool.stanford.edu/childrens-programs/program-overview',
      checkedAt: '2026-12-14',
    },
    faq: {
      title: ['招生、作息与人员配置', 'Enrolment, schedule & staffing'],
      url: 'https://bingschool.stanford.edu/childrens-programs/program-overview/enrollment-faqs',
      checkedAt: '2026-12-14',
    },
    tuition: {
      title: ['2026–27学年课程和收费', '2026–27 programmes & tuition'],
      url: 'https://bingschool.stanford.edu/childrens-programs/program-offerings-tuition',
      checkedAt: '2026-12-14',
    },
    sandPhoto: {
      title: ['沙地里的探索 · 2024', 'Digging deep in the sand area · 2024'],
      url: 'https://bingschool.stanford.edu/news/digging-deep-importance-sand-area-play-east-am',
      checkedAt: '2026-12-15',
    },
    yard: {
      title: ['教师谈户外空间', 'Teachers on outdoor spaces'],
      url: 'https://bingschool.stanford.edu/news/examining-and-appreciating-our-outdoor-environments',
      checkedAt: '2026-12-14',
    },
    sand: {
      title: ['沙地游戏实录 · 2014', 'Sand play field notes · 2014'],
      url: 'https://bingschool.stanford.edu/news/why-sand-play-essential-young-children',
      checkedAt: '2026-12-14',
    },
    music: {
      title: ['音乐活动', 'Music at Bing'],
      url: 'https://bingschool.stanford.edu/childrens-programs/music-bing',
      checkedAt: '2026-12-14',
    },
  },
  gallery: ['yardview', 'stumps', 'room', 'musicTime', 'arrival'],
  publicGallery: ['yardview', 'room', 'sandplay', 'musicTime', 'story'],
  previewFolder: 'bing-preview.local',
  media: {
    yardview: {
      caption: ['草坪、树木和沙地', 'The grassy yard and sand area'],
      fallback: 'yard',
      original:
        'https://bingschool.stanford.edu/sites/bingschool/files/media/image/center_sand_0.jpg',
      file: 'yardview.jpg',
      source: 'home',
      rights: 'review-only',
      checkedAt: '2026-12-14',
    },
    arrival: {
      caption: ['宾幼儿学校入口', 'The entrance at Bing'],
      fallback: 'entrance',
      original:
        'https://bingschool.stanford.edu/sites/bingschool/files/media/image/img_1263_copy_0.jpeg',
      file: 'arrival.jpg',
      source: 'faq',
      rights: 'review-only',
      checkedAt: '2026-12-14',
    },
    room: {
      caption: ['孩子一起做想象中的饭', 'Making a pretend meal together'],
      fallback: 'kitchen',
      original:
        'https://bingschool.stanford.edu/sites/bingschool/files/media/image/epm.house-copy.jpeg',
      file: 'room.jpg',
      source: 'home',
      rights: 'review-only',
      checkedAt: '2026-12-14',
    },
    sandplay: {
      caption: ['在沙地里合作游戏', 'Working together in the sand'],
      fallback: 'sand',
      original:
        'https://bingschool.stanford.edu/sites/bingschool/files/media/image/11_sand_area_0.jpg',
      file: 'sand-area.jpg',
      source: 'sandPhoto',
      rights: 'review-only',
      checkedAt: '2026-12-15',
    },
    musicTime: {
      caption: ['老师和孩子一起弹唱', 'A teacher shares a ukulele song'],
      fallback: 'tune',
      original:
        'https://bingschool.stanford.edu/sites/bingschool/files/media/image/img_3651-copy.jpeg',
      file: 'musicTime.jpg',
      source: 'music',
      rights: 'review-only',
      checkedAt: '2026-12-14',
    },
    stumps: {
      caption: ['在树桩之间跳跃', 'Stepping between tree stumps'],
      fallback: 'yard',
      original:
        'https://bingschool.stanford.edu/sites/bingschool/files/media/image/img_1518_1_0.jpeg',
      file: 'stumps.jpg',
      source: 'overview',
      rights: 'review-only',
      checkedAt: '2026-12-14',
    },
    snack: {
      caption: ['点心和交谈示意图', 'Snack and conversation · illustration'],
      fallback: 'snack',
      original: null,
      file: null,
      source: 'faq',
      rights: 'original-diagram',
      checkedAt: '2026-12-14',
    },
    story: {
      caption: ['结束故事会示意图', 'Closing story · illustration'],
      fallback: 'story',
      original: null,
      file: null,
      source: 'faq',
      rights: 'original-diagram',
      checkedAt: '2026-12-14',
    },
  },
}
