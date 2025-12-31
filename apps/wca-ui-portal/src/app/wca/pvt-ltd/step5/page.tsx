"use client";

import { useState } from "react";
import {
  TextField,
  Button,
  CheckboxField,
  LoaderOverlay,
} from "@/app/components";
import { generateDecisionEngine } from "@api-client/api/decision_engine";

interface Errors {
  master_id?: string;
}

export default function Step5() {
  const envName = process.env.NEXT_PUBLIC_ENV_NAME;

  const [master_id, setMasterId] = useState("");
  const [recalculate, setRecalculate] = useState("False");
  const [errors, setErrors] = useState<Errors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState("");

  const validateForm = (): boolean => {
    const newErrors: Errors = {};
    if (!master_id.trim()) newErrors.master_id = "Master ID is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const payload = {
        master_id,
        recalculate: recalculate === "True",
      };

      const data = await generateDecisionEngine(payload, "Pvt");
      setResult(JSON.stringify(data, null, 2));
    } catch (error: any) {
      setResult(JSON.stringify(error.response?.data || error.message, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full h-full text-sm pt-[56px]">
      {/* Loader */}
      <LoaderOverlay isLoading={isLoading} />

      <div className="fixed w-full z-50 bg-gxs-nebula-500 text-white font-semibold text-md px-6 py-3 shadow-md">
        {envName} Env [Private Limited] - Step 5: Decision Engine
      </div>

      <div className="flex flex-col items-start gap-6 bg-gxs-milkyway-100 pt-[44px]">
        <div className="flex flex-col gap-4 p-8 shadow-xs w-full">
          <div className="w-[200px]">
            <TextField
              label="Master ID"
              placeholder="Enter Master ID"
              value={master_id}
              onChange={(e) => setMasterId(e.target.value)}
              showAsterisk
            />
            {errors.master_id && (
              <p className="text-red-500 text-sm mt-1">{errors.master_id}</p>
            )}
          </div>

          <div className="flex">
            <CheckboxField
              label="Recalculate"
              name="recalculate"
              checked={recalculate === "True"}
              onChange={(e) =>
                setRecalculate(e.target.checked ? "True" : "False")
              }
            />
          </div>

          <div className="col-span-2 mt-2">
            <Button onClick={handleSubmit} disabled={isLoading} size="md">
              Run Decision Engine
            </Button>
          </div>

          <div className="col-span-2 mt-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Result
            </label>
            <div className="w-full min-h-[30vh] max-h-[60vh] overflow-y-auto border border-gxs-nebula-100 rounded-md p-3 text-sm bg-gxs-milkyway-500 text-gxs-dark font-mono whitespace-pre-wrap scrollbar-thin scrollbar-thumb-gxs-nebula-100 scrollbar-track-transparent">
              {result}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
