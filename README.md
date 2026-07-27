# [BRAND_NAME] — 雅思冲刺诊断与个性化辅导平台

一个面向中国雅思考生的前端原型平台，帮助学生通过免费诊断识别写作和口语中的瓶颈，并获得针对性的教师反馈和一对一冲刺方案。

## 技术栈

- **框架:** Next.js 15 (App Router)
- **语言:** TypeScript
- **样式:** Tailwind CSS v4
- **动画:** Motion (fka Framer Motion)
- **图标:** @phosphor-icons/react
- **表单:** React Hook Form + Zod
- **字体:** Geist Sans + Noto Sans SC + Geist Mono

## 快速开始

```bash
npm install
npm run dev
```

访问 http://localhost:3000

## 项目结构

```
src/
├── app/                    # Next.js App Router 页面
│   ├── page.tsx            # 首页（11个板块）
│   ├── assessment/         # 免费冲刺诊断
│   │   └── result/         # 诊断报告
│   ├── services/           # 服务页面
│   │   ├── writing/        # 作文精批
│   │   ├── speaking/       # 口语模考
│   │   └── one-to-one/     # 一对一课程
│   ├── login/              # 登录（占位）
│   ├── privacy/            # 隐私政策
│   ├── terms/              # 用户协议
│   └── refund-policy/      # 退款政策
│
├── components/
│   ├── layout/             # Nav, Footer, MainLayout
│   ├── home/               # 首页板块组件
│   ├── assessment/         # 诊断流程组件
│   ├── result/             # 诊断报告组件
│   ├── shared/             # 通用UI原语
│   └── services/           # 服务页组件
│
├── lib/
│   ├── constants.ts        # 品牌占位符
│   ├── types/              # TypeScript 类型
│   ├── mock-data.ts        # 模拟数据
│   ├── assessment-schema.ts # Zod 验证
│   ├── storage.ts          # localStorage 工具
│   └── analytics.ts        # 分析事件桩
│
└── hooks/                  # 自定义 Hook
```

## 可编辑占位符

所有品牌和价格信息集中在一处（`src/lib/constants.ts`）：

- `[BRAND_NAME]` — 品牌名称
- `[ESSAY_PRICE]` — 作文精批价格
- `[SPEAKING_PRICE]` — 口语模考价格
- `[ONE_TO_ONE_PRICE]` — 一对一课程价格
- `[CONTACT_INFORMATION]` — 客服联系方式
- `[RETURN_TIME]` — 精批返回时间

## 设计系统

详见 [DESIGN.md](./DESIGN.md) — 包含完整的色彩、字体、间距、动画和组件规范。

## 当前状态

**原型阶段。** 所有数据为模拟数据，已明确标注。功能包括：

- 完整首页（11个板块）
- 6步诊断流程（带表单验证）
- 音频录制与播放
- 文件拖拽上传
- 模拟诊断报告（含技能雷达图、瓶颈分析、优先计划）
- 响应式设计（桌面端 + 平板 + 手机）
- localStorage 草稿保存
- 中文本地化

## 后续计划

- [ ] 接入真实后端API
- [ ] 微信登录集成
- [ ] 微信支付集成
- [ ] 真实学生案例替换占位评价
- [ ] 教师反馈系统
- [ ] 课程预约与日历
