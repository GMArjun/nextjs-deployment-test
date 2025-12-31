export interface GeneratePerfiosPayload {
  master_id: string;
}

export const generatePerfiosReport = async (
  payload: GeneratePerfiosPayload,
) => {
  const response = await fetch("/api/perfios", {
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
