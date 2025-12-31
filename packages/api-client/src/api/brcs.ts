// packages/api-client/src/api/brcs.ts

export interface GenerateMasterIdPayload {
  uen_number: string;
  deal_app_id: string;
  is_top_up: boolean;
  override: boolean;
  is_gxs_loan: boolean;
}

export const generateMasterId = async (
  payload: GenerateMasterIdPayload,
  algo: string = "Pvt",
) => {
  const response = await fetch("/api/brcs", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...payload, algo }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw error;
  }

  return response.json();
};
