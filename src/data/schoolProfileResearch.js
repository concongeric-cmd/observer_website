const japaneseSource = (title, url) => ({ title, url, language: '日本語 / Japanese' })
const englishSource = (title, url) => ({ title, url, language: 'English / 英文' })
const schedule = (time, zh, en, detailZh, detailEn) => ({
  time: [time, time], activity: [zh, en], details: [detailZh, detailEn],
})

const updates = {
  'fuji-kindergarten': {
    operations: {
      fees: [
        '2026年4月入园简章列出月保育费：4–5岁28,000日元、3岁29,000日元、满3岁34,000日元。补助、餐食、校车及延时照护另计。',
        'For April 2026 entry, published monthly base tuition was ¥28,000 for ages 4–5, ¥29,000 for the three-year-old class, and ¥34,000 for the just-turned-three intake. Subsidies, meals, bus service, and extended care are separate.',
      ],
    },
    sources: [japaneseSource('募集要項 / April 2026 admissions and fees', 'https://fujikids.jp/entry/entrance-requirements/')],
  },
  'ochanomizu-kindergarten': {
    campus: [[
      '大学校内的园舍与园庭', 'Kindergarten grounds on the university campus',
      '园方说明会资料展示了园舍、带顶走廊和户外园庭。校园地图标出了幼稚园在大学校内的位置。',
      'The school’s briefing shows the kindergarten building, its covered walkway, and outdoor play areas. The university campus map locates the kindergarten within the Ochanomizu campus.',
    ]],
    operations: {
      hours: ['9:00开园。无便当日：3、4、5岁分别于11:00、11:15、11:30离园；带便当日分别于13:00、13:15、13:30离园。2026年说明会资料注明不提供延时照护。', 'The day starts at 9:00. Without packed lunch, ages 3, 4, and 5 finish at 11:00, 11:15, and 11:30 respectively. On packed-lunch days they finish at 13:00, 13:15, and 13:30. The 2026 briefing lists no extended care.'],
      family: ['2026年说明会介绍了入园前亲子到园、错峰入园与三岁组的短时适应日。2027年度申请流程见园方入园通知。', 'The 2026 briefing describes a parent-and-child visit before entry, staggered attendance, and shorter settling-in days for three-year-olds. The school publishes a separate notice for 2027 admissions.'],
      safety: ['园方说明会资料以家长接送为原则，参考年历还列出家长接领的疏散演练。', 'The school briefing describes parent drop-off and pickup as the usual arrangement. Its example calendar includes an evacuation drill with family pickup.'],
      fees: ['2026年说明会资料列出入园费31,300日元、年保育费73,200日元。请以入园年度通知核对金额及适用减免。', 'The 2026 briefing lists a ¥31,300 admission fee and ¥73,200 in annual tuition. Check the relevant entry-year notice for charges and any relief.'],
    },
    dailySchedule: [
      schedule('9:00', '开始保育', 'Start of the school day', '初入园时段可能调整。', 'The schedule can change during the settling-in period.'),
      schedule('11:00–11:30', '无便当日分龄离园', 'Dismissal on days without packed lunch', '3岁11:00，4岁11:15，5岁11:30。', 'Dismissal is 11:00 for age 3, 11:15 for age 4, and 11:30 for age 5.'),
      schedule('13:00–13:30', '带便当日分龄离园', 'Dismissal on packed-lunch days', '3岁13:00，4岁13:15，5岁13:30；便当日随学期和年龄而异。', 'Dismissal is 13:00 for age 3, 13:15 for age 4, and 13:30 for age 5. Lunch days vary by age and term.'),
    ],
    sources: [
      japaneseSource('幼稚園の生活 / Hours and packed-lunch calendar', 'https://www.fz.ocha.ac.jp/fy/outline/seikatu.html'),
      japaneseSource('2026年度幼稚園説明会 / Campus, family routines and fees', 'https://www.fz.ocha.ac.jp/fy/info/setsumeikai_d/fil/2026setumeikai.pdf'),
      japaneseSource('2027年度入園 / Admissions notice', 'https://www.fz.ocha.ac.jp/fy/news/info/2026/d018535.html'),
    ],
  },
  'wako-kindergarten': {
    campus: [[
      '木质园舍与游乐角', 'Timber interiors and play nooks',
      '园舍内设可供阅读或角色游戏的小空间。园方还列出图书室、运动空间及与小学共用的室外设施。',
      'Small nooks in the timber interior give children space for reading or pretend play. The school also lists a library, indoor activity spaces, and outdoor facilities shared with the primary school.',
    ]],
    operations: {
      fees: ['2027年度三岁组：入园手续费300,000日元（入园费及设施款）；每月保育费32,850日元，另加教育充实费18,400日元。班费、家长会费用和补助另列。', 'For the 2027 age-three intake, enrollment charges total ¥300,000 for admission and facilities. Monthly tuition is ¥32,850 plus an ¥18,400 education enrichment fee. Class and parent association charges and subsidies are listed separately.'],
      family: ['2027年度简章列出三岁组50个名额。园方提供入园说明会；考查包括儿童发展观察和家长面谈。', 'The 2027 notice lists 50 places for the age-three intake. The school offers an information session, and selection includes a developmental assessment and a parent interview.'],
    },
    dailySchedule: [
      schedule('8:30–9:00', '入园', 'Arrival', '园方公布的平日入园时段。', 'The weekday arrival window published by the school.'),
      schedule('11:30', '周一离园', 'Monday dismissal', '周一为上午保育，不带便当。', 'Monday is a morning session without packed lunch.'),
      schedule('14:00', '周二至周五离园', 'Tuesday–Friday dismissal', '完整日通常带便当；园方指定两天带饭团。', 'On longer days families usually bring lunch. Two days have a rice-ball lunch arrangement.'),
    ],
    sources: [
      japaneseSource('教育環境・施設 / Campus and learning spaces', 'https://wakok.wako.ed.jp/about/campus'),
      japaneseSource('2027年度募集要項 / Admissions and fees', 'https://wakok.wako.ed.jp/admission/application'),
    ],
  },
  'bing-nursery-school': {
    campus: [[
      '教室与室外游戏区', 'Classrooms and outdoor play areas',
      '斯坦福园方资料描述，Nursery班级各有约半英亩的户外空间。学校的户外教学记录举例说明了儿童如何探索土壤、树木与其他自然材料。',
      'Stanford describes roughly half an acre of outdoor space for each Nursery class. The school’s teaching notes show how educators use soil, trees, and other natural materials for exploration.',
    ]],
    dailySchedule: [
      schedule('08:15–08:45 / 12:45–13:15', '分批入园', 'Gradual arrival', '教师迎接分批到达的儿童。', 'Children arrive gradually as the session gets underway.'),
      schedule('08:15–10:15 / 12:45–14:45', '室内外活动选择', 'Indoor and outdoor choices', '儿童可在室内外选择活动和材料。', 'Children choose among indoor and outdoor materials and activities.'),
      schedule('10:15–10:45 / 14:45–15:15', '洗手、点心与交流', 'Handwashing, snack, and conversation', '点心为小组交谈提供时间。', 'Snack provides time for small-group conversation.'),
      schedule('10:45–11:15 / 15:15–15:45', '音乐与游戏', 'Music and play', '园方在点心后安排音乐及游戏。', 'The school lists music and play after snack.'),
      schedule('11:15–11:30 / 15:45–16:00', '故事时间', 'Story time', '接孩子的照护者可参加歌曲、手指游戏和故事活动。', 'Adults arriving for pickup are invited to join songs, finger play, and a story.'),
      schedule('11:30–11:45 / 16:00–16:15', '分批离园', 'Gradual departure', '教师会在交接时简短分享孩子当天的情况。', 'Teachers briefly share how each child’s day went during pickup.'),
    ],
    sources: [englishSource('Outdoor learning at Bing', 'https://bingschool.stanford.edu/news/outdoor-environment-best-teacher-during-pandemic')],
  },
  'boulder-journey-school': {
    campus: [[
      '教室工作室与户外空间', 'Classroom studios and outdoor spaces',
      '学校列有14间教室、共享艺术与材料工作室及剧场。园方虚拟参观介绍了各教室的小型工作室；教室与户外学习区域相连。',
      'The school lists 14 classrooms, shared art and materials studios, and a theatre. Its virtual tour shows mini-studios in classrooms, and the classrooms connect to outdoor learning areas.',
    ]],
    operations: {
      staffing: ['园方按年龄公布分组示例：学前准备班为15–27名儿童，配2–4名教师。该范围没有把每个班的人数与教师数逐一配对。', 'The school publishes group examples by age. For prekindergarten it lists 15–27 children and 2–4 teachers. The ranges do not identify the exact staffing of each classroom.'],
      hours: ['园方示例日程为8:00–9:00早间活动、9:00–13:00主要课程、13:00–16:00下午活动。具体预约时段因年龄、天数和名额而异。', 'The school’s example day has morning enrichment from 08:00–09:00, class from 09:00–13:00, and afternoon enrichment from 13:00–16:00. Booking options vary with age, days, and availability.'],
      family: ['园方要求有意申请的家庭先参观。学校另提供奖学金以及面向符合条件家庭的科罗拉多州儿童照护援助计划。', 'The school asks families to visit before applying. It also lists scholarships and Colorado’s Child Care Assistance Program for eligible families.'],
      fees: ['2026–27学年，幼龄及大龄学前班9:00–13:00的10个月学费：每周2天7,893美元、3天11,332美元、5天19,227美元。注册材料费及加时服务另计。', 'For 2026–27, the 10-month younger/older preschool option from 09:00 to 13:00 costs $7,893 for two days/week, $11,332 for three days, or $19,227 for five days. Registration, materials, and extended care are separate.'],
    },
    tuition: {
      year: '2026–27',
      title: ['学前班 · 9:00至13:00 · 10个月', 'Preschool · 09:00 to 13:00 · 10 months'],
      tiers: [
        { label: ['每周2天', '2 days per week'], amount: 7893 },
        { label: ['每周3天', '3 days per week'], amount: 11332 },
        { label: ['每周5天', '5 days per week'], amount: 19227 },
      ],
    },
    dailySchedule: [
      schedule('08:00–09:00', '早间活动', 'Morning enrichment', '教室准备材料、照料植物或阅读。', 'Classrooms prepare materials, care for plants, or read.'),
      schedule('09:00–13:00', '课程与项目', 'Class and project time', '园方示例包括小组交流、项目探索、户外活动和用餐。', 'Examples include group discussion, projects, outdoor exploration, and meals.'),
      schedule('13:00–16:00', '下午活动', 'Afternoon enrichment', '园方列出休息、延续上午探索、户外活动与家园交流。', 'The school lists rest, continued project work, outdoor exploration, and family exchanges.'),
    ],
    sources: [
      englishSource('Classroom organisation, staffing ranges and daily rhythm', 'https://www.boulderjourneyschool.com/organization.html'),
      englishSource('Campus virtual tour', 'https://www.boulderjourneyschool.com/virtual-tour.html'),
      englishSource('School visits before applying', 'https://www.boulderjourneyschool.com/schedule-a-tour.html'),
      englishSource('Tuition and assistance', 'https://www.boulderjourneyschool.com/tuition-and-rates.html'),
      englishSource('2026–27 class offerings and tuition schedule', 'https://www.boulderjourneyschool.com/uploads/1/5/5/2/15528746/2026-2027_class_offerings_and_tuition_rates.pdf'),
    ],
  },
  'greenspring-montessori': {
    campus: [[
      '从教室走进户外', 'Outdoor access from each classroom',
      '儿童之家教室可直接通往户外学习空间。园方还介绍了蔬菜园、球场、林地和草地。',
      'Children’s House classrooms open directly to outdoor learning areas. The programme also lists vegetable gardens, a playing field, and wooded and meadow areas.',
    ]],
    operations: {
      family: ['新生在开学前两周分批开始上课。学校提供以家庭经济情况为依据的学费援助。', 'New Children’s House students start in phases during the first two weeks. The school offers need-based tuition assistance.'],
      safety: ['2025–26家庭手册要求家长在SchoolDoc登记获授权接送人；员工不认识接送人时需查验证件。', 'The 2025–26 family handbook requires families to list authorised pickup adults in SchoolDoc. Staff check identification when they do not recognise the adult.'],
      fees: ['2026–27儿童之家：每周5天半日班18,490美元、全日班26,080美元。幼儿园年级须选全日。西语双语项目、早晚照护另计。', 'For 2026–27, five-day Children’s House tuition is $18,490 for half day and $26,080 for full day. Kindergarten-year children attend full day. Spanish dual language and before/after-school care are additional.'],
    },
    tuition: {
      year: '2026–27',
      title: ['儿童之家 · 每周5天', 'Children’s House · five days per week'],
      tiers: [
        { label: ['半日班', 'Half day'], amount: 18490 },
        { label: ['全日班', 'Full day'], amount: 26080 },
      ],
    },
    dailySchedule: [
      schedule('7:30', '可选早间照护', 'Optional before-school care', '此时段为另收费服务，按家庭选择安排。', 'This is an additional service booked separately.'),
      schedule('8:10', '课程开始', 'Programme begins', '学校公布的半日班与全日班均约在此时开始。', 'The published half-day and full-day options both start at approximately this time.'),
      schedule('12:10', '半日班结束', 'Half-day dismissal', '幼儿园年级须选择全日班。', 'Children in the kindergarten year attend the full-day programme.'),
      schedule('14:40', '全日班结束', 'Full-day dismissal', '校后照护可按所选方案至16:15、17:00或17:30。', 'After-school care can end at 16:15, 17:00, or 17:30, depending on the option.'),
    ],
    sources: [
      englishSource('2026–27 tuition and financial assistance', 'https://greenspringmontessori.org/admissions/affording-greenspring/'),
      englishSource('2025–26 family handbook: authorised pickup', 'https://greenspringmontessori.org/wp-content/uploads/2025/09/2025-26-Family-and-Student-Handbook.pdf'),
    ],
  },
}

export function enrichSchoolProfile(school) {
  const update = updates[school.id]
  if (!update) return school
  return {
    ...school,
    ...update,
    operations: { ...school.operations, ...update.operations },
    sources: [...school.sources, ...update.sources],
    researchUpdated: '2026-11-25',
  }
}
