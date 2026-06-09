import { products, createId, currentTime } from "./store";
import { Product, ProductStatus } from "./types";

export function listProducts() {
  return products;
}

export function getProduct(id: string) {
  return products.find((product) => product.id === id) ?? null;
}

export function createProduct(data: Partial<Product>) {
  const newProduct: Product = {
    id: createId(),
    name: data.name ?? "Unnamed Product",
    description: data.description ?? "",
    price: data.price ?? 0,
    stock: data.stock ?? 0,
    status: data.status ?? "DRAFT",
    createdAt: currentTime(),
    updatedAt: currentTime(),
  };

  products.push(newProduct);
  return newProduct;
}

export function updateProduct(id: string, data: Partial<Product>) {
  const product = products.find((item) => item.id === id);
  if (!product) {
    return null;
  }

  product.name = data.name ?? product.name;
  product.description = data.description ?? product.description;
  product.price = data.price ?? product.price;
  product.stock = data.stock ?? product.stock;
  product.status = (data.status as ProductStatus) ?? product.status;
  product.updatedAt = currentTime();

  return product;
}

export function deleteProduct(id: string) {
  const index = products.findIndex((item) => item.id === id);
  if (index === -1) {
    return false;
  }

  products.splice(index, 1);
  return true;
}
