import {useContext, useEffect, useState} from 'react'
import {useLocation} from 'react-router-dom'
import {ShopContext} from '../context/ShopContext'
import {assets} from '../assets/assets'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'

const Collection = () => {

  const location = useLocation();

  const [showFilter,setShowFilter] = useState(false)
  const [filterProducts,setFilterProducts] = useState([]);

  const [category,setCategory] = useState([])
  const [subCategory,setSubCategory] = useState([])
  const [productType,setProductType] = useState([])

  const [sortType,setSortType] = useState('relevant')

  const {products,search,showSearch} = useContext(ShopContext);

  // URL PARAMS
  useEffect(() => {
    const params = new URLSearchParams(location.search);

    const catParam = params.get('category');
    const subCatParam = params.get('subCategory');
    const typeParam = params.get('productType');

    setCategory(catParam ? [catParam] : []);
    setSubCategory(subCatParam ? [subCatParam] : []);
    setProductType(typeParam ? [typeParam] : []);

  }, [location.search]);

  const toggleCategory = (e) => {
    if(category.includes(e.target.value)){
      setCategory(prev => prev.filter(item => item !== e.target.value))
    } 
    else {
      setCategory(prev => [...prev,e.target.value])
    }
  }

  const toggleSubCategory = (e) => {
    if(subCategory.includes(e.target.value)){
      setSubCategory(prev => prev.filter(item => item !== e.target.value))
    } 
    else {
      setSubCategory(prev => [...prev,e.target.value])
    }
  }

  const toggleProductType = (e) => {
    if(productType.includes(e.target.value)){
      setProductType(prev => prev.filter(item => item !== e.target.value))
    } 
    else {
      setProductType(prev => [...prev,e.target.value])
    }
  }

  // FILTER LOGIC
  const applyFilter = () => {
    let productsCopy = products.slice();

    if(category.length > 0){
      productsCopy = productsCopy.filter(item =>
        category.includes(item.category)
      );
    }

    if(subCategory.length > 0){
      productsCopy = productsCopy.filter(item =>
        subCategory.includes(item.subCategory)
      );
    }

    if(productType.length > 0){
      productsCopy = productsCopy.filter(item =>
        productType.includes(item.productType)
      );
    }

    if (showSearch && search) {
      const searchTerm = search.toLowerCase().trim();

      productsCopy = productsCopy.filter(item => {
        const name = item.name.toLowerCase();
        const category = item.category.toLowerCase();
        const subCategory = item.subCategory.toLowerCase();
        const normalize = (text) => text.replace(/s$/, '').replace(/-/g, '');

        return (
          normalize(name).includes(normalize(searchTerm)) ||
          normalize(category) === normalize(searchTerm) ||
          normalize(subCategory) === normalize(searchTerm)
        );
      });
    }

    setFilterProducts(productsCopy);
  }

  const sortProduct = () => {
    let fpCopy = filterProducts.slice();

    switch(sortType){
      case 'low-high':
        setFilterProducts(fpCopy.sort((a,b)=>(a.price-b.price)));
        break;

      case 'high-low':
        setFilterProducts(fpCopy.sort((a,b)=>(b.price-a.price)));
        break;

      default:
        applyFilter();
        break;
    }
  }

  useEffect(()=>{
    applyFilter();
  },[products,category,subCategory,productType,search,showSearch]);

  useEffect(()=>{
    sortProduct();
  },[sortType])

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>

      <div className='min-w-60'>

        <p onClick={()=>setShowFilter(!showFilter)}
          className='my-2 text-xl flex items-center cursor-pointer gap-2'>
          FILTERS
          <img className={`h-3 sm:hidden ${showFilter ? "rotate-90":""}`}
            src={assets.dropdown_icon} alt=""/>
        </p>

        <div className={`border pl-5 my-3 ${showFilter? "":'hidden'} sm:block`}>
          <p className='mb-3 font-medium'>CATEGORIES</p>

          <label><input type='checkbox' value="Men" checked={category.includes("Men")} onChange={toggleCategory}/> Men</label><br/>
          <label><input type='checkbox' value="Women" checked={category.includes("Women")} onChange={toggleCategory}/> Women</label><br/>
          <label><input type='checkbox' value="Kids" checked={category.includes("Kids")} onChange={toggleCategory}/> Kids</label>
        </div>

        <div className={`border pl-5 my-3 ${showFilter? "":'hidden'} sm:block`}>
          <p className='mb-3 font-medium'>TYPE</p>

          <label><input type='checkbox' value="Topwear" checked={subCategory.includes("Topwear")} onChange={toggleSubCategory}/> Topwear</label><br/>
          <label><input type='checkbox' value="Bottomwear" checked={subCategory.includes("Bottomwear")} onChange={toggleSubCategory}/> Bottomwear</label><br/>
          <label><input type='checkbox' value="Ethnicwear" checked={subCategory.includes("Ethnicwear")} onChange={toggleSubCategory}/> Ethnicwear</label><br/>
          <label><input type='checkbox' value="Winterwear" checked={subCategory.includes("Winterwear")} onChange={toggleSubCategory}/> Winterwear</label>
        </div>

        <div className={`border pl-5 my-3 ${showFilter? "":'hidden'} sm:block`}>
          <p className='mb-3 font-medium'>PRODUCT TYPE</p>

          <label><input type='checkbox' value="Saree" checked={productType.includes("Saree")} onChange={toggleProductType}/> Saree</label><br/>
          <label><input type='checkbox' value="Lehenga" checked={productType.includes("Lehenga")} onChange={toggleProductType}/> Lehenga</label><br/>
          <label><input type='checkbox' value="Shirt" checked={productType.includes("Shirt")} onChange={toggleProductType}/> Shirt</label><br/>
          <label><input type='checkbox' value="Suit" checked={productType.includes("Suit")} onChange={toggleProductType}/> Suit</label><br/>
          <label><input type='checkbox' value="Sherwani" checked={productType.includes("Sherwani")} onChange={toggleProductType}/> Sherwani</label><br/>
          <label><input type='checkbox' value="Dress" checked={productType.includes("Dress")} onChange={toggleProductType}/> Dress</label>
          <label><input type='checkbox' value="Jeans" checked={productType.includes("Jeans")} onChange={toggleProductType}/> Men Jeans</label>
          <label><input type='checkbox' value="Sweater" checked={productType.includes("Sweater")} onChange={toggleProductType}/> Sweater</label>

        </div>

      </div>

      <div className='flex-1'>

        <div className='flex justify-between mb-4'>
          <Title text1={'ALL'} text2={'COLLECTIONS'} />

          <select onChange={(e)=>setSortType(e.target.value)} className='border px-2'>
            <option value="relevant">Relevant</option>
            <option value="low-high">Low to High</option>
            <option value="high-low">High to Low</option>
          </select>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
          {filterProducts.map((item,index)=>(
            <ProductItem key={index} {...item}/>
          ))}
        </div>

      </div>

    </div>
  )
}

export default Collection;