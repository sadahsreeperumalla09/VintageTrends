import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import Title from "./Title";

const collections = [
  {
    label: "Sarees",
    image: assets.sarees,
    params: { category: "Women", productType: "Saree" },
  },
  {
    label: "Shirts",
    image: assets.shirts,
    params: { category: "Men", productType: "Shirt" },
  },
  {
    label: "Lehengas",
    image: assets.lehenga,
    params: { category: "Women", productType: "Lehenga" },
  },
  {
    label: "Children",
    image: assets.kids,
    params: { category: "Kids" },
  },
  {
    label: "Men Suits",
    image: assets.suits,
    params: { category: "Men", productType: "Suit" },
  },
  {
    label: "Sherwani",
    image: assets.sherwani,
    params: { category: "Men", productType: "Sherwani" },
  },
  {
    label: "Women Dresses",
    image: assets.dress,
    params: { category: "Women", productType: "Dress" },
  },
  {
    label: "Sweaters",
    image: assets.sweater,
    params: { productType: "Sweater" },
  },
  {
    label: "Men Jeans",
    image: assets.jeans,
    params: { category: "Men", productType: "Jeans" },
  }
];

const CollectionBoxes = () => {
  const navigate = useNavigate();

  const handleClick = (params) => {
    const query = new URLSearchParams(params).toString();
    navigate(`/collection?${query}`);
  };

  return (
    <div className="w-full bg-[#FAF4EB] py-4">
      <div className="text-center pt-1 pb-2 text-2xl">
        <Title text1={"SHOP BY"} text2={"CATEGORY"} />
      </div>

      <div className="max-w-7xl mx-auto flex gap-5 overflow-x-auto px-4 scrollbar-hide sm:justify-center">
        {collections.map((col) => (
          <button
            key={col.label}
            onClick={() => handleClick(col.params)}
            className="flex-shrink-0 flex flex-col items-center group"
          >
           
            <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full bg-[#FAF4EB] border border-gray-200 shadow-md overflow-hidden flex items-center justify-center group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
              <img
                src={col.image}
                alt={col.label}
                className="w-full h-full object-contain p-2"
              />
            </div>

            <p className="mt-3 text-xs sm:text-sm font-medium text-gray-800 text-center">
              {col.label}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CollectionBoxes;
