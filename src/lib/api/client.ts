import { getAccessToken } from "@privy-io/react-auth";
import axios from "axios";

import HttpClient from "@/lib/httpClient";
import { API_URL } from "@/shared/constants";

export const httpClient = new HttpClient(API_URL, axios, () =>
  getAccessToken(),
);
