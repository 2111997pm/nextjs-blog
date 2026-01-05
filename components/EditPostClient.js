"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import "../css/EditPost.css";

const EditPost = dynamic(() => import("./EditPost"), {
  ssr: false,
});

export default function EditPostClient({ content, onSave }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="edit-post">
      <button className="edit-btn" onClick={() => setOpen(true)}>
        ✏️ Edit
      </button>

      {open && (
        <EditPost
          initialContent={content}
          onSave={(updated) => {
            onSave(updated);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}
