import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { getAuthToken } from "@/lib/auth/get-auth-token";
import {
  createHttpsAgent,
  getApiConfig,
  buildHeaders,
  handleAxiosError,
} from "@/lib/api/axios-config";
import { convertFormData } from "@/lib/api/form-data-utils";

export async function POST(req: NextRequest) {
  try {
    const { apiBaseUrl, apiKey } = getApiConfig();

    const { searchParams } = new URL(req.url);
    const algo = searchParams.get("algo") || "Pvt";

    const endpoint =
      algo === "SP" ? "/wcaSoleProp/bankstatement" : "/wcaPvtLtd/bankstatement";

    const formData = await req.formData();
    const nodeFormData = await convertFormData(formData);

    const authToken = getAuthToken(req);
    const headers = buildHeaders(apiKey, authToken, nodeFormData.getHeaders());

    const response = await axios.post(
      `${apiBaseUrl}${endpoint}`,
      nodeFormData,
      {
        httpsAgent: createHttpsAgent(),
        headers,
      },
    );

    return NextResponse.json(response.data, { status: response.status });
  } catch (err) {
    const { error, status } = handleAxiosError(err, "Internal Server Error");
    return NextResponse.json({ error }, { status });
  }
}
