import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";
import ProductForm from "../components/ProductForm";

const Edit = ({ adminToken }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const response = await axios.post(backendUrl + "/api/product/single", {productId: id});

      if (response.data.success) {
        setProduct(response.data.product);
      } 
      else {
        toast.error(response.data.message);
      }
    } 
    catch (error) {
      console.log(error);
      toast.error(error.message);
    } 
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleUpdate = async (formData) => {
    formData.append("productId", id);
    setSubmitting(true);
    try {
      const response = await axios.post(backendUrl + "/api/product/update", formData, {headers:{token:adminToken}});

      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/list");
      } 
      else {
        toast.error(response.data.message);
      }
    } 
    catch (error) {
      console.log(error);
      toast.error(error.message);
    } 
    finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p>Loading product...</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <ProductForm
      initialData={product}
      onSubmit={handleUpdate}
      submitLabel="UPDATE"
      submitting={submitting}
    />
  );
};

export default Edit;
