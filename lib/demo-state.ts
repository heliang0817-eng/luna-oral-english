// 演示用的状态管理类型定义
export type PageType = 
  | "splash"         // 加载页
  | "home"           // 首页
  | "login"          // 登录注册页
  | "test-intro"     // 定级测试引导页
  | "test"           // 基础信息收集页
  | "level-confirm"  // 定级确认页
  | "level"          // 级别页
  | "level-select"   // 级别选择页
  | "profile"        // 个人中心页
  | "study-manage"   // 学习管理页
  | "study-settings" // 学习设置页
  | "leave-request"  // 请假申请页
  | "study-plan"     // 学习计划设置页
  | "manage-records" // 管理记录页
  | "add-advisor"    // 添加学习顾问页
  | "pre-study"      // 学前准备页
  | "edit-profile"   // 编辑资料页
  | "settings"       // 设置页
  | "account-manage" // 账户管理页
  | "course-intro"   // 课程介绍页
  | "course-report"  // 课程报告页
  | "post-class-report" // 课后报告页
  | "annual-package" // 年包购买页
  | "trial-claim-success" // 体验包领取成功页

export const ALL_PAGES: PageType[] = [
  "splash", "home", "login", "test-intro", "test",
  "level-confirm",
  "level", "level-select", "profile", "study-manage",
  "study-settings", "leave-request", "study-plan",
  "manage-records", "add-advisor", "pre-study",
  "edit-profile", "settings", "account-manage",
  "course-intro", "course-report", "post-class-report", "annual-package", "trial-claim-success",
]

export interface Student {
  id: string
  name: string
  avatar: string
  age: number
  level?: string
}

export interface Course {
  id: string
  name: string
  level: string
  progress: number
  totalLessons: number
  completedLessons: number
}

export interface TestQuestion {
  id: number
  question: string
  options: string[]
  selectionType?: "single" | "multiple"
  maxSelections?: number
}

// 演示数据
export const demoStudents: Student[] = [
  { id: "1", name: "小明", avatar: "boy1", age: 6, level: "L2" },
  { id: "2", name: "小红", avatar: "girl1", age: 5, level: "L1" },
]

export const demoCourses: Course[] = [
  { id: "1", name: "字母认知", level: "L1", progress: 100, totalLessons: 10, completedLessons: 10 },
  { id: "2", name: "单词启蒙", level: "L1", progress: 80, totalLessons: 15, completedLessons: 12 },
  { id: "3", name: "趣味对话", level: "L1", progress: 40, totalLessons: 12, completedLessons: 5 },
  { id: "4", name: "自然拼读", level: "L2", progress: 0, totalLessons: 20, completedLessons: 0 },
  { id: "5", name: "阅读理解", level: "L2", progress: 0, totalLessons: 18, completedLessons: 0 },
]

export const demoTestQuestions: TestQuestion[] = [
  {
    id: 1,
    question: "孩子目前处于几年级？",
    options: [
      "学龄前",
      "一年级",
      "二年级",
      "三年级",
      "四年级",
      "五年级",
      "六年级及以上",
    ],
    selectionType: "single",
  },
  {
    id: 2,
    question: "孩子英语学习大约持续多久了？",
    options: [
      "零基础",
      "1年以内",
      "1-3年",
      "3年以上",
    ],
    selectionType: "single",
  },
  {
    id: 3,
    question: "听力理解：在不看画面/文字时，孩子能听懂什么？",
    options: [
      "只能听懂单个单词（如：Colors, Animals）",
      "能听懂简单的指令或问候（如：Close your book, Sit down）",
      "能听懂连续的短句或简单的生活场景对话",
      "能听懂有情节的小故事或较复杂的百科描述",
    ],
    selectionType: "single",
  },
  {
    id: 4,
    question: "口语表达：孩子目前的口语输出最接近哪种状态？",
    options: [
      "几乎不开口，或仅能跟读单词",
      "能复述/背诵简单的课文，但无法自主造句",
      "能用简单的句式回答提问（如：I like playing football.）",
      "能够主动表达想法，进行日常对话或简单描述个人经历",
    ],
    selectionType: "single",
  },
  {
    id: 5,
    question: "您目前在孩子英语学习上最大的烦恼是？",
    options: [
      "“哑巴英语”：不敢开口，或者不愿开口",
      "环境匮乏：日常生活中缺乏真实对话场景",
      "发音困扰：发音不准，担心形成中式口音",
      "动力不足：对英语没兴趣，需要家长催促",
      "词汇量少：表达时经常词不达意，词汇储备不足",
    ],
    selectionType: "multiple",
    maxSelections: 3,
  },
]
