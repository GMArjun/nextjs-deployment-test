export interface GenerateNOAPayload {
  master_id: string;
  manualFileUpload: boolean;
  file?: File;

  recalculate?: boolean;

  historic_files?: File[];
  trade_income?: string;
  employment_income?: string;
  total_income?: string;
  masked_nric?: string;
}

export const generateNOA = async (
  payload: GenerateNOAPayload,
  algo: string = "Pvt",
) => {
  const formData = new FormData();

  if (payload.file) {
    formData.append("file", payload.file);
  }

  formData.append("master_id", payload.master_id);
  formData.append("manualFileUpload", String(payload.manualFileUpload));

  if (payload.recalculate !== undefined) {
    formData.append("recalculate", String(payload.recalculate));
  }

  if (payload.recalculate) {
    if (payload.masked_nric) {
      formData.append("masked_nric", payload.masked_nric);
    }

    if (payload.trade_income) {
      formData.append("trade_income", payload.trade_income);
    }

    if (payload.employment_income) {
      formData.append("employment_income", payload.employment_income);
    }

    if (payload.total_income) {
      formData.append("total_income", payload.total_income);
    }

    if (payload.historic_files?.length) {
      payload.historic_files.forEach((file) => {
        formData.append("historic_files", file);
      });
    }
  }

  const response = await fetch(`/api/noa?algo=${algo}`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const err = await response.json();
    throw err;
  }

  return response.json();
};
