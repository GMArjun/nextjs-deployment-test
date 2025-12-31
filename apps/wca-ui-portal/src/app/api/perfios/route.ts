import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { getAuthToken } from "@/lib/auth/get-auth-token";
import {
  createHttpsAgent,
  getApiConfig,
  buildHeaders,
  handleAxiosError,
} from "@/lib/api/axios-config";

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    const { apiBaseUrl, apiKey } = getApiConfig();

    const endpoint = "/wcaPvtLtd/getPerfiosReports";

    const authToken = getAuthToken(req);
    const headers = buildHeaders(apiKey, authToken, {
      "Content-Type": "application/json",
    });

    const response = await axios.post(`${apiBaseUrl}${endpoint}`, payload, {
      httpsAgent: createHttpsAgent(),
      headers,
    });

    return NextResponse.json(response.data, { status: response.status });
  } catch (err) {
    const { error, status } = handleAxiosError(err, "Internal Server Error");
    return NextResponse.json({ error }, { status });
  }
}
