"use client";

import { useState } from "react";
import {
  TextField,
  CheckboxField,
  UploadContainer,
  Button,
  LoaderOverlay,
  SelectField,
} from "@/app/components";
import { generateBS } from "@api-client/api/bs";
import { BANK_OPTIONS } from "../../../constants";
import { DateField } from "@/app/components/Datepicker";

/* ---------------------------------------------
   TYPES
---------------------------------------------- */
type BankKey =
  | "firstEntityBSBank"
  | "firstPersonalBSBank"
  | "secondEntityBSBank"
  | "thirdEntityBSBank"
  | "fourthEntityBSBank"
  | "fifthEntityBSBank";

type FileKey =
  | "firstEntityBSFiles"
  | "firstPersonalBSFiles"
  | "secondEntityBSFiles"
  | "thirdEntityBSFiles"
  | "fourthEntityBSFiles"
  | "fifthEntityBSFiles";

interface FormState {
  master_id: string;
  noOfBankAcc: string;
  recalculate: boolean;
  force_perfios_callout: boolean;
  manualFileUpload: boolean;
  scanned_statement: boolean;
  BSStart: string;
  BSEnd: string;

  firstEntityBSBank: string;
  firstPersonalBSBank: string;
  secondEntityBSBank: string;
  thirdEntityBSBank: string;
  fourthEntityBSBank: string;
  fifthEntityBSBank: string;
}

interface Errors {
  [key: string]: string;
}

/* ---------------------------------------------
   CONFIG: Upload Sections
---------------------------------------------- */

const uploadSections: {
  title: string;
  bankKey: BankKey;
  fileKey: FileKey;
}[] = [
  {
    title: "1st Entity",
    bankKey: "firstEntityBSBank",
    fileKey: "firstEntityBSFiles",
  },
  {
    title: "1st Personal",
    bankKey: "firstPersonalBSBank",
    fileKey: "firstPersonalBSFiles",
  },
  {
    title: "2nd Entity",
    bankKey: "secondEntityBSBank",
    fileKey: "secondEntityBSFiles",
  },
  {
    title: "3rd Entity",
    bankKey: "thirdEntityBSBank",
    fileKey: "thirdEntityBSFiles",
  },
  {
    title: "4th Entity",
    bankKey: "fourthEntityBSBank",
    fileKey: "fourthEntityBSFiles",
  },
  {
    title: "5th Entity",
    bankKey: "fifthEntityBSBank",
    fileKey: "fifthEntityBSFiles",
  },
];

