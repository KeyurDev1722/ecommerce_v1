import * as Yup from 'yup';

export const shippingAddressSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  phone: Yup.string().required('Phone is required'),
  line1: Yup.string().required('Address line 1 is required'),
  line2: Yup.string().optional(),
  city: Yup.string().required('City is required'),
  state: Yup.string().required('State is required'),
  pincode: Yup.string().required('Pincode is required'),
  country: Yup.string().default('India'),
});

export const checkoutSchema = Yup.object({
  address: shippingAddressSchema,
  paymentProvider: Yup.string().oneOf(['phonepe', 'razorpay', 'stripe', 'cash']).required(),
  notes: Yup.string().optional(),
});
