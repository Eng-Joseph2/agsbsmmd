import axios from "axios";
import { useState, useEffect } from "react";

const ProductDisplay = () => {
  const [data, setData] = useState([]);

  const handleRead = () => {
    axios
      .get("http://localhost:9000/product/readproduct")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    handleRead();
  }, []);

  // Save product to localStorage (Cart)
  const StrogeData = (product) => {
    const NewData = JSON.parse(localStorage.getItem("product")) || [];
    NewData.push(product);
    localStorage.setItem("product", JSON.stringify(NewData));
    alert(`${product.name} added to cart ✅`);
  };

  return (
    <div className="flex px-32 space-x-10 py-7">
      {/* Categories */}
      <div className="space-y-10">
        {["Smartphones", "Laptops", "TV", "Desktop"].map((cat, idx) => (
          <div key={idx} className="flex text-2xl items-center">
            <input type="radio" />
            <h1 className="ml-2">{cat}</h1>
          </div>
        ))}
      </div>

      {/* Products */}
      <div className="grid grid-cols-4 gap-6">
        {data.map((e) => (
          <div key={e._id} className="w-[250px] h-[350px] shadow-md">
            <img
              className="w-full h-[250px] object-cover px-3 py-3"
              src={`http://localhost:9000/images/${e.image}`}
              alt={e.name}
            />
            <div className="flex px-2 justify-between">
              <h1>{e.name}</h1>
              <h2>{e.status}</h2>
            </div>
            <div className="flex px-3 justify-between mt-5">
              <h1 className="mt-2">${e.price}</h1>
              <button
                onClick={() => StrogeData(e)}
                disabled={e.status.toLowerCase() !== "available"}
                className={`w-20 h-10 text-xl rounded-lg flex items-center justify-center
                  ${
                    e.status.toLowerCase() === "available"
                      ? "bg-yellow-300 border-2 border-yellow-300 text-white cursor-pointer"
                      : "bg-red-300 border-2 border-red-300 text-black line-through cursor-not-allowed"
                  }
                `}
              >
                Add
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductDisplay;