export default function StepBS() {
  const envName = process.env.NEXT_PUBLIC_ENV_NAME;

  /* ---------------------- STATE ---------------------- */

  const [form, setForm] = useState<FormState>({
    master_id: "",
    noOfBankAcc: "",
    recalculate: false,
    force_perfios_callout: false,
    manualFileUpload: false,
    scanned_statement: false,
    BSStart: "",
    BSEnd: "",

    firstEntityBSBank: "",
    firstPersonalBSBank: "",
    secondEntityBSBank: "",
    thirdEntityBSBank: "",
    fourthEntityBSBank: "",
    fifthEntityBSBank: "",
  });

  const [files, setFiles] = useState<Record<FileKey, File[]>>({
    firstEntityBSFiles: [],
    firstPersonalBSFiles: [],
    secondEntityBSFiles: [],
    thirdEntityBSFiles: [],
    fourthEntityBSFiles: [],
    fifthEntityBSFiles: [],
  });

  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  /* ---------------------- VALIDATION ---------------------- */

  const validateForm = () => {
    const e: Errors = {};

    if (!form.master_id.trim()) e.master_id = "Required";
    if (!form.noOfBankAcc.trim()) e.noOfBankAcc = "Required";
    if (!form.BSStart.trim()) e.BSStart = "Required";
    if (!form.BSEnd.trim()) e.BSEnd = "Required";

    if (form.manualFileUpload && files.firstEntityBSFiles.length === 0) {
      e.firstEntityBSFiles = "At least one file required";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* ---------------------- UPDATE FILES ---------------------- */

  const updateFiles = (key: FileKey, value: File[]) => {
    setFiles((prev) => ({ ...prev, [key]: value }));
  };

  const runBS = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    const payload: any = {
      master_id: form.master_id,
      recalculate: form.recalculate,
      BSStart: form.BSStart,
      BSEnd: form.BSEnd,
      scanned_statement: form.scanned_statement,
      force_perfios_callout: form.force_perfios_callout,
      noOfBankAcc: form.noOfBankAcc,
      manualFileUpload: form.manualFileUpload,
    };

    if (form.manualFileUpload) {
      uploadSections.forEach(({ bankKey, fileKey }) => {
        payload[bankKey] = form[bankKey];
        payload[fileKey] = files[fileKey];
      });
    }

    try {
      const res = await generateBS(payload, "SP");
      setResult(JSON.stringify(res, null, 2));
    } catch (err: any) {
      setResult(JSON.stringify(err.response?.data || err.message, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  /* ---------------------- UI ---------------------- */

  return (
    <div className="relative w-full h-full text-sm pt-[56px]">
      <LoaderOverlay isLoading={isLoading} />

      <div className="fixed w-full z-50 bg-gxs-nebula-500 text-white px-6 py-3 font-semibold text-md shadow-md">
        {envName} Env [Sole Proprietor] - Step 3: BS
      </div>

      <div className="flex flex-col bg-gxs-milkyway-100 pt-[44px]">
        {/* ------------ MAIN FORM CARD ------------ */}
        <div className="grid grid-cols-2 gap-6 p-8 w-[750px]">
          <TextField
            label="Master ID"
            placeholder="Enter Master ID"
            value={form.master_id}
            onChange={(e) => setForm({ ...form, master_id: e.target.value })}
            error={errors.master_id}
            showAsterisk
          />

          <TextField
            label="No. of Bank Accounts"
            placeholder="Enter No. of Bank"
            value={form.noOfBankAcc}
            onChange={(e) => setForm({ ...form, noOfBankAcc: e.target.value })}
            error={errors.noOfBankAcc}
            showAsterisk
          />

          <DateField
            label="BS Start Date"
            value={form.BSStart}
            onChange={(val) => setForm({ ...form, BSStart: val })}
            error={errors.BSStart}
            showAsterisk
            max={form.BSEnd || undefined}
          />

          <DateField
            label="BS End Date"
            value={form.BSEnd}
            onChange={(val) => setForm({ ...form, BSEnd: val })}
            error={errors.BSEnd}
            showAsterisk
            min={form.BSStart || undefined}
          />
        </div>

        <div className="grid gap-4 px-8">
          <CheckboxField
            label="Recalculate"
            checked={form.recalculate}
            onChange={(e) =>
              setForm({ ...form, recalculate: e.target.checked })
            }
          />

          <CheckboxField
            label="Force Perfios Callout"
            checked={form.force_perfios_callout}
            onChange={(e) =>
              setForm({ ...form, force_perfios_callout: e.target.checked })
            }
          />

          <CheckboxField
            label="Scanned Statement"
            checked={form.scanned_statement}
            onChange={(e) =>
              setForm({ ...form, scanned_statement: e.target.checked })
            }
          />

          <CheckboxField
            label="Manual File Upload"
            checked={form.manualFileUpload}
            onChange={(e) =>
              setForm({ ...form, manualFileUpload: e.target.checked })
            }
          />
        </div>

        {/* ------------ FILE UPLOAD: HORIZONTAL SCROLL CARD ------------ */}
        <div className="flex flex-col bg-gxs-milkyway-100">
          {form.manualFileUpload && (
            <div className="w-full">
              <div className="px-6 pt-6">
                <h2 className="font-semibold text-md mb-4">
                  Upload Bank Statements
                </h2>

                {/* Horizontal Scroll */}
                <div className="relative w-full overflow-x-auto pb-4 pr-2 scrollbar-thin">
                  <div className="inline-flex gap-6 min-w-max">
                    {uploadSections.map(({ title, bankKey, fileKey }, idx) => (
                      <div
                        key={idx}
                        className="min-w-[350px] max-w-[420px] bg-white rounded-lg p-4 border shadow-xs flex flex-col flex flex-col overflow-visible"
                      >
                        <h3 className="font-semibold mb-2">
                          {title}
                          {bankKey === "firstEntityBSBank" && (
                            <span className="text-red-500"> *</span>
                          )}
                        </h3>

                        <SelectField
                          label={`${title} Bank`}
                          options={BANK_OPTIONS}
                          placeholder="Select Bank"
                          value={form[bankKey]}
                          onChange={(e) =>
                            setForm({ ...form, [bankKey]: e.target.value })
                          }
                        />

                        <div className="mt-3 flex-1">
                          <UploadContainer
                            accept=".pdf"
                            multiple
                            maxSize={50}
                            onFileSelect={(f) => updateFiles(fileKey, f)}
                            onFileRemove={() => updateFiles(fileKey, [])}
                            fileType="Bank Statements"
                          />
                        </div>

                        {errors[fileKey] && (
                          <p className="text-red-500 text-sm mt-1">
                            {errors[fileKey]}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="px-8 mt-6">
          <Button onClick={runBS} disabled={isLoading} size="md">
            Run Bank Statements
          </Button>
        </div>

        {/* ------------ RESULT ------------ */}
        <div className="mt-10 px-8">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Result
          </label>

          <div className="w-full min-h-[30vh] max-h-[60vh] overflow-y-auto border border-gxs-nebula-100 rounded-md p-3 text-sm bg-gxs-milkyway-500 text-gxs-dark font-mono whitespace-pre-wrap scrollbar-thin scrollbar-thumb-gxs-nebula-100 scrollbar-track-transparent">
            {result}
          </div>
        </div>
      </div>
    </div>
  );
}
