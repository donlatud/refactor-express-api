import * as productRepo from "../repositories/productRepository.js";

export const getAllProducts = async (query) => {
  const name = query.keywords;
  const category = query.category;
  const filter = {};
  if (name) filter.name = new RegExp(name, "i");
  if (category) filter.category = new RegExp(category, "i");
  return productRepo.findAll(filter, 10);
};

export const getProductById = async (id) => {
  return productRepo.findById(id);
};

export const createProduct = async (data) => {
  return productRepo.create(data);
};

export const updateProduct = async (id, data) => {
  return productRepo.update(id, data);
};

export const deleteProduct = async (id) => {
  return productRepo.remove(id);
};
