import { IUsersResponse } from "./user";

export interface IListUsersResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: IUsersResponse[]
  support: {url: string, text: string}
}