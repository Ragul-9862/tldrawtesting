"use client";

// Define the structure of your data
const data: Record<string, Record<string, string[]>> = {
  "Grade 10": {
    Mathematics: ["Algebra", "Geometry", "Trigonometry"],
    Science: ["Physics", "Chemistry", "Biology"],
  },
  "Grade 11": {
    Physics: ["Mechanics", "Thermodynamics"],
    History: ["World War I", "Industrial Revolution"],
  },
};

type GradeProps = {
  value: { grade: string; subject: string; unit: string };
  onChange: (val: { grade: string; subject: string; unit: string }) => void;
};

export default function Grade({ value, onChange }: GradeProps) {
  const { grade, subject, unit } = value;

  // Use optional chaining and fallbacks to prevent "undefined" errors
  const subjects = grade ? Object.keys(data[grade] || {}) : [];
  const units = subject && grade ? data[grade][subject] || [] : [];

  const selectStyles =
    "w-full p-2.5 mb-4 bg-white/50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all appearance-none cursor-pointer text-gray-700";

  return (
    <div className="flex flex-col gap-2">
      {/* Grade Select */}
      <div className="relative">
        <label className="text-xs font-semibold text-gray-500 ml-2 mb-1 block">
          Grade
        </label>
        <select
          className={selectStyles}
          value={grade}
          onChange={(e) =>
            onChange({ grade: e.target.value, subject: "", unit: "" })
          }
        >
          <option value="">Choose Grade</option>
          {Object.keys(data).map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-9 pointer-events-none text-gray-400">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>

      {/* Subject Select */}
      <div className="relative">
        <label className="text-xs font-semibold text-gray-500 ml-2 mb-1 block">
          Subject
        </label>
        <select
          className={`${selectStyles} ${
            !subjects.length ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={!subjects.length}
          value={subject}
          onChange={(e) =>
            onChange({ ...value, subject: e.target.value, unit: "" })
          }
        >
          <option value="">Choose Subject</option>
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-9 pointer-events-none text-gray-400">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>

      {/* Unit Select */}
      <div className="relative">
        <label className="text-xs font-semibold text-gray-500 ml-2 mb-1 block">
          Unit
        </label>
        <select
          className={`${selectStyles} ${
            !units.length ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={!units.length}
          value={unit}
          onChange={(e) => onChange({ ...value, unit: e.target.value })}
        >
          <option value="">Choose Unit</option>
          {units.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-9 pointer-events-none text-gray-400">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
