import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useCreateOrder } from '../hooks/useOrders';
import { checkoutSchema } from '@shared/validations/orderSchemas';

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { mutateAsync: createOrder, isPending } = useCreateOrder();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(checkoutSchema),
    defaultValues: { paymentProvider: 'phonepe' },
  });

  const onSubmit = async (data: unknown) => {
    const formData = data as { address: Record<string, string>; paymentProvider: string; notes?: string };
    const orderItems = items.map((i) => ({
      productId: i.product.id,
      variantId: i.variantId,
      qty: i.qty,
    }));
    const result = await createOrder({ ...formData, items: orderItems, channel: 'online' });
    clearCart();
    if (result.payment?.redirectUrl) {
      window.location.href = result.payment.redirectUrl;
    } else {
      navigate(`/order-confirm/${result.order.id}`);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <h2 className="font-semibold text-lg">Shipping Address</h2>
        {(['name', 'phone', 'line1', 'city', 'state', 'pincode'] as const).map((field) => (
          <div key={field}>
            <input
              {...register(`address.${field}`)}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              className="w-full border rounded-lg px-4 py-2"
            />
            {errors.address?.[field] && <p className="text-red-500 text-xs mt-1">{errors.address[field]?.message}</p>}
          </div>
        ))}

        <h2 className="font-semibold text-lg mt-4">Payment Method</h2>
        <select {...register('paymentProvider')} className="w-full border rounded-lg px-4 py-2">
          <option value="phonepe">PhonePe</option>
          <option value="razorpay">Razorpay</option>
          <option value="stripe">Stripe</option>
          <option value="cash">Cash on Delivery</option>
        </select>

        <div className="bg-surface p-4 rounded-xl">
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:opacity-90 disabled:opacity-50"
        >
          {isPending ? 'Placing Order...' : 'Place Order'}
        </button>
      </form>
    </div>
  );
}
