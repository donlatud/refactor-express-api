import * as productService from "../services/productService.js";

const INPUT_FIELDS = ["name", "price", "image", "description", "category"];

function toInputDto(body) {
  return INPUT_FIELDS.reduce((dto, key) => {
    if (body[key] !== undefined) dto[key] = body[key];
    return dto;
  }, {});
}

export async function getAllProducts(req, res) {
  try {
    const name = req.query.keywords;
    const category = req.query.category;
    const allProducts = await productService.getAllProducts(name, category);
    return res.json({ data: allProducts });
  } catch (error) {
    return res.status(500).json({ message: `${error}` });
  }
}

export async function getProductById(req, res) {
  try {
    const { id } = req.params;
    const product = await productService.getProductById(id);
    return res.json({ data: product });
  } catch (error) {
    return res.status(500).json({ message: `${error}` });
  }
}

export async function createProduct(req, res) {
  try {
    const productData = toInputDto(req.body);
    const insertedId = await productService.createProduct(productData);
    return res.json({
      message: `Product Id ${insertedId} has been created successfully`,
    });
  } catch (error) {
    return res.status(500).json({ message: `${error}` });
  }
}

export async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const productData = toInputDto(req.body);
    await productService.updateProduct(id, productData);
    return res.json({
      message: `Movie record ${id} has been updated successfully`,
    });
  } catch (error) {
    return res.status(500).json({ message: `${error}` });
  }
}

export async function deleteProduct(req, res) {
  try {
    const { id } = req.params;
    await productService.deleteProduct(id);
    return res.json({
      message: `Movie record ${id} has been deleted successfully`,
    });
  } catch (error) {
    return res.status(500).json({ message: `${error}` });
  }
}
