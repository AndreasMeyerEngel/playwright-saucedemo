export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const CHECKOUT_INFO: CheckoutInfo = {
  firstName: "Ronaldinho",
  lastName: "Gaúcho",
  postalCode: "99500000",
} as const;
