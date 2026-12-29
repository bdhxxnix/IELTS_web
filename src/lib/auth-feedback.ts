export type AuthStep = "password" | "register" | "teacher" | "send" | "reset" | "verify" | "session" | "activate" | "wechat";

const stages = {
  password: "密码登录", register: "学生注册", teacher: "教师注册", send: "发送登录验证码",
  reset: "发送重置邮件", verify: "校验邮箱验证码", session: "读取登录状态",
  activate: "激活教师身份", wechat: "微信授权",
};

// Only display curated messages. SDK errors may contain personal data or request bodies.
export function authFeedback(error: unknown, step: AuthStep, offline = false) {
  const data = (error ?? {}) as Record<string, unknown>;
  const detail = [error, data.code, data.error, data.message, data.error_description,
    data.errorCode, data.status, data.statusCode, data.name].filter(v => typeof v === "string" || typeof v === "number")
    .join(" ").toLowerCase().replace(/[_-]+/g, " ");
  function reason(): [string, string] {
    if (offline) return ["NET01", "设备处于离线状态，请联网后重试。"];
    if (/cors|invalid origin|origin not allowed|domain.*(denied|invalid|allow|whitelist)|安全域名|跨域/.test(detail))
      return ["NET02", "当前域名未获登录服务授权，请联系管理员核对安全域名。"];
    if (/timeout|timed out|aborterror|超时/.test(detail)) return ["NET03", "请求超时，请检查网络后重试。"];
    if (/failed to fetch|network|load failed|网络/.test(detail))
      return ["NET04", "浏览器无法连接登录服务，请检查网络和浏览器拦截设置。若持续失败，请管理员核对安全域名。"];
    if (/rate limit|too many|frequent|429|频繁|请求过多/.test(detail))
      return ["AUTH01", "请求过于频繁，请稍后再试，避免连续点击。"];
    if (/quota|exceed.*limit|额度|配额/.test(detail)) return ["AUTH02", "服务额度已用完，请联系管理员。"];
    if (/captcha|人机验证/.test(detail)) return ["AUTH03", "人机验证未通过，请刷新页面再试。"];
    if (/provider.*disabled|email.*not enabled|login.*disabled|未开启/.test(detail))
      return ["AUTH04", "此登录方式暂未启用，请换用其他方式或联系管理员。"];
    if (/smtp|send.*(fail|error)|email delivery|发送失败/.test(detail))
      return ["MAIL01", "邮件服务发送失败，请稍后重试或使用密码登录。"];
    if (/invalid email|email.*invalid|邮箱格式/.test(detail)) return ["MAIL02", "邮箱格式有误，请检查拼写和空格。"];
    if (/already.*(exist|registered|used)|email exists|user exists|已注册|已存在/.test(detail))
      return ["REG01", step === "teacher" ? "该邮箱已注册，请返回登录，再到「我的班级」激活教师身份。" : "该邮箱已注册，请返回登录或重设密码。"];
    if (/weak password|password.*(short|length|policy|weak)|密码强度|密码长度/.test(detail) ||
        (step !== "password" && /invalid password/.test(detail)))
      return ["REG02", "密码不符合要求，请尝试更长的密码，并组合字母、数字和符号。"];
    if (/user not found|account not found|invalid credentials|wrong password|invalid password|invalid username or password|credentials error/.test(detail))
      return ["AUTH05", step === "password" ? "账号或密码不正确，请检查输入或使用验证码登录。" : "请核对邮箱和登录方式，未注册请先注册。"];
    if (/expired.*(code|otp)|(otp|code).*expired|验证码.*过期/.test(detail))
      return ["OTP01", "邮箱验证码已过期，请返回重新发送。"];
    if (/invalid verification code|invalid otp|otp invalid|验证码.*(错误|无效)/.test(detail))
      return ["OTP02", "邮箱验证码无效，请填写最新邮件中的验证码，勿填教师激活码。"];
    if (/invalid access token|session expired|401/.test(detail)) return ["AUTH06", "登录状态已失效，请重新登录。"];
    if (step === "activate") {
      if (/22p02/.test(detail)) return ["TEACH01", "激活码格式不正确，请完整复制含连字符的教师激活码。"];
      if (/p0002/.test(detail)) return ["TEACH02", "激活码无效、已使用、已过期或与账号不匹配，请联系管理员核对。"];
      if (/unenrolled account required/.test(detail)) return ["TEACH03", "该账号已加入学生班级，请联系管理员核对身份。"];
      if (/23505/.test(detail)) return ["TEACH04", "该账号已有教师身份，请刷新教师工作台。"];
    }
    if (/permission denied|access denied|403/.test(detail)) return ["AUTH07", "登录服务拒绝了请求，请联系管理员检查权限设置。"];
    if (/server error|service error|\b5\d\d\b/.test(detail)) return ["AUTH08", "服务暂时不可用，请稍后再试。"];
    if (/no otp handler/.test(detail)) return ["MAIL03", "未收到验证码验证入口，请稍后重试或改用密码登录。"];
    return ["AUTH09", step === "verify" ? "请核对最新邮件中的验证码，或返回重新发送。" :
      step === "send" ? "未能确认邮件已发送，请稍后重试或改用密码登录。" : "请稍后重试，若持续失败请将错误编号告知管理员。"];
  }
  const [code, hint] = reason();
  return stages[step] + "失败（" + code + "）。" + hint;
}
