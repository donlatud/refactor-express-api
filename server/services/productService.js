import * as productRepository from "../repositories/productRepository.js";

export async function getAllProducts(name, category) {
  const query = {};
  if (name) {
    query.name = new RegExp(name, "i");
  }
  if (category) {
    query.category = new RegExp(category, "i");
  }
  return productRepository.findAll(query);
}

export async function getProductById(id) {
  return productRepository.findById(id);
}

export async function createProduct(productData) {
  const data = {
    ...productData,
    created_at: new Date(),
  };
  return productRepository.create(data);
}

export async function updateProduct(id, productData) {
  const data = {
    ...productData,
    modified_at: new Date(),
  };
  await productRepository.update(id, data);
}

export async function deleteProduct(id) {
  await productRepository.deleteById(id);
}
