const mongoose = require("mongoose");
const AutoIncrement = require("mongoose-sequence")(mongoose);

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    des: { type: String, required: true },
    quantity: { type: Number, required: true },
    image: { type: String, required: false },
    status: {
      type: String,
      enum: ["available", "non-available"],
      default: "available",
    },
  },
  { timestamps: true }
);

ProductSchema.plugin(AutoIncrement, { inc_field: "id" });
ProductSchema.pre("save", function (next) {
  this.status = this.quantity > 0 ? "Avaible" : "out of stock";
  next();
});

ProductSchema.pre("updateOne", function (next) {
  const update = this.updatedProduct();

  const quantity = update.$set?.quantity;

  if (quantity !== undefined) {
    update.$set.status = quantity > 0 ? "Avaible" : "AutoStock";
  }
  next()
});

module.exports = mongoose.model("Product", ProductSchema);
