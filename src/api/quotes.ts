import type { QuotesResponse } from "../types";
import api from "./axios";

export const getQuotes = (): Promise<QuotesResponse> => api.get("quotes");
