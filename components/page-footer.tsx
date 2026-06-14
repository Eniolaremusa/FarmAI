"use client";

interface PageFooterProps {
  left: React.ReactNode;
  right: React.ReactNode;
}

export function PageFooter({ left, right }: PageFooterProps) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        background: "#FFFFFF",
        borderTop: "1px solid #F5F5F5",
        padding: "14px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
}
