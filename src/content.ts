import type { ContentItem } from './types'

const listeningSeeds = [
  {
    topic: 'Campus research',
    script: 'Maya expected the survey to confirm that students preferred longer library hours. Instead, the responses showed that quiet study zones mattered more than closing time. Her supervisor suggested reporting the unexpected result rather than forcing the original hypothesis.',
    question: 'What did the survey unexpectedly reveal?',
    options: ['Students wanted more digital books.', 'Quiet zones mattered more than longer hours.', 'The library should close earlier.', 'The original hypothesis was fully confirmed.'],
    answer: 1,
    explanation: '转折词 “Instead” 后给出核心结果：quiet study zones mattered more.'
  },
  {
    topic: 'Flexible work',
    script: 'The company introduced remote Fridays to reduce commuting stress. Productivity remained stable, but junior employees reported fewer chances to ask informal questions. Managers are now testing short online office hours rather than cancelling the policy.',
    question: 'Why are managers testing online office hours?',
    options: ['To measure commuting time.', 'To replace all in-person meetings.', 'To help junior staff ask informal questions.', 'To reduce Friday productivity.'],
    answer: 2,
    explanation: 'online office hours 对应 junior employees 缺少非正式提问机会这一问题。'
  },
  {
    topic: 'Museum access',
    script: 'A museum made admission free on weekday evenings. Visitor numbers rose sharply, yet most new visitors stayed in the main hall. The next trial will pair free entry with short guided routes to less familiar galleries.',
    question: 'What problem did the museum identify?',
    options: ['Visitors disliked free entry.', 'New visitors rarely explored beyond the main hall.', 'Guided routes were too long.', 'Weekday attendance decreased.'],
    answer: 1,
    explanation: '人数增加并不等于深入参观；yet 后是问题所在。'
  },
  {
    topic: 'Urban trees',
    script: 'City planners once selected trees mainly for rapid growth. Recent heat waves exposed the weakness of planting a single species: disease and drought affected entire streets at once. The new plan values diversity even when some trees grow more slowly.',
    question: 'What principle guides the new planting plan?',
    options: ['Faster growth at any cost.', 'A single species on each street.', 'Greater species diversity.', 'Removing trees during heat waves.'],
    answer: 2,
    explanation: '最后一句直接说明 the new plan values diversity。'
  },
  {
    topic: 'Public speaking',
    script: 'Leo memorized every sentence of his presentation. When one slide failed to load, he lost his place completely. His tutor advised him to remember the argument as a sequence of ideas and treat the slides as evidence, not as a script.',
    question: 'What does the tutor recommend?',
    options: ['Memorizing the slides word for word.', 'Removing evidence from the presentation.', 'Organizing the talk around a sequence of ideas.', 'Avoiding presentations with technology.'],
    answer: 2,
    explanation: '建议是记住论证思路的顺序，而不是逐字背诵。'
  },
  {
    topic: 'Food waste',
    script: 'A cafeteria reduced plate size and displayed daily waste figures near the return station. Waste fell during the first week, then levelled off. Researchers concluded that visible feedback helped, but lasting change would also require smaller serving options.',
    question: 'What did researchers conclude?',
    options: ['Visible feedback alone guaranteed lasting change.', 'Plate size had no effect.', 'Feedback helped but serving options also mattered.', 'Waste increased throughout the trial.'],
    answer: 2,
    explanation: 'but 连接两个并存结论：反馈有效，同时需要更小份量。'
  },
  {
    topic: 'Scientific replication',
    script: 'A research team failed to reproduce a widely cited experiment. Rather than accusing the original authors of misconduct, they published the exact conditions under which the effect disappeared. The report prompted several laboratories to compare methods.',
    question: 'How did the team respond to the failed replication?',
    options: ['They concealed the result.', 'They documented the conditions and invited comparison.', 'They immediately alleged misconduct.', 'They abandoned the research field.'],
    answer: 1,
    explanation: 'Rather than 排除指控不端；实际做法是公开条件并促成方法比较。'
  },
  {
    topic: 'Community repair',
    script: 'At the monthly repair café, volunteers help residents fix lamps, kettles and bicycles. The goal is not simply to save money. Organizers say that seeing how objects fail makes people more confident about maintaining what they own.',
    question: 'What broader benefit do organizers emphasize?',
    options: ['Selling more household objects.', 'Building confidence in maintenance.', 'Replacing professional repair shops.', 'Collecting membership fees.'],
    answer: 1,
    explanation: 'not simply to save money 后给出更深层目标：增强维护物品的信心。'
  },
  {
    topic: 'Ocean observation',
    script: 'Traditional surveys sent ships to the same sites every few months. Autonomous floats now collect temperature and salinity data between visits. They do not replace ships, because researchers still need physical samples, but they reveal changes that occasional trips miss.',
    question: 'What is the main advantage of autonomous floats?',
    options: ['They eliminate the need for research ships.', 'They collect physical samples.', 'They reveal changes between ship visits.', 'They measure only surface temperature.'],
    answer: 2,
    explanation: '最后一句指出浮标填补低频船测之间的观测空白。'
  },
  {
    topic: 'Language exchange',
    script: 'The language club originally matched partners by proficiency level. Attendance improved after it began matching people by shared interests instead. Participants said they worried less about mistakes when the conversation had a genuine purpose.',
    question: 'Why did shared-interest matching improve attendance?',
    options: ['It removed all language errors.', 'It gave conversations a genuine purpose.', 'It guaranteed equal proficiency.', 'It shortened every meeting.'],
    answer: 1,
    explanation: '共同兴趣让对话具有真实目的，从而降低对错误的焦虑。'
  },
  {
    topic: 'Digital archives',
    script: 'Scanning a document protects it from repeated handling, but a digital image is not automatically searchable. Archivists must still describe names, dates and places. Without that work, a collection may be online yet remain effectively invisible.',
    question: 'Why can an online archive remain difficult to use?',
    options: ['Scanned images always damage documents.', 'Archivists refuse to use dates.', 'Digital images still require descriptive metadata.', 'Online collections contain no names.'],
    answer: 2,
    explanation: '核心区分是 digitized 不等于 searchable；还需要元数据。'
  },
  {
    topic: 'Sleep and learning',
    script: 'Students often trade sleep for another hour of review. Yet memory studies suggest that sleep helps stabilize newly learned material. The practical lesson is not to study less, but to stop treating sleep as time stolen from study.',
    question: 'What practical lesson does the speaker draw?',
    options: ['Students should stop reviewing.', 'Sleep should be treated as part of learning.', 'Memory cannot improve after study.', 'An extra hour always outweighs sleep.'],
    answer: 1,
    explanation: '结论不是少学，而是不应把睡眠视为从学习中偷走的时间。'
  }
]

