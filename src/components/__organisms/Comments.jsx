import { useState, useEffect } from "react";
import Comment from "../__molecules/Comment";
import CommentForm from "../__molecules/CommentForm";

export default function Comments() {
  const [comments, setComments] = useState(() => {
    const saved = localStorage.getItem("comments");
    return saved ? JSON.parse(saved) : [];
  });

  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    localStorage.setItem("comments", JSON.stringify(comments));
  }, [comments]);

  const addComment = (text) => {
    const newComment = {
      id: Date.now(),
      user: "you",
      text,
      avatar: "https://i.pravatar.cc/40?img=3",
      replies: [],
    };

    setComments([...comments, newComment]);
  };

  const replyComment = (id, text) => {
    const newReply = {
      id: Date.now(),
      user: "you",
      text,
      avatar: "https://i.pravatar.cc/40?img=5",
      replies: [],
    };

    const addReply = (list) =>
      list.map((c) =>
        c.id === id
          ? { ...c, replies: [...c.replies, newReply] }
          : { ...c, replies: addReply(c.replies) },
      );

    setComments(addReply(comments));
  };

  const editComment = (id, text) => {
    const update = (list) =>
      list.map((c) =>
        c.id === id ? { ...c, text } : { ...c, replies: update(c.replies) },
      );

    setComments(update(comments));
  };

  const deleteComment = (id) => {
    const remove = (list) =>
      list
        .filter((c) => c.id !== id)
        .map((c) => ({
          ...c,
          replies: remove(c.replies),
        }));

    setComments(remove(comments));
  };

  return (
    <div className="max-w-xl mx-auto mt-4">
      {comments.map((c) => (
        <Comment
          key={c.id}
          comment={c}
          onReply={replyComment}
          onEdit={editComment}
          onDelete={setDeleteId}
        />
      ))}

      <CommentForm onSubmit={addComment} />

      {deleteId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-80">
            <h2 className="font-bold text-lg mb-2">Delete comment</h2>

            <p className="text-gray-500 text-sm mb-4 ">
              Are you sure you want to delete this comment? This will remove the
              comment and can’t be undone.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="bg-[#67727E] text-white px-4 py-2 rounded flex-1"
              >
                NO, CANCEL
              </button>

              <button
                onClick={() => {
                  deleteComment(deleteId);
                  setDeleteId(null);
                }}
                className="bg-[#ED6368] text-white px-4 py-2 rounded flex-1"
              >
                YES, DELETE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
