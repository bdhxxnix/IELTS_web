import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";

export const metadata = { title: "教师与学生使用手册" };

const guides = [
  {
    title: "我是教师",
    steps: [
      "向管理员领取一次性教师激活码，有效期为 48 小时。请勿转发给学生。",
      "在「账号」选择「教师注册」，填写邮箱、密码和激活码，查收并输入邮箱验证码。已有账号请直接登录，在「我的班级」展开「激活教师身份」。已加入其他班级的账号需要先退出或另用教师账号。",
      "进入「教师工作台」修改班名，将 12 位班级邀请码或邀请链接私发给学生。更换邀请码后旧链接失效，已加入的学生不受影响。",
      "点击「刷新数据」，选择学生查看成绩、题型正确率与复习建议。用时和错题题号需要学生额外授权。",
      "在学生报告下布置或撤回作业，查看学生自报的完成状态。展开学生提交的作文，填写评语后保存。",
    ],
  },
  {
    title: "我是学生",
    steps: [
      "打开教师邀请链接，或在「账号」选择「学生注册」。验证邮箱并登录后，在「我的班级」输入班级邀请码。",
      "点击「核对班级」，检查教师姓名与班名，填写昵称后点击「加入班级并分享成绩」。每人同时只能加入一个班级。",
      "登录后完成听力或阅读整套真题并批改。老师可以看到已同步的历史和新成绩、日期及题型统计。点「立即同步」可重试，遇到冲突时先选择保留的版本。",
      "新成员默认只分享成绩。开启完整分享后，老师还可查看用时、错题、作答、草稿、批注和个人资料。可随时暂停完整分享。作业做完后点「标记完成」。只在希望老师批改时粘贴题目与作文并提交，刷新后可查看评语。",
      "撤回作文会删除该副本和评语。退出班级会停止成绩共享并删除班级作文副本和评语，请先另存。暂停完整分享不会撤回单独提交的作文。",
    ],
  },
];

export default function ClassroomGuide() {
  return <MainLayout>
    <article className="mx-auto max-w-4xl px-5 pb-16 pt-28">
      <h1 className="text-3xl font-bold">教师与学生使用手册</h1>
      {guides.map(guide => <section key={guide.title} className="pen-guide mt-6 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-semibold">{guide.title}</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 leading-7">
          {guide.steps.map(step => <li key={step}>{step}</li>)}
        </ol>
      </section>)}
      <p className="my-6 text-sm leading-7">报告按每册每套听读真题最近三次已批改记录计算，未答也计入失分。用时是开始至交卷的间隔，可能包含休息时间。旧版记录可能缺少用时和错题题号。成绩由学生设备同步，适合辅导参考。</p>
      <Link className="ink-link" href="/account">进入账号</Link>
    </article>
  </MainLayout>;
}
