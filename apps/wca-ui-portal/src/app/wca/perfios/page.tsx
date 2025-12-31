"use client";

import { useState } from "react";
import { generatePerfiosReport } from "@api-client/api/perfios";
import { LoaderOverlay, TextField, Button } from "@/app/components";

export default function PerfiosReportGeneration() {
  const envName = process.env.NEXT_PUBLIC_ENV_NAME;
  const [master_id, setMasterId] = useState("");
  const [errors, setErrors] = useState<any>({});
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const e: any = {};
    if (!master_id.trim()) e.master_id = "Master ID is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleGenerate = async () => {
    if (!validate()) return;
    setIsLoading(true);

    try {
      setResult("Generating Perfios Report...");

      const res = await generatePerfiosReport({ master_id });
      setResult(JSON.stringify(res, null, 2));
    } catch (err: any) {
      setResult(JSON.stringify(err.response?.data || err.message, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  function RenderResultWithHover({ text }: { text: string }) {
    const urlRegex = /(https?:\/\/[^\s"]+)/g;

    const parts = text.split(urlRegex);

    return (
      <div className="whitespace-pre-wrap wrap-break-word font-mono text-sm">
        {parts.map((part, index) => {
          if (part.match(urlRegex)) {
            return (
              <span key={index} className="relative group inline-block">
                <a
                  href={part}
                  target="_blank"
                  className="text-blue-600 underline break-all"
                >
                  {part}
                </a>
              </span>
            );
          }

          return <span key={index}>{part}</span>;
        })}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full text-sm pt-[56px]">
      {/* Loader */}
      <LoaderOverlay isLoading={isLoading} />
      <div className="fixed w-full z-50 bg-gxs-nebula-500 text-white px-6 py-3 font-semibold text-md shadow-md">
        {envName} Env - Perfios Report Generation
      </div>

      <div className="flex flex-col items-start bg-gxs-milkyway-100 pt-[44px]">
        <div className="p-8 shadow-xs w-full">
          <div className="w-[300px] mb-6">
            <TextField
              label="Master ID"
              placeholder="Enter Master ID"
              value={master_id}
              onChange={(e) => setMasterId(e.target.value)}
              error={errors.master_id}
              showAsterisk
            />
          </div>

          <Button onClick={handleGenerate} disabled={isLoading} size="md">
            {isLoading ? "Generating..." : "Generate Report"}
          </Button>

          <div className="mt-10">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Result
            </label>

            <div className="w-full min-h-[30vh] max-h-[60vh] overflow-y-auto border border-gxs-nebula-100 rounded-md p-3 text-sm bg-gxs-milkyway-500 text-gxs-dark font-mono whitespace-pre-wrap scrollbar-thin scrollbar-thumb-gxs-nebula-100 scrollbar-track-transparent">
              <RenderResultWithHover text={result} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
