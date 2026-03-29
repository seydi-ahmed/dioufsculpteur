export interface Product {
    id?: number;
    name: String;
    description: String;
    category: String;
    price: number;
    imageUrl: String;
}

export interface Order {
    id?: number;
    clientName: string;
    clientPhone: string;
    deliveryAddress: string;
    orderDate?: Date;
    totalAmount: number;
    status?: string;
    items: OrderItem[];
}

export interface OrderItem {
    id?: number;
    product: Product;
    quantity: number;
    price: number;
}
