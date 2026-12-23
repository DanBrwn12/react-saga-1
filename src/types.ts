export interface Service {
  id: number;
  name: string;
  price: number;
}

export interface ServiceDetails extends Service {
  content: string;
}