export const listeningItems: ContentItem[] = Array.from({ length: 36 }, (_, index) => {
  const seed = listeningSeeds[index % listeningSeeds.length]
  const band = Math.floor(index / listeningSeeds.length)
  return {
    id: `listening-${index + 1}`,
    title: `${seed.topic} · ${['定位', '推断', '主旨'][band]}`,
    label: index < 24 ? '短听力' : '长对话 / 篇章',
    difficulty: band === 0 ? '基础' : band === 1 ? '进阶' : '挑战',
    minutes: index < 24 ? 8 : 14,
    body: '播放后作答。音频不可用时会调用系统英文语音。',
    audioSrc: `/audio/listening/listening-${String((index % listeningSeeds.length) + 1).padStart(2, '0')}.wav`,
    transcript: seed.script,
    question: { id: `lq-${index + 1}`, prompt: seed.question, options: seed.options, answer: seed.answer, explanation: seed.explanation }
  }
})

const readingSeeds = [
  ['Attention residue', 'Switching rapidly between unfinished tasks can leave part of our attention attached to the previous activity. Researchers call this attention residue. The effect is especially strong when the earlier task was interrupted at an uncertain point. A short written note about the next step can reduce the mental cost of switching because it gives the brain a credible place to resume.', 'Why can a written next-step note help?', ['It makes every task shorter.', 'It provides a clear point for later resumption.', 'It prevents all interruptions.', 'It increases uncertainty.'], 1],
  ['Citizen science', 'Large ecological surveys once depended almost entirely on trained specialists. Smartphone platforms now allow volunteers to submit observations at a scale professional teams could never match. The data are not automatically reliable, however. Strong projects combine broad participation with expert verification, clear photographs and repeated observations.', 'What makes citizen-science data more reliable?', ['Replacing experts completely.', 'Accepting every report immediately.', 'Combining participation with verification.', 'Reducing the number of observations.'], 2],
  ['The value of repair', 'Repairing a product can look inefficient when a replacement is cheap. That comparison ignores the knowledge acquired during repair and the environmental cost of disposal. Repair is not always the right choice, but treating replacement price as the only measure hides consequences that appear elsewhere.', 'What assumption does the passage challenge?', ['All products can be repaired.', 'Replacement price is the only relevant cost.', 'Knowledge has no value.', 'Repair is always cheaper.'], 1],
  ['Urban quiet', 'Cities often measure noise by average volume, but residents may be more disturbed by unpredictability than by a steady background sound. A sudden motorcycle at night can matter more than hours of moderate traffic. This suggests that noise policy should consider timing and variation as well as overall levels.', 'What does the author recommend measuring?', ['Only average volume.', 'Timing and variation as well as volume.', 'The number of residents.', 'Daytime traffic alone.'], 1],
  ['Productive disagreement', 'Teams are sometimes advised to avoid conflict in order to work efficiently. Yet suppressing disagreement can make early meetings appear smooth while serious flaws remain untested. Productive disagreement requires a shared question and evidence standards; without those, conflict becomes personal rather than analytical.', 'What condition supports productive disagreement?', ['Personal criticism.', 'A shared question and evidence standards.', 'Avoiding difficult issues.', 'Immediate consensus.'], 1],
  ['Slow data', 'Real-time dashboards create the impression that faster information always improves decisions. Some indicators, however, are meaningful only after seasonal variation or delayed effects become visible. A slower measure can be more useful when it reflects the process being studied rather than the speed of the software.', 'When can a slower measure be preferable?', ['When software is unavailable.', 'When the process requires longer-term context.', 'When no data exist.', 'When decisions have no consequences.'], 1],
  ['Public memory', 'Memorials do more than preserve facts. Their location, scale and material tell visitors whose experience deserves attention. Because those choices can become invisible over time, debates about memorials are also debates about how public memory is organized rather than merely whether history should be remembered.', 'What is the central claim?', ['Memorials are neutral containers of facts.', 'Public memory is shaped by design choices.', 'All historical debates concern materials.', 'Location has no symbolic meaning.'], 1],
  ['Learning by explanation', 'People often discover gaps in their understanding only when they try to explain an idea without notes. Recognition can create a feeling of familiarity, whereas explanation requires relationships between ideas to be made explicit. This is why teaching a concept, even to an imaginary listener, can be a powerful test of learning.', 'Why is explanation a useful learning test?', ['It relies on familiarity alone.', 'It exposes missing relationships between ideas.', 'It removes the need for evidence.', 'It guarantees perfect memory.'], 1]
] as const

