export interface BillingInputs {
  first_name: string;
  last_name: string;
  company_name?: string;
  country: string;
  address: string;
  city: string;
  province: string;
  zip_code: string;
  phone: string;
  email: string;
  additional_information?: string;
}
