export interface GenerateCBSPayload {
  master_id: string;
  manualFileUpload: boolean;
  files?: File[];
  recalculate?: boolean;
  reprocess?: boolean;
}

export const generateCBS = async (
  payload: GenerateCBSPayload,
  algo: string = "Pvt",
) => {
  const formData = new FormData();
  formData.append("master_id", payload.master_id);
  formData.append("manualFileUpload", String(payload.manualFileUpload));

  if (payload.recalculate !== undefined)
    formData.append("recalculate", String(payload.recalculate));
  if (payload.reprocess !== undefined)
    formData.append("reprocess", String(payload.reprocess));

  console.log("payload.files", payload);

  payload.files?.forEach((f) => {
    formData.append("file", f);
  });

  const response = await fetch(`/api/cbs?algo=${algo}`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw error;
  }

  return response.json();
};
