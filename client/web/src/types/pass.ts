export interface Pass {
  id: number;
  name: string;
  description: string;
  features?: any;

  price_24_month?: number;
  price_12_month?: number;
  price_6_month?: number;
  price_3_month?: number;
  price_1_month?: number;

  created_at: string;
  updated_at: string;
}