export const readingItems: ContentItem[] = Array.from({ length: 24 }, (_, index) => {
  const seed = readingSeeds[index % readingSeeds.length]
  const cycle = Math.floor(index / readingSeeds.length)
  return {
    id: `reading-${index + 1}`,
    title: `${seed[0]} · ${['观点定位', '推断边界', '主旨压缩'][cycle]}`,
    label: ['仔细阅读', '长篇匹配', '词汇理解'][cycle],
    difficulty: cycle === 0 ? '基础' : cycle === 1 ? '进阶' : '挑战',
    minutes: 12,
    body: seed[1],
    question: { id: `rq-${index + 1}`, prompt: seed[2], options: [...seed[3]], answer: seed[4], explanation: '答案必须由原文直接支持；其余选项扩大、缩小或反转了原文边界。' }
  }
})

export const writingPrompts = [
  'Should universities require students to take a course in data literacy?',
  'The value of learning to repair everyday objects',
  'How can students protect deep attention in a connected world?',
  'Is convenience always a sign of progress?',
  'The role of public libraries in digital communities',
  'Why productive disagreement matters in teamwork',
  'How should cities prepare for extreme heat?',
  'What makes feedback useful rather than discouraging?',
  'The benefits and limits of learning with artificial intelligence',
  'Why long-term goals need short feedback cycles',
  'Should volunteer experience be part of university education?',
  'The importance of admitting uncertainty in public communication'
]

export const translationPrompts = [
  '近年来，越来越多的城市开始建设步行友好型社区。规划者不仅关注道路宽度，也重视树荫、座椅和公共交通之间的连接。',
  '中国的传统节气源于人们对季节变化的长期观察。今天，节气仍影响着农业、饮食以及许多地方的文化活动。',
  '公共图书馆正在从借阅场所转变为社区学习空间，为不同年龄的人提供数字资源、讲座和安静的阅读环境。',
  '随着可再生能源的发展，储能技术变得越来越重要，因为太阳能和风能的供应会随天气和时间变化。',
  '许多年轻人通过志愿服务了解社区需求。这种经历不仅能帮助他人，也能培养沟通、合作和解决问题的能力。',
  '保护历史建筑并不意味着拒绝现代生活。合理的改造可以使旧建筑获得新用途，同时保留城市的共同记忆。',
  '科学传播需要准确，也需要清晰。专家如果不能解释证据的局限，公众就很难判断一项结论究竟有多可靠。',
  '近年来，博物馆越来越重视无障碍设计，使视力、听力或行动不便的参观者也能平等地接触文化资源。',
  '减少食物浪费需要个人、餐馆和供应链共同努力。清晰的日期标签和更灵活的份量选择能够改善消费者的决定。',
  '睡眠并不是学习之外的空白时间。研究表明，充足睡眠有助于巩固记忆，并提高第二天的注意力。',
  '数字档案扩大了公众接触历史资料的机会，但扫描文件只是第一步，准确的分类和描述同样不可缺少。',
  '面对复杂问题时，承认不确定性并不会削弱信任。相反，它能帮助人们区分已经得到证实的事实和仍需检验的推测。'
]

export const mockSets = [
  { id: 'mock-1', title: '阶段模考 A · 基线校准', status: '建议第 2 周', minutes: 145 },
  { id: 'mock-2', title: '阶段模考 B · 速度与稳定性', status: '建议第 6 周', minutes: 145 },
  { id: 'mock-3', title: '阶段模考 C · 弱项回测', status: '建议第 10 周', minutes: 145 },
  { id: 'mock-4', title: '阶段模考 D · 考前流程', status: '建议考前 14 天', minutes: 145 }
]
