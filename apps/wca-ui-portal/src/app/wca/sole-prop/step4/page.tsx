"use client";

import { useState } from "react";
import {
  TextField,
  Button,
  UploadContainer,
  CheckboxField,
  LoaderOverlay,
} from "@/app/components";
import { generateNOA } from "@api-client/api/noa";

interface NOAForm {
  master_id: string;
  masked_nric: string;
  trade_income: string;
  employment_income: string;
  total_income: string;
  manualFileUpload: string;
  recalculate: string;
}

interface Errors {
  master_id?: string;
  noaFile?: string;
}

export default function Step4() {
  const envName = process.env.NEXT_PUBLIC_ENV_NAME;

  const [form, setForm] = useState<NOAForm>({
    master_id: "",
    masked_nric: "",
    trade_income: "",
    employment_income: "",
    total_income: "",
    manualFileUpload: "False",
    recalculate: "False",
  });

  const [files, setFiles] = useState<File[]>([]);
  const [historicFiles, setHistoricFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleFileSelect = (selected: File[]) => {
    setFiles(selected);
    setErrors((prev) => ({ ...prev, noaFile: "" }));
  };

  const handleFileRemove = (fileName: string) => {
    setFiles((prev) => prev.filter((f) => f.name !== fileName));
  };

  const handleHistoricFileSelect = (selected: File[]) => {
    setHistoricFiles(selected);
  };

  const handleHistoricFileRemove = (fileName: string) => {
    setHistoricFiles((prev) => prev.filter((f) => f.name !== fileName));
  };

  const validateForm = () => {
    const newErrors: Errors = {};

    if (!form.master_id.trim()) {
      newErrors.master_id = "Master ID is required";
    }

    if (form.manualFileUpload === "True" && files.length === 0) {
      newErrors.noaFile = "NOA File is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const manual = form.manualFileUpload === "True";
      const recalc = form.recalculate === "True";

      const payload = {
        master_id: form.master_id,
        manualFileUpload: manual,
        file: manual ? files[0] : undefined,

        recalculate: recalc,

        masked_nric: recalc ? form.masked_nric || undefined : undefined,
        trade_income: recalc ? form.trade_income || undefined : undefined,
        employment_income: recalc
          ? form.employment_income || undefined
          : undefined,
        total_income: recalc ? form.total_income || undefined : undefined,
        historic_files: recalc ? historicFiles : undefined,
      };

      const res = await generateNOA(payload, "SP");

      setResult(JSON.stringify(res, null, 2));
    } catch (err: any) {
      setResult(
        JSON.stringify(
          {
            error: true,
            message: err?.response?.data || err.message,
          },
          null,
          2,
        ),
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full h-full text-sm pt-[56px]">
      <LoaderOverlay isLoading={isLoading} />

      <div className="fixed w-full z-50 bg-gxs-nebula-500 text-white font-semibold text-md px-6 py-3 shadow-md">
        {envName} Env [Sole Proprietor] - Step 4: NOA
      </div>

      <div className="bg-gxs-milkyway-100 pt-[44px]">
        <div className="p-8 shadow-xs">
          <form
            className="grid grid-cols-2 gap-6 max-w-[650px]"
            onSubmit={handleSubmit}
          >
            {/* Master ID */}
            <TextField
              label="Master ID"
              placeholder="Enter Master ID"
              value={form.master_id}
              onChange={(e) =>
                setForm((p) => ({ ...p, master_id: e.target.value }))
              }
              error={errors.master_id}
              showAsterisk
            />
            <div />
            <div className="col-span-2 grid gap-4 mt-2">
              <div>
                <CheckboxField
                  label="Manual File Upload"
                  checked={form.manualFileUpload === "True"}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      manualFileUpload: e.target.checked ? "True" : "False",
                    }))
                  }
                />

                {form.manualFileUpload === "True" && (
                  <div className="col-span-2">
                    <UploadContainer
                      accept=".pdf"
                      multiple={false}
                      maxSize={50}
                      onFileSelect={handleFileSelect}
                      onFileRemove={handleFileRemove}
                      fileType="Notice of Assessment"
                    />
                    {errors.noaFile && (
                      <p className="text-red-500 text-sm">{errors.noaFile}</p>
                    )}
                  </div>
                )}
              </div>

              <CheckboxField
                label="Recalculate"
                checked={form.recalculate === "True"}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    recalculate: e.target.checked ? "True" : "False",
                  }))
                }
              />
            </div>

            {form.recalculate === "True" && (
              <>
                <TextField
                  label="Masked NRIC"
                  placeholder="Enter Masked NRIC"
                  value={form.masked_nric}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, masked_nric: e.target.value }))
                  }
                />

                <TextField
                  label="Trade Income"
                  placeholder="Enter Trade Income"
                  value={form.trade_income}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, trade_income: e.target.value }))
                  }
                />

                <TextField
                  label="Employment Income"
                  placeholder="Enter Employment Income"
                  value={form.employment_income}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      employment_income: e.target.value,
                    }))
                  }
                />

                <TextField
                  label="Total Income"
                  placeholder="Enter Total Income"
                  value={form.total_income}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, total_income: e.target.value }))
                  }
                />

                <div className="col-span-2">
                  <p className="font-semibold mb-2">
                    Upload Historic NOA Files
                  </p>
                  <UploadContainer
                    accept=".pdf"
                    multiple
                    maxSize={50}
                    onFileSelect={handleHistoricFileSelect}
                    onFileRemove={handleHistoricFileRemove}
                    fileType="Historic Notice of Assessment"
                  />
                </div>
              </>
            )}

            <div className="col-span-2">
              <Button type="submit" size="md">
                Run NOA
              </Button>
            </div>
          </form>

          <div className="mt-10">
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
