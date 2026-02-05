import { db } from "../utils/db.js";
import { ObjectId } from "mongodb";

const collectionName = "products";

export const findAll = async (filter = {}, limit = 10) => {
  const collection = db.collection(collectionName);
  return collection.find(filter).limit(limit).toArray();
};

export const findById = async (id) => {
  const collection = db.collection(collectionName);
  const _id = new ObjectId(id);
  return collection.findOne({ _id });
};

export const create = async (productData) => {
  const collection = db.collection(collectionName);
  // repository inserts the given data as-is (service should prepare timestamps)
  return collection.insertOne(productData);
};

export const update = async (id, productData) => {
  const collection = db.collection(collectionName);
  const _id = new ObjectId(id);
  return collection.updateOne({ _id }, { $set: productData });
};

export const deleteById = async (id) => {
  const collection = db.collection(collectionName);
  const _id = new ObjectId(id);
  return collection.deleteOne({ _id });
};
