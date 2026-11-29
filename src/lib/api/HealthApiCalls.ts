import { httpClient } from "@/lib/api/client";
import { handleApiError } from "@/lib/httpClient";
import type { HealthResponse } from "@/types/api";
import type { ApiResponse, HttpClientInterface } from "@/types/http";

export class HealthApiCalls {
  constructor(private readonly httpClient: HttpClientInterface) {}

  async check(): Promise<ApiResponse<HealthResponse>> {
    const result: ApiResponse<HealthResponse> = {
      status: false,
      data: null,
      message: "",
    };

    try {
      const { data } = await this.httpClient.get({ url: "/health" });
      const raw = data as HealthResponse;

      result.status = raw.status === "ok";
      result.data = raw;
      result.message = raw.status;
      return result;
    } catch (error) {
      return handleApiError(error, result);
    }
  }
}

export const healthApi = new HealthApiCalls(httpClient);
