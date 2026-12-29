# 写作四项估分

默认构建只开启基础检查和 localhost 的 Ollama。线上 AI 使用 CloudBase 事件函数 gradeEssay 调用 DeepSeek 官方接口。服务端读取 DEEPSEEK_API_KEY，前端只接收运行开关。不要把密钥放入 cloudbaserc.json、前端环境变量或仓库。

## 准备与验证

在仓库根目录使用 Node.js 22，先安装项目依赖。更新题库、图表或评分逻辑后重新打包。

```sh
npm ci --prefix cloudbase/functions/gradeEssay
node scripts/build-essay-function.mjs
node scripts/check-essay.mjs
node scripts/test-essay-function.mjs
```

测试使用固定的模型响应，不能验证模型准确率。真实上线前用有独立评分的作文核对各项误差，并检查 Task 1 双图题及 Task 2 的多问回应。

## 发布顺序

1. 确认目标 PostgreSQL 实例的服务端角色为 service_role。审查并应用 cloudbase/migrations/20261229150000_essay_quota.sql。普通用户无权执行扣次函数。每个账号每天按北京时间可提交三次。发往模型的请求即使超时也会计次，缺少密钥、未登录及输入校验失败不计次。
2. 将 cloudbase/functions/gradeEssay 连同生成的 bundle 与生产依赖作为 Node.js 22 事件函数发布，入口 index.main，超时 65 秒，内存 512 MB。仅允许已登录用户通过 SDK 调用，禁用匿名访问，无需创建公开 HTTP 地址。设置云函数环境变量 DEEPSEEK_API_KEY，确认允许出站访问 api.deepseek.com，并设置费用告警。
3. 使用测试账号确认函数能读取调用者身份、执行限额 RPC、读取图片、返回四项分数并拒绝第四次请求。不要记录正文或请求头。检查隐私提示、服务商数据处理条款和教学材料授权。
4. 通过 NEXT_PUBLIC_ESSAY_AI=true npm run build 构建，在非 localhost 的预览域名验证学生授权、逐句修改和历史记录，再发布静态站点。取消开关并重新构建可隐藏入口，停用函数可停止服务端调用。
