export const validateProduct = (req, res, next) => {
  const { name, price } = req.body;
  if (!name || price === undefined || price === null) {
    return res.status(400).json({ message: "`name` and `price` are required" });
  }
  if (typeof price !== "number") {
    return res.status(400).json({ message: "`price` must be a number" });
  }
  next();
};
