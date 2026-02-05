import express from "express";
import cors from "cors";
import { client } from "./utils/db.js";
import productRoutes from "./routes/productRoutes.js";

const init = async () => {
  await client.connect();
  const app = express();
  const port = 4001;

  // Enable CORS for all origins
  app.use(cors());

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Mount product routes
  app.use("/products", productRoutes);

  app.get("/", (req, res) => {
    res.send("Hello World!");
  });

  app.listen(port, () => {
    console.log(`Server is running at port ${port}`);
  });
};
init();
