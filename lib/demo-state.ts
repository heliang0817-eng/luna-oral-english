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
    question: "孩子当前的年龄？",
    options: [
      "5岁及以上",
      "6-7岁",
      "8-9岁",
      "10-11岁",
      "12岁及以上",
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
    question: "当前孩子的英语水平？",
    options: [
      "能听懂不会说",
      "能听懂并能说简单单词和句子",
      "能进行简单对话",
      "能流利完成日常对话",
    ],
    selectionType: "single",
  },
  {
    id: 4,
    question: "您想通过本产品帮助孩子提升哪方面的英语能力？",
    options: [
      "勇敢表达：敢于开口说，养成口语习惯",
      "标准发音：掌握地道发音与语感",
      "激发兴趣：增强孩子学习英语的主动性",
      "助力校内：稳步提升学校英语成绩",
      "国际接轨：备考各类国际化英语测评",
    ],
    selectionType: "multiple",
    maxSelections: 2,
  },
]
