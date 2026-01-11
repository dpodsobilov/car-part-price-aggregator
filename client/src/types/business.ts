export enum ShopStatus {
  enabled = "ENABLED",
  disabled = "DISABLED",
  error = "ERROR",
}

export interface IProductDto {
  id: string;
  name: string;
  model: string;
  brand: string;
}
