"use client";

import { Upload } from "lucide-react";
import { useState, type ChangeEvent } from "react";

const MAX_BYTES = 10 * 1024 * 1024;
const EXTENSIONS =
  ".pdf,.xls,.xlsx,.csv,.doc,.docx,.jpg,.jpeg,.png,.webp,.zip".split(",");

function findProblem(files: File[]) {
  const wrongType = files.find(
    ({ name }) => !EXTENSIONS.some((end) => name.toLowerCase().endsWith(end)),
  );
  if (wrongType) return `${wrongType.name} is not a supported file type.`;
  const total = files.reduce((sum, { size }) => sum + size, 0);
  if (total > MAX_BYTES) return "The files are larger than 10MB in total.";
  return null;
}

/** The invisible file input fills the box, so clicking and dropping both work natively. */
export function FileDropzone({ id, name }: { id: string; name: string }) {
  const [fileNames, setFileNames] = useState<string[]>([]);
  const [problem, setProblem] = useState<string | null>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    const newProblem = findProblem(files);
    if (newProblem) event.target.value = "";
    setProblem(newProblem);
    setFileNames(newProblem ? [] : files.map((file) => file.name));
  };

  return (
    <div className="relative flex min-h-[103px] flex-col items-center justify-center rounded-[11.44px] border-[1.43px] border-dashed border-gray-300 bg-[#fcfdfd] px-4 py-5 text-center font-ui focus-within:border-red-600 hover:border-red-600 xl:py-[15px]">
      <input
        type="file"
        id={id}
        name={name}
        multiple
        accept={EXTENSIONS.join(",")}
        aria-describedby={`${id}-status`}
        onChange={handleChange}
        className="absolute inset-0 size-full cursor-pointer opacity-0"
      />
      <span className="flex size-[34.3px] items-center justify-center rounded-[10px] bg-red-50 text-red-600">
        <Upload aria-hidden className="size-[17.2px]" />
      </span>
      <p className="mt-[6.6px] text-sm font-semibold text-gray-700 xl:text-[10.01px] xl:leading-[14.3px]">
        Drag &amp; Drop files here, or{" "}
        <span className="font-bold text-red-600 underline underline-offset-2">
          browse
        </span>
      </p>
      <p
        id={`${id}-status`}
        aria-live="polite"
        className={`max-w-full text-xs break-words xl:text-[8.58px] xl:leading-[11.44px] ${
          problem
            ? "text-red-600"
            : fileNames.length > 0
              ? "text-gray-700"
              : "text-gray-400"
        }`}
      >
        {problem ??
          (fileNames.join(", ") ||
            "Supports PDF, Excel, Word, images, ZIP files (Max 10MB)")}
      </p>
    </div>
  );
}
