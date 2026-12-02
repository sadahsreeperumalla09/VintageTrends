import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";

const List = ({ adminToken }) => {
  const [list, setList] = useState([]);
  const navigate = useNavigate();

  const fetchList = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/product/list");

      if (response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const removeProduct = async (id) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/product/remove",
        { id },
        { headers: { adminToken } },
      );

      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <>
      <p className="mb-2 text-lg font-semibold">All Product List</p>

      <div className="flex flex-col gap-2">
        <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr_2fr] items-center py-2 px-2 border bg-gray-100 text-sm text-center">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Stock</b>
          <b>Actions</b>
        </div>

        {list.map((item) => (
          <div
            key={item._id}
            className="grid grid-cols-[1fr_3fr_1fr_1fr_1fr_2fr] items-center gap-2 py-2 px-2 border text-sm text-center"
          >
            <div className="flex justify-center items-center">
              <img
                className="w-12 h-12 object-cover rounded"
                src={item.image[0]}
                alt={item.name}
              />
            </div>

            <p>{item.name}</p>

            <p>{item.category}</p>

            <p>
              {currency} {item.price}
            </p>

            <p
              className={`font-medium ${
                item.stock > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {item.stock > 0 ? item.stock : "Out of Stock"}
            </p>

            <div className="flex justify-center gap-2">
              <button
                onClick={() => navigate(`/edit/${item._id}`)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs"
              >
                Edit
              </button>

              <button
                onClick={() => removeProduct(item._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default List;
