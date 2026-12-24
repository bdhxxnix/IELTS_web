"use client";

import { useEffect, useState } from "react";

export function ExamClock({ minutes }: { minutes: number }) {
  const [remaining, setRemaining] = useState(minutes * 60);
  const [deadline, setDeadline] = useState(0);

  useEffect(() => {
    if (!deadline) return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(left);
      if (!left) setDeadline(0);
    }, 250);
    return () => window.clearInterval(timer);
  }, [deadline]);

  function toggle() {
    if (deadline) setDeadline(0);
    else if (remaining) setDeadline(Date.now() + remaining * 1000);
    else setRemaining(minutes * 60);
  }

  return (
    <button className="exam-clock" onClick={toggle} title="练习倒计时，到时不会自动交卷">
      <b>{String(Math.floor(remaining / 60)).padStart(2, "0")}:{String(remaining % 60).padStart(2, "0")}</b>
      {deadline ? "暂停" : remaining ? "计时" : "重置"}
    </button>
  );
}
