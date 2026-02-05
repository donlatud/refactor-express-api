import * as productService from "../services/productService.js";

// helper to pick allowed input fields (Input DTO)
const pickProductInput = (body) => {
  const { name, price, image, description, category } = body || {};
  const dto = { name, price, image, description, category };
  return dto;
};

// helper to build output DTO
const buildProductOutput = (data) => {
  if (!data) return null;
  const { name, price, image, description, category } = data;
  return { name, price, image, description, category };
};

export const getAllProducts = async (req, res) => {
  try {
    const name = req.query.keywords;
    const category = req.query.category;
    const products = await productService.getAllProducts(name, category);
    return res.json({ data: products });
  } catch (error) {
    return res.status(500).json({ message: `${error}` });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await productService.getProductById(req.params.id);
    return res.json({ data: product });
  } catch (error) {
    return res.status(500).json({ message: `${error}` });
  }
};

export const createProduct = async (req, res) => {
  try {
    const input = pickProductInput(req.body);
    const result = await productService.createProduct(input);
    // Return message for compatibility and output DTO
    return res.json({ message: `Product Id ${result.insertedId} has been created successfully`, data: buildProductOutput(result.data) });
  } catch (error) {
    return res.status(500).json({ message: `${error}` });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const input = pickProductInput(req.body);
    await productService.updateProduct(req.params.id, input);
    return res.json({ message: `Product ${req.params.id} has been updated successfully`, data: buildProductOutput(input) });
  } catch (error) {
    return res.status(500).json({ message: `${error}` });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    await productService.deleteProduct(req.params.id);
    return res.json({ message: `Product ${req.params.id} has been deleted successfully` });
  } catch (error) {
    return res.status(500).json({ message: `${error}` });
  }
};
