import { useState } from "react";
import Button from "../__atoms/Button";

export default function CommentForm({ onSubmit, placeholder }) {
  const [text, setText] = useState("");

  const send = () => {
    if (!text) return;

    onSubmit(text);
    setText("");
  };

  return (
    <div className="flex gap-2 mt-3">
      <textarea
        className="border p-2 flex-1"
        value={text}
        placeholder={placeholder || "Add a comment..."}
        onChange={(e) => setText(e.target.value)}
      />

      <Button onClick={send}>SEND</Button>
    </div>
  );
}