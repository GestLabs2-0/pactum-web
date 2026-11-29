import { httpClient } from "@/lib/api/client";
import { handleApiError } from "@/lib/httpClient";
import type {
  ApiOfferDetail,
  ApiOfferDraft,
  ApiOfferSummary,
  CreateOfferDraftDto,
  ListOffersQueryParams,
} from "@/types/api";
import type {
  ApiPaginatedResponse,
  ApiResponse,
  HttpClientInterface,
} from "@/types/http";

export class OffersApiCalls {
  constructor(private readonly httpClient: HttpClientInterface) {}

  async createDraft(
    body: CreateOfferDraftDto,
  ): Promise<ApiResponse<ApiOfferDraft>> {
    const result: ApiResponse<ApiOfferDraft> = {
      status: false,
      data: null,
      message: "",
    };

    try {
      const { data } = await this.httpClient.post({
        url: "/offers/draft",
        body,
      });
      const raw = data as ApiResponse<ApiOfferDraft>;

      result.status = Boolean(raw.status);
      result.data = raw.data;
      result.message = raw.message;
      result.errors = raw.errors;
      return result;
    } catch (error) {
      return handleApiError(error, result);
    }
  }

  async list(
    params: ListOffersQueryParams,
  ): Promise<ApiPaginatedResponse<ApiOfferSummary>> {
    const result: ApiPaginatedResponse<ApiOfferSummary> = {
      status: false,
      data: null,
      meta: null,
      message: "",
    };

    try {
      const searchParams = new URLSearchParams();
      searchParams.set("marketplacePda", params.marketplacePda);
      if (params.limit !== undefined) {
        searchParams.set("limit", String(params.limit));
      }
      if (params.offset !== undefined) {
        searchParams.set("offset", String(params.offset));
      }

      const { data } = await this.httpClient.get({
        url: `/offers?${searchParams.toString()}`,
      });
      const raw = data as ApiPaginatedResponse<ApiOfferSummary>;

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

  async getByPda(pda: string): Promise<ApiResponse<ApiOfferDetail>> {
    const result: ApiResponse<ApiOfferDetail> = {
      status: false,
      data: null,
      message: "",
    };

    try {
      const { data } = await this.httpClient.get({
        url: `/offers/${encodeURIComponent(pda)}`,
      });
      const raw = data as ApiResponse<ApiOfferDetail>;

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

export const offersApi = new OffersApiCalls(httpClient);
