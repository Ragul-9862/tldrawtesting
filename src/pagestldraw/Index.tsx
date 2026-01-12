"use client";

import { useState, useRef } from "react";
import dynamic from "next/dynamic"; 
import Sidebar from "@/src/components/layout/Sidebar";

const RegisterTldraw = dynamic(
  () => import("@/src/components/tldraw/RegisterTldraw"),
  { ssr: false }
);

export default function Index() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [gradeData, setGradeData] = useState({ grade: "", subject: "", unit: "" });
  const [importData, setImportData] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = (tldrawData?: any) => {
    const exportData = {
      selected: gradeData,
      tldraw: tldrawData || null,
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `revision_${gradeData.subject || "notes"}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        setGradeData(data.selected || { grade: "", subject: "", unit: "" });
        setImportData(data.tldraw);
      } catch (err) {
        alert("Invalid JSON file");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex items-center gap-4 p-4 bg-white shadow-sm justify-between border-b">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-xl cursor-pointer bg-indigo-500 text-white px-4 py-2 hover:bg-indigo-600 transition"
          >
            {sidebarOpen ? "✕ " : "☰ "}
          </button>
          <h1 className="text-xl font-bold text-gray-800">Quick Revision Notes</h1>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="rounded-xl cursor-pointer border border-green-500 text-green-600 px-4 py-2 hover:bg-green-50 transition font-medium"
          >
            Import
          </button>

          <input
            type="file"
            accept=".json"
            ref={fileInputRef}
            onChange={handleImport}
            className="hidden"
          />
        </div>
      </header>

      <main className="p-4">
        <div className="grid grid-cols-12 gap-4 h-[calc(100vh-120px)]">
          <Sidebar 
            open={sidebarOpen} 
            gradeData={gradeData} 
            setGradeData={setGradeData} 
          />

          <div className={`transition-all duration-300 ${sidebarOpen ? "col-span-9" : "col-span-12"}`}>
            <RegisterTldraw
              onExport={handleExport}
              importData={importData}
            />
          </div>
        </div>
      </main>
    </div>
  );
}