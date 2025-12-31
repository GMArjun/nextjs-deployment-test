import FormDataNode from "form-data";

/**
 * Converts Next.js FormData to Node.js FormData for axios requests
 * Handles File objects by converting them to Buffers
 * @param formData - Next.js FormData from request
 * @returns Node.js FormData instance
 */
export async function convertFormData(
  formData: FormData,
): Promise<FormDataNode> {
  const nodeFormData = new FormDataNode();

  for (const [key, value] of Array.from(formData.entries())) {
    if (value instanceof File) {
      const arrayBuf = await value.arrayBuffer();
      nodeFormData.append(key, Buffer.from(arrayBuf), {
        filename: value.name,
        contentType: value.type,
      });
    } else {
      nodeFormData.append(key, String(value));
    }
  }

  return nodeFormData;
}
