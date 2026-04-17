/** Cart line item stored in localStorage and shown on /cart */
export type CartLineItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
};
