import { httpClient } from "@/lib/api/client";
import { handleApiError } from "@/lib/httpClient";
import type {
  ApiMarketplace,
  ApiMarketplaceDetail,
  ApiMarketplaceRoles,
  MarketplaceQueryParams,
} from "@/types/api";
import type {
  ApiPaginatedResponse,
  ApiResponse,
  HttpClientInterface,
} from "@/types/http";

export class MarketplacesApiCalls {
  constructor(private readonly httpClient: HttpClientInterface) {}

  async list(
    params?: MarketplaceQueryParams,
  ): Promise<ApiPaginatedResponse<ApiMarketplace>> {
    const result: ApiPaginatedResponse<ApiMarketplace> = {
      status: false,
      data: null,
      meta: null,
      message: "",
    };

    try {
      const searchParams = new URLSearchParams();
      if (params?.activeOnly) {
        searchParams.set("activeOnly", params.activeOnly);
      }
      if (params?.limit !== undefined) {
        searchParams.set("limit", String(params.limit));
      }
      if (params?.offset !== undefined) {
        searchParams.set("offset", String(params.offset));
      }
      const query = searchParams.toString();
      const url = query ? `/marketplaces?${query}` : "/marketplaces";

      const { data } = await this.httpClient.get({ url });
      const raw = data as ApiPaginatedResponse<ApiMarketplace>;

      result.status = Boolean(raw.status);
      result.data = raw.data;
      result.meta = raw.meta;
      result.message = raw.message;
      result.errors = raw.errors;
      return result;
    } catch (error) {
      return handleApiError(error, result);
    }
  }

  async getByPda(pda: string): Promise<ApiResponse<ApiMarketplaceDetail>> {
    const result: ApiResponse<ApiMarketplaceDetail> = {
      status: false,
      data: null,
      message: "",
    };

    try {
      const { data } = await this.httpClient.get({
        url: `/marketplaces/${encodeURIComponent(pda)}`,
      });
      const raw = data as ApiResponse<ApiMarketplaceDetail>;

      result.status = Boolean(raw.status);
      result.data = raw.data;
      result.message = raw.message;
      result.errors = raw.errors;
      return result;
    } catch (error) {
      return handleApiError(error, result);
    }
  }

  async getMyRoles(pda: string): Promise<ApiResponse<ApiMarketplaceRoles>> {
    const result: ApiResponse<ApiMarketplaceRoles> = {
      status: false,
      data: null,
      message: "",
    };

    try {
      const { data } = await this.httpClient.get({
        url: `/marketplaces/${encodeURIComponent(pda)}/roles/me`,
      });
      const raw = data as ApiResponse<ApiMarketplaceRoles>;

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

export const marketplacesApi = new MarketplacesApiCalls(httpClient);
