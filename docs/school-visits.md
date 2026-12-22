# Guided school visits / 园所参访

All six guided school pages read the same record format. Each record is an editable JavaScript object in src/data. The site still ships as static files. No separate content management service is required.

六所园共用一套字段。资料保存在 src/data 的独立文件中，网站仍可静态部署。

## Editing / 编辑

1. Keep the school ID, country, region, official name, original name, age range, teaching approach and provider evidence in `schools.js`. Set `guidedVisit: true` for a school with a completed visit. Maintain the country’s directory search terms there.
2. Edit the corresponding `*Visit.js` file listed in `schoolVisits.js`. Register new visits in `schoolVisits.js`. Keep each bilingual field in the order `[Chinese, English]`. Use stable IDs for places, scenes and sources. Keep the six navigation IDs and their order.
3. In the project root, run `node scripts/check-school-visits.mjs`, then `npm run build` and `npm run check:pages`. Check all three languages and a direct link ending in `#day`. Append `?view=research` to the school URL to read the earlier long-form profile.

园所基本信息与分类依据在 schools.js。参访内容在各园独立记录内，中英文按“中文、英文”顺序填写。新增记录须在 schoolVisits.js 登记，保留六站的固定编号。发布前运行上述检查，测试三种语言和站点直达链接。

| Field / 字段                                     | Meaning and editing rule / 用法                                                                                                                                                                                                                                                                                                                |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| schoolId, checkedAt                              | Join to the existing profile. Use the actual check date. / 关联园所档案，记录实际核对日期。                                                                                                                                                                                                                                                    |
| institutionType, operator, address, factsSources | Identify the site and its operator. / 办园主体、地址、类型和对应依据。                                                                                                                                                                                                                                                                         |
| session, schedule                                | Follow one group. Times use local 24-hour HH:mm. An empty end with a start marks a point in time. Use `start: null` and `end: ""` inside the timeline for an activity with no published hour. The bands show overlapping activities. Avoid adding overlapping minutes together. / 选定一个班次，单一时间点的结束时间留空，重叠时段不重复累加。 |
| hours                                            | Label each period regular or extended. Add days and sources. / 常规与延时分列，注明日期和依据。                                                                                                                                                                                                                                                |
| places, scenes                                   | Use media IDs. Connect places or schedule items to sceneId. Separate observed actions, staff practice, environment and questions for future interviews. / 场地或作息可链接教学场景。区分幼儿行为、教师支持、环境与待访谈问题。                                                                                                                 |
| questions, evidence                              | Link each answer to sourceIds. Use separate evidence entries for incompatible statements. / 每个答复关联依据，口径不同的资料分别展示。                                                                                                                                                                                                         |
| fees, feeColumns                                 | Keep currency, amount, period, unit, sources and comparison. Mark unavailable figures explicitly, never as zero. Fuji compares dates, Bing compares rates within a year. / 区分币种、单位、时间和来源，缺失值不得填零。藤园按年份对照，宾园比较同学年的两种费率。                                                                              |
| related, policyNote, limitations                 | Link a comparable case, region and policy. Explain the limits of this example. / 关联同主题案例、地区、政策和资料边界。                                                                                                                                                                                                                        |
| sources, media                                   | Store the original URL, caption, verification date and reuse basis. / 记录原始网址、双语图注、日期、使用依据。                                                                                                                                                                                                                                 |

Set one fee column when the source publishes a single rate. Add a second column only for a genuine comparison. Put the billing period in the visible heading or row. The chart compares like units.
没有准确时间的活动可将 start 设为 null，end 留空。仅有一组费用时只用一列，收费周期在表头或行名标注。

## Reading a school day / 作息说明

All six visits use the same comparison fields. The featured group, weekday and applicable term or school year come from session.name, days and period. The start and end times describe the example followed below. The comparison table names the two periods in bands and explains the difference in bandNote. Use session.focus for the table heading and session.note for any gaps in the timeline. Keep activity times null when the source gives no clock time. For schools with a term-based packed lunch calendar, lunchDays contains an age label and three term columns. Otherwise use an empty array.

