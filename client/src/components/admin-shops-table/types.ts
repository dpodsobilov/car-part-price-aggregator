import type { business } from "../../types";

export type TDataType = {
  id: string;
  name: string;
  createdAt: number;
  url: string;
  status: business.ShopStatus;
};
