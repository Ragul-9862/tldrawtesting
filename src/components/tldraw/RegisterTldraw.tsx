"use client";

import { Tldraw, Editor } from "tldraw"; 
import "tldraw/tldraw.css";
import { useRef, useEffect } from "react";

type RegisterTldrawProps = {
  onExport?: (data: any) => void;
  importData?: any;
};

export default function RegisterTldraw({ onExport, importData }: RegisterTldrawProps) {
  const editorRef = useRef<Editor | null>(null);

  useEffect(() => {
    if (editorRef.current && importData) {
      try {
    
        editorRef.current.loadSnapshot(importData);
      } catch (error) {
        console.error("Failed to load tldraw snapshot:", error);
      }
    }
  }, [importData]);

  const handleExport = () => {
    if (editorRef.current && onExport) {
      const snapshot = editorRef.current.getSnapshot();
      onExport(snapshot);
    }
  };

  return (
    <div className="h-[80vh] w-full rounded-2xl overflow-hidden border border-gray-200 shadow-lg bg-white relative">
      <Tldraw
        onMount={(editor) => {
          editorRef.current = editor;
          
          if (importData) {
             editor.loadSnapshot(importData);
          }
        }}
      />
      {onExport && (
        <button
          onClick={handleExport}
          className="absolute top-0 right-2 cursor-pointer z-[1000] bg-indigo-500 text-white px-4 py-1 rounded-xl shadow-md hover:bg-indigo-600 transition"
        >
          Export Canvas
        </button>
      )}
    </div>
  );
}