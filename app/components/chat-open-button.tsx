"use client";

export function ChatOpenButton({
  className,
  label,
}: {
  className: string;
  label: string;
}) {
  return (
    <button
      className={className}
      type="button"
      onClick={() => window.dispatchEvent(new Event("rukn:open-chat"))}
    >
      {label}
      <span aria-hidden="true">↗</span>
    </button>
  );
}
