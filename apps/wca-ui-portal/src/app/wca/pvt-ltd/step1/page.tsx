"use client";

import { useState } from "react";
import {
  TextField,
  Button,
  CheckboxField,
  LoaderOverlay,
} from "@/app/components";
import { generateMasterId } from "@api-client/api/brcs";

interface Errors {
  uen_number?: string;
  deal_app_id?: string;
  override?: string;
  is_top_up?: string;
  is_gxs_loan?: string;
}

export default function Step1() {
  const envName = process.env.NEXT_PUBLIC_ENV_NAME;

  const [uen_number, setUenNumber] = useState("");
  const [deal_app_id, setDealAppId] = useState("");
  const [override, setOverride] = useState("False");
  const [is_top_up, setIsTopUp] = useState("False");
  const [is_gxs_loan, setIs_Gxs_Loan] = useState("False");
  const [isLoading, setIsLoading] = useState(false);

  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState("");

  const validateForm = (): boolean => {
    const newErrors: Errors = {};

    if (!uen_number.trim()) newErrors.uen_number = "UEN is required";
    if (!deal_app_id.trim()) newErrors.deal_app_id = "Deal App ID is required";
    if (!override.trim()) newErrors.override = "Please select Override value";
    if (!is_top_up.trim())
      newErrors.is_top_up = "Please select Is Top Up value";
    if (!is_gxs_loan.trim())
      newErrors.is_gxs_loan = "Please select is_gxs_loan value";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    setIsLoading(true);

    try {
      const payload = {
        uen_number,
        deal_app_id,
        override: override === "True",
        is_top_up: is_top_up === "True",
        is_gxs_loan: is_gxs_loan === "True",
      };

      const data = await generateMasterId(payload, "Pvt");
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
        {envName} Env [Private Limited] - Step 1: BRCS
      </div>

      <div className="gap-6 bg-gxs-milkyway-100 pt-[44px]">
        <div className="p-8">
          <div className="grid grid-cols-2 gap-6 mb-6 w-[650px]">
            <div>
              <TextField
                label="UEN"
                placeholder="Enter UEN number"
                value={uen_number}
                onChange={(e) => setUenNumber(e.target.value)}
                showAsterisk
              />
              {errors.uen_number && (
                <p className="text-red-500 text-sm mt-1">{errors.uen_number}</p>
              )}
            </div>

            <div>
              <TextField
                label="Deal App ID"
                placeholder="Enter deal application ID"
                value={deal_app_id}
                onChange={(e) => setDealAppId(e.target.value)}
                showAsterisk
              />
              {errors.deal_app_id && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.deal_app_id}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 mb-6 w-[500px]">
            <div className="flex items-end">
              <CheckboxField
                label="Override"
                name="override"
                checked={override === "True"}
                onChange={(e) =>
                  setOverride(e.target.checked ? "True" : "False")
                }
              />
              {errors.override && (
                <p className="text-red-500 text-sm mt-1 absolute">
                  {errors.override}
                </p>
              )}
            </div>

            <div className="flex items-end">
              <CheckboxField
                label="Is Top Up"
                name="is_top_up"
                checked={is_top_up === "True"}
                onChange={(e) =>
                  setIsTopUp(e.target.checked ? "True" : "False")
                }
              />
              {errors.is_top_up && (
                <p className="text-red-500 text-sm mt-1 absolute">
                  {errors.is_top_up}
                </p>
              )}
            </div>

            <div className="flex items-end">
              <CheckboxField
                label="Is GXS Loan"
                name="is_gxs_loan"
                checked={is_gxs_loan === "True"}
                onChange={(e) =>
                  setIs_Gxs_Loan(e.target.checked ? "True" : "False")
                }
              />
              {errors.is_gxs_loan && (
                <p className="text-red-500 text-sm mt-1 absolute">
                  {errors.is_gxs_loan}
                </p>
              )}
            </div>
          </div>

          {/* --- Submit Button --- */}
          <Button onClick={handleSubmit} size="md">
            Generate Master ID
          </Button>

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
