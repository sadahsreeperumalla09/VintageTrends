import {useEffect, useState} from "react";
import {assets} from "../assets/assets";

const productTypeOptions = {
  Men: {
    Topwear: ["Shirt", "TShirt"],
    Bottomwear: ["Jeans", "Pants", "Shorts", "Trousers"],
    Winterwear: ["Sweater", "Jacket"],
    Ethnicwear: ["Sherwani", "Suit"],
  },

  Women: {
    Topwear: ["Kurti", "TShirt", "Blouse"],
    Bottomwear: ["Jeans", "Skirt", "Leggings"],
    Winterwear: ["Sweater", "Cardigan", "Jacket"],
    Ethnicwear: ["Saree", "Lehenga", "Dress"],
  },

  Kids: {
    Topwear: ["KidBoyShirt", "KidGirlTop"],
    Bottomwear: ["KidBoyShorts", "KidGirlSkirt"],
    Winterwear: ["KidSweater", "KidJacket"],
    Ethnicwear: ["KidGirlGown", "KidGirlDress"],
  },
};

const SIZE_OPTIONS = ["S", "M", "L", "XL", "XXL"];

const getImagePreview = (image) => {
  if (!image) return assets.upload_area;
  if (typeof image === "string") return image;
  return URL.createObjectURL(image);
};

const ProductForm = ({ initialData, onSubmit, submitLabel = "SAVE", submitting = false }) => {
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [productType, setProductType] = useState("");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  useEffect(() => {
    if (!initialData) return;

    setName(initialData.name || "");
    setDescription(initialData.description || "");
    setPrice(initialData.price ?? "");
    setStock(initialData.stock ?? "");
    setCategory(initialData.category || "Men");
    setSubCategory(initialData.subCategory || "");
    setProductType(initialData.productType || "");
    setBestseller(!!initialData.bestseller);
    setSizes(initialData.sizes || []);

    const [img1, img2, img3, img4] = initialData.image || [];
    setImage1(img1 || false);
    setImage2(img2 || false);
    setImage3(img3 || false);
    setImage4(img4 || false);
  }, [initialData]);

  const toggleSize = (size) => {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((item) => item !== size) : [...prev, size],
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("stock", stock);
    formData.append("category", category);
    formData.append("subCategory", subCategory);
    formData.append("productType", productType);
    formData.append("bestseller", bestseller);
    formData.append("sizes", JSON.stringify(sizes));

    if (image1 instanceof File) formData.append("image1", image1);
    if (image2 instanceof File) formData.append("image2", image2);
    if (image3 instanceof File) formData.append("image3", image3);
    if (image4 instanceof File) formData.append("image4", image4);

    await onSubmit(formData);
  };

  const imageSlots = [
    { id: "image1", value: image1, setValue: setImage1 },
    { id: "image2", value: image2, setValue: setImage2 },
    { id: "image3", value: image3, setValue: setImage3 },
    { id: "image4", value: image4, setValue: setImage4 },
  ];

  return (
    <form onSubmit={handleSubmit} className="flex flex-col w-full items-start gap-3">
      <div>
        <p className="mb-2">Upload Image</p>
        <div className="flex gap-2">
          {imageSlots.map(({ id, value, setValue }) => (
            <label htmlFor={id} key={id}>
              <img className="w-20" src={getImagePreview(value)} alt="upload Image" />
              <input
                onChange={(e) => setValue(e.target.files[0])}
                type="file"
                accept="image/*"
                id={id}
                hidden
              />
            </label>
          ))}
        </div>
      </div>

      <div className="w-full">
        <p className="mb-2">Product Name</p>
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          className="w-full max-w-[500px] px-3 py-2"
          type="text"
          placeholder="Type here"
          required
        />
      </div>

      <div className="w-full">
        <p className="mb-2">Product Description</p>
        <textarea
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          className="w-full max-w-[500px] px-3 py-2"
          placeholder="write content here"
          required
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-2 w-full sm:gap-8">
        <div>
          <p className="mb-2">Product Category</p>
          <select
            className="w-full px-3 py-2"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setSubCategory("");
              setProductType("");
            }}
          >
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        <div>
          <p className="mb-2">Subcategory</p>
          <select
            className="w-full px-3 py-2"
            value={subCategory}
            onChange={(e) => {
              setSubCategory(e.target.value);
              setProductType("");
            }}
          >
            <option value="">Select Subcategory</option>
            {productTypeOptions[category] &&
              Object.keys(productTypeOptions[category]).map((subCat) => (
                <option key={subCat} value={subCat}>
                  {subCat}
                </option>
              ))}
          </select>
        </div>

        <div>
          <p className="mb-2">Product Type</p>
          <select
            className="w-full px-3 py-2"
            value={productType}
            onChange={(e) => setProductType(e.target.value)}
          >
            <option value="">Select Type</option>
            {productTypeOptions[category] &&
              productTypeOptions[category][subCategory] &&
              productTypeOptions[category][subCategory].map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
          </select>
        </div>

        <div>
          <p className="mb-2">Product Price</p>
          <input
            onChange={(e) => setPrice(e.target.value)}
            value={price}
            className="w-full px-3 py-2 sm:w-[120px]"
            type="number"
            placeholder="Price"
            required
          />
        </div>

        <div>
          <p className="mb-2">Stock Quantity</p>
          <input
            onChange={(e) => setStock(e.target.value)}
            value={stock}
            className="w-full px-3 py-2 sm:w-[120px]"
            type="number"
            min="0"
            placeholder="Stock"
            required
          />
        </div>
      </div>

      <div>
        <p className="mb-2">Product Sizes</p>
        <div className="flex gap-3">
          {SIZE_OPTIONS.map((size) => (
            <div key={size} onClick={() => toggleSize(size)}>
              <p
                className={`${sizes.includes(size) ? "bg-pink-200" : "bg-slate-200"} px-3 py-1 cursor-pointer`}
              >
                {size}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2 mt-2">
        <input
          onChange={() => setBestseller((prev) => !prev)}
          checked={bestseller}
          type="checkbox"
          id="bestseller"
        />
        <label className="cursor-pointer" htmlFor="bestseller">
          Add to bestseller
        </label>
      </div>

      <button
        className="w-28 py-3 mt-4 bg-black text-white cursor-pointer disabled:opacity-60"
        type="submit"
        disabled={submitting}
      >
        {submitting ? "..." : submitLabel}
      </button>
    </form>
  );
};

export default ProductForm;
