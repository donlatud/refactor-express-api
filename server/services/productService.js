import * as productRepo from "../repositories/productRepository.js";

export const getAllProducts = async (name, category) => {
  const filter = {};
  if (name) filter.name = new RegExp(name, "i");
  if (category) filter.category = new RegExp(category, "i");
  return productRepo.findAll(filter);
};

export const getProductById = async (id) => {
  return productRepo.findById(id);
};

export const createProduct = async (productData) => {
  // prepare created_at and validate/business rules if needed
  const payload = { ...productData, created_at: new Date() };
  const result = await productRepo.create(payload);
  // return the created document id and the payload (service returns raw result and data)
  return { insertedId: result.insertedId, data: productData };
};

export const updateProduct = async (id, productData) => {
  const payload = { ...productData, modified_at: new Date() };
  const result = await productRepo.update(id, payload);
  return result;
};

export const deleteProduct = async (id) => {
  return productRepo.deleteById(id);
};
