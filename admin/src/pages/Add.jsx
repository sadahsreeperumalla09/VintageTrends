import { useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";
import ProductForm from "../components/ProductForm";

const Add = ({ adminToken }) => {
  const [submitting, setSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const handleAdd = async (formData) => {
    setSubmitting(true);
    try {
      const response = await axios.post(backendUrl + "/api/product/add", formData, {headers: { token: adminToken }});

      if (response.data.success) {
        toast.success(response.data.message);
        setFormKey((k) => k + 1);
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

  return <ProductForm key={formKey} onSubmit={handleAdd} submitLabel="ADD" submitting={submitting} />;
};

export default Add;
