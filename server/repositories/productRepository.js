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

export const create = async (data) => {
  const collection = db.collection(collectionName);
  const payload = { ...data, created_at: new Date() };
  return collection.insertOne(payload);
};

export const update = async (id, data) => {
  const collection = db.collection(collectionName);
  const _id = new ObjectId(id);
  const payload = { ...data, modified_at: new Date() };
  return collection.updateOne({ _id }, { $set: payload });
};

export const remove = async (id) => {
  const collection = db.collection(collectionName);
  const _id = new ObjectId(id);
  return collection.deleteOne({ _id });
};
