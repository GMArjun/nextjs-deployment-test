export interface DEPayload {
  master_id: string;
  recalculate: boolean;
}

export const generateDecisionEngine = async (
  payload: DEPayload,
  algo: string = "Pvt",
) => {
  const response = await fetch(`/api/decision-engine?algo=${algo}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json();
    throw error;
  }

  return response.json();
};
