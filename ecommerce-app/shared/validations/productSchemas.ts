import * as Yup from 'yup';

export const productSchema = Yup.object({
  name: Yup.string().min(2).required('Product name is required'),
  description: Yup.string().required('Description is required'),
  price: Yup.number().positive().required('Price is required'),
  salePrice: Yup.number().positive().optional(),
  stock: Yup.number().integer().min(0).required('Stock is required'),
  categoryId: Yup.number().required('Category is required'),
  isActive: Yup.boolean().default(true),
});
