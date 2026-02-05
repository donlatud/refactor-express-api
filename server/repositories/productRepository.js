import { ObjectId } from "mongodb";
import { db } from "../utils/db.js";

const COLLECTION = "products";

export async function findAll(query) {
  const collection = db.collection(COLLECTION);
  return collection.find(query).limit(10).toArray();
}

export async function findById(id) {
  const collection = db.collection(COLLECTION);
  const _id = new ObjectId(id);
  return collection.findOne({ _id });
}

export async function create(productData) {
  const collection = db.collection(COLLECTION);
  const result = await collection.insertOne(productData);
  return result.insertedId;
}

export async function update(id, productData) {
  const collection = db.collection(COLLECTION);
  const _id = new ObjectId(id);
  await collection.updateOne({ _id }, { $set: productData });
}

export async function deleteById(id) {
  const collection = db.collection(COLLECTION);
  const _id = new ObjectId(id);
  await collection.deleteOne({ _id });
}
