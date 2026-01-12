"use client";

import Grade from "@/src/components/notesInfo/Grade";

type SidebarProps = {
  open: boolean;
  gradeData: { grade: string; subject: string; unit: string };
  setGradeData: (data: any) => void;
};

export default function Sidebar({ open, gradeData, setGradeData }: SidebarProps) {
  return (
    <>
      {open && (
        <aside
          className="h-full col-span-3 p-6 transition-all duration-300 ease-in-out rounded-2xl 
          bg-white/80 backdrop-blur-xl border border-gray-200 shadow-xl overflow-y-auto"
        >
          <h2 className="mb-6 text-xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Select The Grade
          </h2>
          
          <Grade value={gradeData} onChange={setGradeData} />
          
          {gradeData.unit && (
            <div className="mt-4 p-3 bg-indigo-50 rounded-lg text-xs text-indigo-600 border border-indigo-100">
              <span className="font-bold">Selected:</span> {gradeData.grade} {gradeData.subject} - {gradeData.unit}
            </div>
          )}
        </aside>
      )}
    </>
  );
}