import Joi from 'joi';

const addressSchema = Joi.object({
  name:    Joi.string().required(),
  phone:   Joi.string().required(),
  line1:   Joi.string().required(),
  line2:   Joi.string().optional(),
  city:    Joi.string().required(),
  state:   Joi.string().required(),
  pincode: Joi.string().required(),
  country: Joi.string().default('India'),
});

export const createOrderSchema = Joi.object({
  items: Joi.array().items(
    Joi.object({
      productId: Joi.number().required(),
      variantId: Joi.number().optional(),
      qty:       Joi.number().integer().min(1).required(),
    })
  ).min(1).required(),
  address:         addressSchema.required(),
  paymentProvider: Joi.string().valid('phonepe', 'razorpay', 'stripe', 'cash').required(),
  notes:           Joi.string().optional(),
  channel:         Joi.string().valid('online', 'offline').default('online'),
});
