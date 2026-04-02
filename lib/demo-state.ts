// 演示用的状态管理类型定义
export type PageType = 
  | "splash"         // 加载页
  | "home"           // 首页
  | "login"          // 登录注册页
  | "test-intro"     // 定级测试引导页
  | "test"           // 基础信息收集页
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

export const ALL_PAGES: PageType[] = [
  "splash", "home", "login", "test-intro", "test",
  "level", "level-select", "profile", "study-manage",
  "study-settings", "leave-request", "study-plan",
  "manage-records", "add-advisor", "pre-study",
  "edit-profile", "settings", "account-manage",
  "course-intro",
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
  correctAnswer: number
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
    question: "小朋友今年几岁了？",
    options: ["6岁", "7岁", "8岁", "9岁", "10岁", "11岁", "12岁及以上"],
    correctAnswer: 0
  },
  {
    id: 2,
    question: "小朋友现在读几年级？",
    options: ["一年级", "二年级", "三年级", "四年级", "五年级", "六年级及以上"],
    correctAnswer: 0
  },
  {
    id: 3,
    question: "小朋友学习英语多长时间了？",
    options: ["还没开始学", "半年以内", "半年到1年", "1-2年", "2年以上"],
    correctAnswer: 0
  },
  {
    id: 4,
    question: "小朋友目前的英语学习方式是？",
    options: ["在校课堂学习", "线上英语课程", "线下培训机构", "家长自己教", "还没有系统学习"],
    correctAnswer: 0
  },
  {
    id: 5,
    question: "您希望通过课程重点提升哪方面能力？",
    options: ["英语口语表达", "英语听力理解", "单词和词汇量", "阅读和写作", "综合能力均衡提升"],
    correctAnswer: 0
  }
]
