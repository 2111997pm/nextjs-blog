"use client";

import { useState } from "react";
import "../css/EditPost.css";

export default function EditPost({ initialContent, onSave }) {
  const [value, setValue] = useState(initialContent);

  return (
    <>
      <h3 className="edit-post__title">Edit Post</h3>

      <textarea
        className="edit-post__textarea"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <div className="edit-post__actions">
        <button className="save-btn" onClick={() => onSave(value)}>
          ✅ Save
        </button>
      </div>
    </>
  );
}
