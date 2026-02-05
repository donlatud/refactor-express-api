import * as productService from "../services/productService.js";

export const getAllProducts = async (req, res) => {
  try {
    const products = await productService.getAllProducts(req.query);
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
    const result = await productService.createProduct(req.body);
    return res.json({ message: `Product Id ${result.insertedId} has been created successfully` });
  } catch (error) {
    return res.status(500).json({ message: `${error}` });
  }
};

export const updateProduct = async (req, res) => {
  try {
    await productService.updateProduct(req.params.id, req.body);
    return res.json({ message: `Product ${req.params.id} has been updated successfully` });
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
