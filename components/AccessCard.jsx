import React from "react";


function AccessCard({ title, icon, color }) {
  return (
    <div className="access-card" style={{ background: color }}>
      <span className="icon">{icon}</span>
      <p>{title}</p>
    </div>
  );
}

export default AccessCard;
