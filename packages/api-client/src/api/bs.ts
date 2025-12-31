export interface GenerateBSPayload {
  master_id: string;
  recalculate: boolean;
  BSStart: string;
  BSEnd: string;
  scanned_statement: boolean;
  force_perfios_callout: boolean;
  noOfBankAcc: string;
  manualFileUpload: boolean;

  firstEntityBSBank?: string;
  firstPersonalBSBank?: string;
  secondEntityBSBank?: string;
  thirdEntityBSBank?: string;
  fourthEntityBSBank?: string;
  fifthEntityBSBank?: string;

  firstEntityBSFiles?: File[];
  firstPersonalBSFiles?: File[];
  secondEntityBSFiles?: File[];
  thirdEntityBSFiles?: File[];
  fourthEntityBSFiles?: File[];
  fifthEntityBSFiles?: File[];
}

export const generateBS = async (payload: GenerateBSPayload, algo = "Pvt") => {
  const formData = new FormData();

  // Mandatory fields
  formData.append("master_id", payload.master_id);
  formData.append("recalculate", String(payload.recalculate));
  formData.append("BSStart", payload.BSStart);
  formData.append("BSEnd", payload.BSEnd);
  formData.append("scanned_statement", String(payload.scanned_statement));
  formData.append(
    "force_perfios_callout",
    String(payload.force_perfios_callout),
  );
  formData.append("noOfBankAcc", payload.noOfBankAcc);
  formData.append("manualFileUpload", String(payload.manualFileUpload));

  // Append banks dynamically
  const appendBlock = (bankKey: string, fileKey: string) => {
    const payloadRecord = payload as unknown as Record<string, unknown>;
    const bank = payloadRecord[bankKey] as string | undefined;
    const files = payloadRecord[fileKey] as File[] | undefined;

    if (bank) {
      formData.append(bankKey, String(bank));
    }

    if (files && files.length > 0) {
      for (const file of files) {
        formData.append(fileKey, file);
      }
    }
  };

  appendBlock("firstEntityBSBank", "firstEntityBSFiles");
  appendBlock("firstPersonalBSBank", "firstPersonalBSFiles");
  appendBlock("secondEntityBSBank", "secondEntityBSFiles");
  appendBlock("thirdEntityBSBank", "thirdEntityBSFiles");
  appendBlock("fourthEntityBSBank", "fourthEntityBSFiles");
  appendBlock("fifthEntityBSBank", "fifthEntityBSFiles");

  const response = await fetch(`/api/bs?algo=${algo}`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const err = await response.json();
    throw err;
  }

  return response.json();
};
