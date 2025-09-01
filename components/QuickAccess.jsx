import React from "react";
import AccessCard from "./AccessCard";


function QuickAccess() {
  const items = [
    { title: "Images", icon: "🖼️", color: "#7a5cf1" },
    { title: "Music", icon: "🎵", color: "#6a75f1" },
    { title: "Video", icon: "▶️", color: "#4a90e2" },
    { title: "Docs", icon: "📄", color: "#555" },
    { title: "Apps", icon: "📦", color: "#222" },
    { title: "Download", icon: "⬇️", color: "#111" },
  ];

  return (
    <div className="quick-access">
      {items.map((item, index) => (
        <AccessCard
          key={index}
          title={item.title}
          icon={item.icon}
          color={item.color}
        />
      ))}
    </div>
  );
}

export default QuickAccess;
