"use client";

import { useState } from "react";
import {
  TextField,
  Button,
  UploadContainer,
  CheckboxField,
  LoaderOverlay,
} from "@/app/components";
import { generateCBS } from "@api-client/api/cbs";

interface Step2Form {
  master_id: string;
  recalculate: string;
  reprocess: string;
  manualFileUpload: string;
}

interface Errors {
  master_id?: string;
  fileError?: string;
}

export default function Step2() {
  const envName = process.env.NEXT_PUBLIC_ENV_NAME;

  const [form, setForm] = useState<Step2Form>({
    master_id: "",
    recalculate: "False",
    reprocess: "False",
    manualFileUpload: "False",
  });

  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: checked ? "True" : "False",
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = (): boolean => {
    const newErrors: Errors = {};
    if (!form.master_id.trim()) newErrors.master_id = "Master ID is required";
    if (form.manualFileUpload === "True" && files.length === 0)
      newErrors.fileError = "File is required when Manual Upload is True";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const payload = {
        master_id: form.master_id,
        manualFileUpload: form.manualFileUpload === "True",
        recalculate: form.recalculate === "True",
        reprocess: form.reprocess === "True",
        files: form.manualFileUpload === "True" ? files : [],
      };

      const data = await generateCBS(payload, "Pvt");
      setResult(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setResult(
        JSON.stringify(
          { error: "Upload failed", detail: err.message },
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
      {/* Loader */}
      <LoaderOverlay isLoading={isLoading} />

      <div className="fixed w-full z-50 bg-gxs-nebula-500 text-white px-6 py-3 font-semibold text-md shadow-md">
        {envName} Env [Private Limited] - Step 2: CBS
      </div>

      <div className="gap-6 bg-gxs-milkyway-100 pt-[44px]">
        <div className="p-8">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-6">
              <TextField
                label="Master ID"
                name="master_id"
                value={form.master_id}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, master_id: e.target.value }))
                }
                placeholder="Enter Master ID"
                error={errors.master_id}
                showAsterisk
              />

              <div></div>

              <div className="col-span-2 grid gap-4 w-[650px]">
                <CheckboxField
                  label="Recalculate"
                  name="recalculate"
                  checked={form.recalculate === "True"}
                  onChange={handleChange}
                />

                <CheckboxField
                  label="Reprocess"
                  name="reprocess"
                  checked={form.reprocess === "True"}
                  onChange={handleChange}
                />

                <CheckboxField
                  label="Manual File Upload"
                  name="manualFileUpload"
                  checked={form.manualFileUpload === "True"}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setForm((prev) => ({
                      ...prev,
                      manualFileUpload: checked ? "True" : "False",
                    }));
                    if (!checked) setFiles([]);
                  }}
                />
              </div>
            </div>

            <div className="max-w-[650px]">
              {form.manualFileUpload === "True" && (
                <div className="col-span-2">
                  <UploadContainer
                    accept=".pdf"
                    multiple={true}
                    maxSize={50}
                    onFileSelect={setFiles}
                    onFileRemove={(name) =>
                      setFiles((prev) => prev.filter((f) => f.name !== name))
                    }
                    fileType="Credit Bureau of Singapore"
                  />

                  {errors.fileError && (
                    <p className="text-red-500 text-sm mt-2">
                      {errors.fileError}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="mt-8">
              <Button type="submit" disabled={isLoading} size="md">
                Run CBS
              </Button>
            </div>
          </form>

          <div className="mt-10">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Result
            </label>
            <div className="w-full min-h-[30vh] max-h-[60vh] overflow-y-auto border border-gxs-nebula-100 rounded-md p-3 bg-gxs-milkyway-500 text-sm font-mono whitespace-pre-wrap">
              {result}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
