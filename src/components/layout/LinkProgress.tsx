"use client";

import { useLinkStatus } from "next/link";
import { createPortal } from "react-dom";

export function LinkProgress() {
  const { pending } = useLinkStatus();
  return pending ? createPortal(
    <span className="route-progress" role="status" aria-label="页面加载中" />, document.body
  ) : null;
}