Keep questions in this order across schools — admissions, size, staff, fees, care, settling and family. Additional questions can follow. Keep extended care separate from regular attendance. Where no extra hours are listed, the school facts panel uses the sourced care answer. State whether care is unavailable or information is missing.

各园按相同顺序列出入园、班级人数、人员、费用、托管、入园适应及家庭参与。作息示例注明班次、日期和适用学期。没有公布具体时间的活动不推测时刻。区分未提供托管与未找到资料。

## Image use / 图片使用

Original drawings are educational illustrations. The Fuji archive photos by scarletgreen are credited under CC BY 2.0. School photo sources and rights notes are recorded below. The production build includes the indexed WebPs. A review-only label records the original sourcing status. Confirm publication rights before sharing these assets publicly.

项目保留示意图及藤园历史照片的署名。正式构建包含索引中的 WebP 文件。标注为仅供核验的图片仍需在公开分享前确认授权。

### Responsive school images / 园所响应式图片

Keep each school's originals and manifest.json together in its ignored preview folder. After replacing an original, run `node scripts/prepare-visit-photos.mjs` (append a school variant such as `bing` to process one folder). This optional tool uses Sharp 0.35.6. If needed install it locally with `npm install --no-save --package-lock=false sharp@0.35.6`. Normal builds and previews do not require Sharp.

The script writes WebP thumbnails and up to three display sizes to web/ with an index in responsive.json. No image is enlarged. Thumbnails use 176 px and the expanded viewer is capped at 1600 × 1920. The tour and research page choose files according to screen size. After preparing the photos, run `node scripts/sync-school-photos.mjs` (or add a variant such as `bing`). Commit `src/data/schoolPhotos.json` and the indexed WebPs in `public/images/schools/` together. The *.local originals stay ignored. Remove obsolete public copies when retiring a photo. Run `npm run build` and `npm run check:pages` to verify the exported assets. Run `node scripts/check-school-visits.mjs` to check resolution and file sizes. Use the original photo link or the enlarged gallery file on the school website when sourcing new photographs.

原图与 manifest.json 存放在同一个本地预览目录。更新原图后，运行上述脚本生成缩略图和自适应尺寸的 WebP 文件。原图保留在本地。使用 `node scripts/sync-school-photos.mjs` 同步优化后的图片，同时提交图片及其索引。

## Media inventory / 图片清单

### Fuji Kindergarten · 2026-12-14

