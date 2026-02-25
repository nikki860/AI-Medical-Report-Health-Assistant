import React from "react";

function Message({ sender, text }) {
  return (
    <div style={{ margin: "8px 0" }}>
      <b>{sender}:</b> {text}
    </div>
  );
}

export default Message;
