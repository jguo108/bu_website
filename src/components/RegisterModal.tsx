"use client";

import { mentorCTA } from "@/lib/activities";
import { useEffect, useRef } from "react";
import { ContactCodes } from "./ContactCodes";
import { MaterialIcon } from "./MaterialIcon";
import { useLanguage } from "@/lib/LanguageContext";

export function RegisterModal({
  open,
  assistantOnly = false,
  onClose,
}: {
  open: boolean;
  assistantOnly?: boolean;
  onClose: () => void;
}) {
  const { language, t } = useLanguage();

  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current;
    if (open) node?.showModal();
    return () => node?.close();
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={dialog}
      onCancel={onClose}
      className="fixed m-auto w-full max-w-2xl overflow-visible bg-transparent backdrop:bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-title"
    >
      <button
        type="button"
        tabIndex={-1}
        className="fixed inset-0"
        onClick={onClose}
        aria-label={language === "zh" ? "关闭" : "Close"}
      />
      <div className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto bg-card border border-border p-5 md:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-secondary hover:text-on-surface"
          aria-label={language === "zh" ? "关闭" : "Close"}
        >
          <MaterialIcon name="close" />
        </button>
        <h2 id="register-title" className="text-2xl font-bold pr-8 text-on-surface mb-md">
          {assistantOnly ? mentorCTA[language] : t("register.title")}
        </h2>
        <p className="text-body-md text-secondary mb-lg">
          {assistantOnly ? (language === "zh" ? "扫码添加微信小助手，预约导师交流。" : "Scan to book your conversation on WeChat.") : t("register.desc")}
        </p>
        <ContactCodes assistantOnly={assistantOnly} />
      </div>
    </dialog>
  );
}