| Scene / 场景                 | Caption / 双语图注                                   | Evidence / 来源                                                                                                          | Public use / 发布依据                                                                     |
| ---------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| 7 · planned                  | 庭院集体活动 · A group activity in the courtyard     | [Source](https://fujikids.jp/guide/life/) · [Image](https://fujikids.jp/wp-content/uploads/2018/03/7.jpg)                | Review only · 仅供核验 → [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) (walk) |
| top · Gallery                | 俯瞰藤幼儿园 · Fuji Kindergarten from above          | [Source](https://fujikids.jp/) · [Image](https://fujikids.jp/wp-content/themes/fujikids/assets/images/top.jpg)           | Review only · 仅供核验 → Original diagram · 示意图 (loop)                                 |
| 0481_fin · Gallery           | 从庭院看教室 · Looking across the courtyard          | [Source](https://fujikids.jp/) · [Image](https://fujikids.jp/wp-content/themes/fujikids/assets/images/0481_fin.jpg)      | Review only · 仅供核验 → [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) (walk) |
| 0402_fin · roof              | 在屋顶围成圈 · A circle on the rooftop               | [Source](https://fujikids.jp/) · [Image](https://fujikids.jp/wp-content/themes/fujikids/assets/images/0402_fin.jpg)      | Review only · 仅供核验 → Original diagram · 示意图 (loop)                                 |
| room · classroom, arrival    | 教室里的低矮置物架 · Low shelves inside a classroom  | [Source](https://fujikids.jp/guide/facilities/) · [Image](https://fujikids.jp/wp-content/uploads/2018/03/room.jpg)       | Review only · 仅供核验 → [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) (room) |
| corridor · courtyard, pickup | 沿庭院延伸的走廊 · The walkway along the courtyard   | [Source](https://fujikids.jp/guide/facilities/) · [Image](https://fujikids.jp/wp-content/uploads/2018/03/corridor.jpg)   | Review only · 仅供核验 → [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) (walk) |
| rooftop · roof               | 环形木质屋顶 · The wooden rooftop loop               | [Source](https://fujikids.jp/guide/facilities/) · [Image](https://fujikids.jp/wp-content/uploads/2018/03/rooftop.jpg)    | Review only · 仅供核验 → Original diagram · 示意图 (loop)                                 |
| tree-house · tree            | 树间的玻璃教室 · The glass classroom among the trees | [Source](https://fujikids.jp/guide/facilities/) · [Image](https://fujikids.jp/wp-content/uploads/2018/03/tree-house.jpg) | Review only · 仅供核验 → Original diagram · 示意图 (tree)                                 |
| photo2 · class               | 音乐活动 · Making music together                     | [Source](https://fujikids.jp/guide/life/) · [Image](https://fujikids.jp/wp-content/uploads/2018/03/photo2.jpg)           | Review only · 仅供核验 → [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) (room) |
| 300200-copy-8 · lunch, lunch | 班级午餐时间 · Lunch with classmates                 | [Source](https://fujikids.jp/guide/life/) · [Image](https://fujikids.jp/wp-content/uploads/2018/03/300200-copy-8.jpg)    | Review only · 仅供核验 → Original diagram · 示意图 (tea)                                  |
| long-beach · yard            | 树荫下的户外游戏区 · The shaded play area            | [Source](https://fujikids.jp/guide/facilities/) · [Image](https://fujikids.jp/wp-content/uploads/2018/03/long-beach.jpg) | Review only · 仅供核验 → [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) (walk) |

### Bing Nursery School · 2026-12-14

| Scene / 场景                       | Caption / 双语图注                                       | Evidence / 来源                                                                                                                                                                                                               | Public use / 发布依据                                         |
| ---------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| yardview · Gallery                 | 草坪、树木和沙地 · The grassy yard and sand area         | [Source](https://bingschool.stanford.edu/) · [Image](https://bingschool.stanford.edu/sites/bingschool/files/media/image/center_sand_0.jpg)                                                                                    | Review only · 仅供核验 → Original diagram · 示意图 (yard)     |
| arrival · arrival, arrival, pickup | 宾幼儿学校入口 · The entrance at Bing                    | [Source](https://bingschool.stanford.edu/childrens-programs/program-overview/enrollment-faqs) · [Image](https://bingschool.stanford.edu/sites/bingschool/files/media/image/img_1263_copy_0.jpeg)                              | Review only · 仅供核验 → Original diagram · 示意图 (entrance) |
| room · room                        | 孩子一起做想象中的饭 · Making a pretend meal together    | [Source](https://bingschool.stanford.edu/) · [Image](https://bingschool.stanford.edu/sites/bingschool/files/media/image/epm.house-copy.jpeg)                                                                                  | Review only · 仅供核验 → Original diagram · 示意图 (kitchen)  |
| sandplay · sand, choice, sand      | 在沙地里合作游戏 · Working together in the sand          | [Source](https://bingschool.stanford.edu/news/digging-deep-importance-sand-area-play-east-am) · [Image](https://bingschool.stanford.edu/sites/bingschool/files/media/image/11_sand_area_0.jpg) | Review only · 仅供核验 → Original diagram · 示意图 (sand)     |
| musicTime · patio, music, music    | 老师和孩子一起弹唱 · A teacher shares a ukulele song     | [Source](https://bingschool.stanford.edu/childrens-programs/music-bing) · [Image](https://bingschool.stanford.edu/sites/bingschool/files/media/image/img_3651-copy.jpeg)                                                      | Review only · 仅供核验 → Original diagram · 示意图 (tune)     |
| stumps · Gallery                   | 在树桩之间跳跃 · Stepping between tree stumps            | [Source](https://bingschool.stanford.edu/childrens-programs/program-overview) · [Image](https://bingschool.stanford.edu/sites/bingschool/files/media/image/img_1518_1_0.jpeg)                                                 | Review only · 仅供核验 → Original diagram · 示意图 (yard)     |
| snack · snack                      | 点心和交谈示意图 · Snack and conversation · illustration | [Source](https://bingschool.stanford.edu/childrens-programs/program-overview/enrollment-faqs)                                                                                                                                 | Original diagram · 示意图 (snack)                             |
| story · story, story               | 结束故事会示意图 · Closing story · illustration          | [Source](https://bingschool.stanford.edu/childrens-programs/program-overview/enrollment-faqs)                                                                                                                                 | Original diagram · 示意图 (story)                             |

Fuji archive / 藤园档案照片 · scarletgreen, 2007 · [room](https://www.flickr.com/photos/9160678@N06/579989683/) · [walk](https://www.flickr.com/photos/9160678@N06/580161262/) · cropped to fit / 页面裁切。

## Four additional visits / 其余四所园

The four visits below use the image sets in `src/data/visitPhotoSets.js` for tours and classroom examples. Each school has an ignored `*-preview.local` folder with a manifest of photo IDs. Campus groups, time entries and teaching scenes point to those IDs. The table below describes base images and fallback art. A complete photo list follows. Research profiles use the same collection, with fallbacks in `public/images/school-cases`. Check their permissions before publishing.

以下四所园的预览照片按场地、时间和教学场景归类。本地预览目录存放原图，参访和研究页面共用优化后的图片，公开发布前需核实授权。

### Ochanomizu University Kindergarten · 2026-12-14

| Media / 图片 | Caption / 说明                                   | Local preview / 本地预览 | Public illustration / 公开示意图                                                                |
| ------------ | ------------------------------------------------ | ------------------------ | ----------------------------------------------------------------------------------------------- |
| path         | 树荫下的小路 · A shaded path through the grounds | ochanomizu-2.jpg         | [ochanomizu-path](https://www.fz.ocha.ac.jp/fy/)                                                |
| doors | 六间教室通向同一座园庭 · Six classrooms open onto the garden | Illustration / 示意图 | [ochanomizu-doors](https://www.fz.ocha.ac.jp/fy/news/info/2026/d018122_d/fil/2027setumeikai.pdf) |
| gate         | 幼稚园入口 · The kindergarten entrance           | ochanomizu-1.jpg         | [ochanomizu-gate](https://www.fz.ocha.ac.jp/fy/)                                                |
| hill         | 通向小山的路 · Paths up the garden hill          | Illustration / 示意图    | [ochanomizu-hill](https://www.fz.ocha.ac.jp/fy/news/info/2026/d018122_d/fil/2027setumeikai.pdf) |
| lunch        | 家庭准备的便当 · A packed lunch                  | Illustration / 示意图    | [ochanomizu-lunch](https://www.fz.ocha.ac.jp/fy/outline/seikatu.html)                           |
| sprout       | 观察植物生长 · Caring for plants                 | Illustration / 示意图    | [ochanomizu-sprout](https://www.fz.ocha.ac.jp/fy/menu/about/greeting.html)                      |

### Wako Kindergarten · 2026-12-14

| Media / 图片 | Caption / 说明                          | Local preview / 本地预览 | Public illustration / 公开示意图                     |
| ------------ | --------------------------------------- | ------------------------ | ---------------------------------------------------- |
| sand         | 泥地里的小桶 · Buckets in the mud       | wako-2.jpg               | [wako-sand](https://wakok.wako.ed.jp/about/kidslife) |
| yard         | 户外集合 · Gathering outside            | wako-1.jpg               | [wako-yard](https://wakok.wako.ed.jp/about/kidslife) |
| den          | 小角落与绘本 · A reading nook           | Illustration / 示意图    | [wako-den](https://wakok.wako.ed.jp/about/campus)    |
| well         | 井与水桶 · The well and bucket          | Illustration / 示意图    | [wako-well](https://wakok.wako.ed.jp/about/kidslife) |
| rice         | 饭团和味噌汤 · Rice balls and miso soup | Illustration / 示意图    | [wako-rice](https://wakok.wako.ed.jp/admission/faq)  |

### Boulder Journey School · 2026-12-14

| Media / 图片 | Caption / 说明                                     | Local preview / 本地预览 | Public illustration / 公开示意图                                        |
| ------------ | -------------------------------------------------- | ------------------------ | ----------------------------------------------------------------------- |
| light        | 在灯光桌旁合作 · Working together at a light table | boulder-2.jpg            | [boulder-light](https://www.boulderjourneyschool.com/philosophy.html)   |
| tools        | 一起看工具 · Looking at tools together             | boulder-1.jpg            | [boulder-tools](https://www.boulderjourneyschool.com/philosophy.html)   |
| ramp         | 滚动物体的斜坡 · Exploring slopes and speed        | Illustration / 示意图    | [boulder-ramp](https://www.boulderjourneyschool.com/virtual-tour.html)  |
| tank         | 静思室里的海水缸 · The saltwater tank              | Illustration / 示意图    | [boulder-tank](https://www.boulderjourneyschool.com/virtual-tour.html)  |
| shelf        | 材料室的开放材料 · Materials to borrow and return  | Illustration / 示意图    | [boulder-shelf](https://www.boulderjourneyschool.com/virtual-tour.html) |

### Greenspring Montessori · 2026-12-14

| Media / 图片 | Caption / 说明                                         | Local preview / 本地预览 | Public illustration / 公开示意图                                                                  |
| ------------ | ------------------------------------------------------ | ------------------------ | ------------------------------------------------------------------------------------------------- |
| room         | 儿童之家教室 · Inside a Children’s House classroom     | greenspring-1.jpg        | [greenspring-room](https://greenspringmontessori.org/programs/primary-program/)                   |
| beads        | 用金色串珠探索数学 · Exploring maths with golden beads | greenspring-2.jpg        | [greenspring-beads](https://greenspringmontessori.org/programs/primary-program/)                  |
| bread        | 日常生活中的面包制作 · Baking bread                    | Illustration / 示意图    | [greenspring-bread](https://greenspringmontessori.org/programs/primary-program/)                  |
| garden       | 菜园里的植物 · Vegetable garden                        | Illustration / 示意图    | [greenspring-garden](https://greenspringmontessori.org/programs/primary-program/)                 |
| care         | 托管时段的阅读和美术 · Books and art during Discovery  | Illustration / 示意图    | [greenspring-care](https://greenspringmontessori.org/programs/before-and-after-school-discovery/) |

## Local review photographs / 本地预览照片

Each link leads to the source page or school briefing. Keep original files outside the public directory. Check rights for each original before publication.

### Wako Kindergarten

| ID        | Image / 图片                                       | File / 文件    | Source / 来源                                                  |
| --------- | -------------------------------------------------- | -------------- | -------------------------------------------------------------- |
| entrance  | 园舍入口一侧 · The entrance façade                 | wcampus-02.png | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| exterior  | 从操场看园舍 · The school from the field           | wscampus-03.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| stairs    | 木楼梯 · The sunlit staircase                      | wcampus-04.png | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| classroom | 保育室的收纳架 · Storage inside a classroom        | wcampus-05.png | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| hall      | 孩子们在大厅里跑动 · Running in the hall           | wcampus-06.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| gym       | 体育室 · The gym                                   | wcampus-07.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| passage   | 一楼走廊 · Ground-floor passage                    | wcampus-08.png | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| upper     | 二楼走廊上的游戏 · Play in the upstairs corridor   | wcampus-09.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| pool      | 游泳池 · In the pool                               | wcampus-10.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| sandpit   | 树荫下的沙坑 · The shaded sandpit                  | wcampus-11.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| nook      | 孩子们的小天地 · Inside the wooden den             | wcampus-12.png | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| terrace   | 园舍外的露台 · The terrace                         | wcampus-13.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| fort      | 树下的堡垒 · The fort under the trees              | wscampus-14.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| pump      | 孩子们在井边打水 · Drawing water at the well       | wcampus-15.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| woods     | 林间小路 · A path through the trees                | wcampus-16.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| roof      | 屋顶上的绿色空间 · Greenery on the rooftop         | wcampus-17.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| deck      | 树旁的平台和滑梯 · The tree deck and slide         | wcampus-18.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| grass     | 在草地上奔跑 · Running on the lawn                 | wcampus-19.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| ground    | 操场上的游戏 · Play on the field                   | wcampus-20.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| upstairs  | 二楼教室门前 · Outside the upstairs classroom      | wcampus-21.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| timber    | 木平台 · The wooden deck                           | wcampus-22.jpg | [Buildings and grounds](https://wakok.wako.ed.jp/about/campus) |
| friends   | 新朋友一起玩 · Getting to know friends             | wlife-02.jpg   | [A year at Wako](https://wakok.wako.ed.jp/about/kidslife)      |
| mud       | 泥地里的伙伴 · Making mud together                 | wlife-03.jpg   | [A year at Wako](https://wakok.wako.ed.jp/about/kidslife)      |
| flags     | 儿童节的鲤鱼旗 · Carp streamers for Children’s Day | wslife-04.jpg   | [A year at Wako](https://wakok.wako.ed.jp/about/kidslife)      |
| welcome   | 迎新活动 · Welcoming new classmates                | wlife-05.jpg   | [A year at Wako](https://wakok.wako.ed.jp/about/kidslife)      |
| meal      | 午餐时光 · Lunch at Wako                           | wlife-06.jpg   | [A year at Wako](https://wakok.wako.ed.jp/about/kidslife)      |
| sports    | 运动会 · Sports day on the field                   | wlife-08.jpg   | [A year at Wako](https://wakok.wako.ed.jp/about/kidslife)      |

### Ochanomizu University Kindergarten

| ID      | Image / 图片                                 | File / 文件   | Source / 来源                                                                                              |
| ------- | -------------------------------------------- | ------------- | ---------------------------------------------------------------------------------------------------------- |
| front   | 幼稚园正门 · The kindergarten entrance       | oguide-06.jpg | [2027 family briefing · PDF](https://www.fz.ocha.ac.jp/fy/news/info/2026/d018122_d/fil/2027setumeikai.pdf) |
| lane    | 园舍长廊 · Along the corridor                | oguide-07.jpg | [2027 family briefing · PDF](https://www.fz.ocha.ac.jp/fy/news/info/2026/d018122_d/fil/2027setumeikai.pdf) |
| yard | 通向园庭的教室门 · Classroom doors opening onto the garden | oguide-12.jpg | [2027 family briefing · PDF](https://www.fz.ocha.ac.jp/fy/news/info/2026/d018122_d/fil/2027setumeikai.pdf) |
| doorways | 教室门外的郁金香和沙坑 · Tulips and a sandpit outside the classroom doors | oguide-04.jpg | [2027 family briefing · PDF](https://www.fz.ocha.ac.jp/fy/news/info/2026/d018122_d/fil/2027setumeikai.pdf) |
| hilltop | 草地上的游戏 · On the grassy hill            | oguide-13.jpg | [2027 family briefing · PDF](https://www.fz.ocha.ac.jp/fy/news/info/2026/d018122_d/fil/2027setumeikai.pdf) |
| leaves  | 桌上的绿叶 · A closer look at leaves         | oguide-14.jpg | [2027 family briefing · PDF](https://www.fz.ocha.ac.jp/fy/news/info/2026/d018122_d/fil/2027setumeikai.pdf) |
| flowers | 花瓣与容器 · Petals and small containers     | oguide-15.jpg | [2027 family briefing · PDF](https://www.fz.ocha.ac.jp/fy/news/info/2026/d018122_d/fil/2027setumeikai.pdf) |
| buckets | 游戏中的彩色水桶 · Colourful buckets at play | oguide-16.jpg | [2027 family briefing · PDF](https://www.fz.ocha.ac.jp/fy/news/info/2026/d018122_d/fil/2027setumeikai.pdf) |
| art     | 孩子们的画作 · Children’s artwork            | oguide-17.jpg | [2027 family briefing · PDF](https://www.fz.ocha.ac.jp/fy/news/info/2026/d018122_d/fil/2027setumeikai.pdf) |
| steps   | 树荫下的台阶 · Steps under the trees         | oguide-19.jpg | [2027 family briefing · PDF](https://www.fz.ocha.ac.jp/fy/news/info/2026/d018122_d/fil/2027setumeikai.pdf) |
| ginkgo  | 园庭里的银杏树 · The garden ginkgo           | oguide-05.jpg | [2027 family briefing · PDF](https://www.fz.ocha.ac.jp/fy/news/info/2026/d018122_d/fil/2027setumeikai.pdf) |

### Boulder Journey School

The local gallery uses the school’s full-size files. The tour’s slides display at 400 pixels wide. Keep the originals in the preview folder and check their dimensions with the visit validator.
本地图库使用园方原始尺寸照片。请保留预览目录中的大图，避免以幻灯片缩略图替代。

| ID | Image / 图片 | File / 文件 | Source / 来源 |
|---|---|---|---|
| studio | 画室里的颜料与工作台 · Paints and worktables in the studio | bjcampus-12.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| city | 投影中的城市与积木 · Building a city in projected light | bjtech-00.jpg | [Technology projects](https://www.boulderjourneyschool.com/technology.html) |
| hallway | 走廊里的项目记录 · Project displays in the hallway | bjcampus-16.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| children | 走廊里的儿童权利展示 · Children’s rights on display | bjcampus-14.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| trays | 木格中的积木 · Wooden pieces sorted into trays | bjcampus-15.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| shelves | 材料室的开放架 · Inside the materials room | bjcampus-18.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| colour | 按颜色分类的材料 · Materials arranged by colour | bjcampus-19.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| materials | 供选择的自然材料 · Natural materials ready to choose | bjcampus-20.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| ramp | 斜坡、轨道与彩球 · Ramps, tracks and coloured balls | bjcampus-07.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| quiet | 静思室里的安静角落 · A corner of the reflection room | bjtour-22.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| library | 孩子们的图书室 · The children’s library | bjtour-23.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| outdoor | 遮阳篷下的户外教室 · An outdoor classroom under shade | bjcampus-00.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| table | 树桩围成的户外工作区 · An outdoor worktable with stump seats | bjcampus-01.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| tyres | 户外轮胎与木板 · Tyres and planks in the yard | bjcampus-02.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| gardens | 户外种植箱 · Raised garden beds | bjcampus-04.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| paths | 园内的小径 · A path through the yard | bjcampus-05.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| light | 工作室的光影装置 · Light and pattern in the studio | bjcampus-11.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| theatre | 剧场里的投影 · Projections in the theatre | bjcampus-08.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| structure | 剧场里的木制搭建 · Wooden structures in the theatre | bjcampus-06.jpg | [Virtual campus tour](https://www.boulderjourneyschool.com/virtual-tour.html) |
| shadows | 墙上的影子 · Shadows on the wall | bjtech-17.jpg | [Technology projects](https://www.boulderjourneyschool.com/technology.html) |
| collaboration | 小组探索零件 · Exploring components together | bjtech-22.jpg | [Technology projects](https://www.boulderjourneyschool.com/technology.html) |
| fish | 园里的鱼迪格姆 · Meeting Diggum, the school fish | bjtech-20.jpg | [Technology projects](https://www.boulderjourneyschool.com/technology.html) |
| work | 一起探索电路 · Exploring circuits together | bjtech-26.jpg | [Technology projects](https://www.boulderjourneyschool.com/technology.html) |

### Greenspring Montessori

| ID        | Image / 图片                                     | File / 文件     | Source / 来源                                                                                                                                  |
| --------- | ------------------------------------------------ | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| classroom | 儿童之家的工作空间 · Children’s House workspace  | gsroom-06.jpg   | [Children’s House classroom photograph](https://greenspringmontessori.org/wp-content/uploads/2026/09/CH-Classroom-scaled.jpg) |
| entry     | 到园问候 · A greeting at arrival                 | gentry-02.jpg   | [Moving from Toddlers to Children’s House](https://greenspringmontessori.org/transitioning-from-the-toddler-community-to-the-childrens-house/) |
| peel      | 自己削土豆 · Peeling a potato                    | gentry-03.jpg   | [Moving from Toddlers to Children’s House](https://greenspringmontessori.org/transitioning-from-the-toddler-community-to-the-childrens-house/) |
| wash      | 擦洗桌面 · Washing a table                       | gentry-04.jpg   | [Moving from Toddlers to Children’s House](https://greenspringmontessori.org/transitioning-from-the-toddler-community-to-the-childrens-house/) |
| flowers   | 照料花朵 · Arranging flowers                     | gentry-05.jpg   | [Moving from Toddlers to Children’s House](https://greenspringmontessori.org/transitioning-from-the-toddler-community-to-the-childrens-house/) |
| soil      | 户外种植 · Planting outdoors                     | gentry-01.jpg   | [Moving from Toddlers to Children’s House](https://greenspringmontessori.org/transitioning-from-the-toddler-community-to-the-childrens-house/) |
| maths     | 金色串珠与数字卡 · Golden beads and number cards | gsprogram-04.jpg | [Children’s House programme](https://greenspringmontessori.org/programs/primary-program/)                                                      |
| garden    | 一起观察土壤 · Examining soil together           | gsprogram-03.jpg | [Children’s House programme](https://greenspringmontessori.org/programs/primary-program/)                                                      |
| outdoors  | 在倒木上玩耍 · Playing on a fallen tree                | gsprogram-05.jpg | [Children’s House programme](https://greenspringmontessori.org/programs/primary-program/)                                                      |
| map       | 一起拼地图 · Working on a map                    | gsprogram-06.jpg | [Children’s House programme](https://greenspringmontessori.org/programs/primary-program/)                                                      |
| group     | 小组活动 · A small group at work                 | gsprogram-16.jpg | [Children’s House programme](https://greenspringmontessori.org/programs/primary-program/)                                                      |
| rods      | 红蓝数棒 · Red and blue number rods              | gsmath-04.jpg    | [Maths with Montessori materials](https://greenspringmontessori.org/how-do-montessori-materials-spark-a-love-of-mathematics/)                  |
| cards     | 数字卡片 · Arranging number cards                | gsmath-05.jpg    | [Maths with Montessori materials](https://greenspringmontessori.org/how-do-montessori-materials-spark-a-love-of-mathematics/)                  |
