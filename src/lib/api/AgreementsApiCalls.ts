import { httpClient } from "@/lib/api/client";
import { handleApiError } from "@/lib/httpClient";
import type {
  ApiAgreementDetail,
  ApiAgreementSummary,
  ApiDeliverableResult,
  ApiReview,
  CreateReviewDto,
  ListAgreementsQueryParams,
  SubmitDeliverableDto,
} from "@/types/api";
import type {
  ApiPaginatedResponse,
  ApiResponse,
  HttpClientInterface,
} from "@/types/http";

export class AgreementsApiCalls {
  constructor(private readonly httpClient: HttpClientInterface) {}

  async list(
    params: ListAgreementsQueryParams,
  ): Promise<ApiPaginatedResponse<ApiAgreementSummary>> {
    const result: ApiPaginatedResponse<ApiAgreementSummary> = {
      status: false,
      data: null,
      meta: null,
      message: "",
    };

    try {
      const searchParams = new URLSearchParams();
      searchParams.set("role", params.role);
      if (params.limit !== undefined) {
        searchParams.set("limit", String(params.limit));
      }
      if (params.offset !== undefined) {
        searchParams.set("offset", String(params.offset));
      }

      const { data } = await this.httpClient.get({
        url: `/agreements?${searchParams.toString()}`,
      });
      const raw = data as ApiPaginatedResponse<ApiAgreementSummary>;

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

  async getByPda(pda: string): Promise<ApiResponse<ApiAgreementDetail>> {
    const result: ApiResponse<ApiAgreementDetail> = {
      status: false,
      data: null,
      message: "",
    };

    try {
      const { data } = await this.httpClient.get({
        url: `/agreements/${encodeURIComponent(pda)}`,
      });
      const raw = data as ApiResponse<ApiAgreementDetail>;

      result.status = Boolean(raw.status);
      result.data = raw.data;
      result.message = raw.message;
      result.errors = raw.errors;
      return result;
    } catch (error) {
      return handleApiError(error, result);
    }
  }

  async submitDeliverable(
    pda: string,
    body: SubmitDeliverableDto,
  ): Promise<ApiResponse<ApiDeliverableResult>> {
    const result: ApiResponse<ApiDeliverableResult> = {
      status: false,
      data: null,
      message: "",
    };

    try {
      const { data } = await this.httpClient.post({
        url: `/agreements/${encodeURIComponent(pda)}/deliverable`,
        body,
      });
      const raw = data as ApiResponse<ApiDeliverableResult>;

      result.status = Boolean(raw.status);
      result.data = raw.data;
      result.message = raw.message;
      result.errors = raw.errors;
      return result;
    } catch (error) {
      return handleApiError(error, result);
    }
  }

  async createReview(
    pda: string,
    body: CreateReviewDto,
  ): Promise<ApiResponse<ApiReview>> {
    const result: ApiResponse<ApiReview> = {
      status: false,
      data: null,
      message: "",
    };

    try {
      const { data } = await this.httpClient.post({
        url: `/agreements/${encodeURIComponent(pda)}/reviews`,
        body,
      });
      const raw = data as ApiResponse<ApiReview>;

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

export const agreementsApi = new AgreementsApiCalls(httpClient);
