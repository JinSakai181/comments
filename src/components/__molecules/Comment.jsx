import { useState } from "react";
import CommentForm from "./CommentForm";

export default function Comment({ comment, onReply, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [replying, setReplying] = useState(false);
  const [text, setText] = useState(comment.text);

  return (
    <div className="bg-white p-4 rounded mt-4">
      <div className="flex justify-between mb-2">
        <div className="flex items-center gap-2">
          <b>{comment.user}</b>
        </div>

        <div className="flex gap-2 text-sm">
          <button onClick={() => setReplying(!replying)}>Reply</button>

          <button onClick={() => setEditing(true)}>Edit</button>

          <button onClick={() => onDelete(comment.id)} className="text-red-500">
            Delete
          </button>
        </div>
      </div>

      {editing ? (
        <div>
          <textarea
            className="border w-full p-2"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button
            className="bg-indigo-500 text-white px-3 py-1 rounded mt-2"
            onClick={() => {
              onEdit(comment.id, text);
              setEditing(false);
            }}
          >
            UPDATE
          </button>
        </div>
      ) : (
        <p>{comment.text}</p>
      )}

      {replying && (
        <CommentForm
          placeholder={`Reply to @${comment.user}`}
          onSubmit={(text) => {
            onReply(comment.id, text);
            setReplying(false);
          }}
        />
      )}

      {comment.replies.map((reply) => (
        <div key={reply.id} className="ml-6">
          <Comment
            comment={reply}
            onReply={onReply}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      ))}
    </div>
  );
}
