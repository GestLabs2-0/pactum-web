import { httpClient } from "@/lib/api/client";
import { handleApiError } from "@/lib/httpClient";
import type {
  ApiUser,
  ApiUserProfile,
  AttestationResponse,
  SyncUserDto,
} from "@/types/api";
import type { ApiResponse, HttpClientInterface } from "@/types/http";

export class UsersApiCalls {
  constructor(private readonly httpClient: HttpClientInterface) {}

  async sync(body: SyncUserDto): Promise<ApiResponse<ApiUser>> {
    const result: ApiResponse<ApiUser> = {
      status: false,
      data: null,
      message: "",
    };

    try {
      const { data } = await this.httpClient.post({
        url: "/users/sync",
        body,
      });
      const raw = data as ApiResponse<ApiUser>;

      result.status = Boolean(raw.status);
      result.data = raw.data;
      result.message = raw.message;
      result.errors = raw.errors;
      return result;
    } catch (error) {
      return handleApiError(error, result);
    }
  }

  async me(): Promise<ApiResponse<ApiUserProfile>> {
    const result: ApiResponse<ApiUserProfile> = {
      status: false,
      data: null,
      message: "",
    };

    try {
      const { data } = await this.httpClient.get({ url: "/users/me" });
      const raw = data as ApiResponse<ApiUserProfile>;

      result.status = Boolean(raw.status);
      result.data = raw.data;
      result.message = raw.message;
      result.errors = raw.errors;
      return result;
    } catch (error) {
      return handleApiError(error, result);
    }
  }

  async issueAttestation(): Promise<ApiResponse<AttestationResponse>> {
    const result: ApiResponse<AttestationResponse> = {
      status: false,
      data: null,
      message: "",
    };

    try {
      const { data } = await this.httpClient.post({
        url: "/users/attestation",
      });
      const raw = data as ApiResponse<AttestationResponse>;

      result.status = Boolean(raw.status);
      result.data = raw.data;
      result.message = raw.message;
      result.errors = raw.errors;
      return result;
    } catch (error) {
      return handleApiError(error, result);
    }
  }
}

export const usersApi = new UsersApiCalls(httpClient);
