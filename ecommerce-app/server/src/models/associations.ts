import User from './User';
import Role from './Role';
import Category from './Category';
import Product from './Product';
import ProductImage from './ProductImage';
import ProductVariant from './ProductVariant';
import Order from './Order';
import OrderItem from './OrderItem';
import Payment from './Payment';
import Refund from './Refund';
import Dispute from './Dispute';
import Shipment from './Shipment';
import TrackingEvent from './TrackingEvent';
import SupportTicket from './SupportTicket';
import ChatMessage from './ChatMessage';
import AdminGroup from './AdminGroup';
import AdminGroupMember from './AdminGroupMember';
import AdminGroupMessage from './AdminGroupMessage';
import FcmToken from './FcmToken';
import Notification from './Notification';

export function setupAssociations(): void {
  // User ↔ Role
  User.belongsTo(Role, { foreignKey: 'roleId', as: 'role' });
  Role.hasMany(User, { foreignKey: 'roleId' });

  // Product ↔ Category
  Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });
  Category.hasMany(Product, { foreignKey: 'categoryId' });

  // Product ↔ Images / Variants
  Product.hasMany(ProductImage, { foreignKey: 'productId', as: 'images' });
  Product.hasMany(ProductVariant, { foreignKey: 'productId', as: 'variants' });
  ProductImage.belongsTo(Product, { foreignKey: 'productId' });
  ProductVariant.belongsTo(Product, { foreignKey: 'productId' });

  // Order ↔ Items
  Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
  OrderItem.belongsTo(Order, { foreignKey: 'orderId' });

  // Order ↔ Payment
  Order.hasMany(Payment, { foreignKey: 'orderId', as: 'payments' });
  Payment.belongsTo(Order, { foreignKey: 'orderId' });

  // Payment ↔ Refund
  Payment.hasMany(Refund, { foreignKey: 'paymentId', as: 'refunds' });
  Refund.belongsTo(Payment, { foreignKey: 'paymentId' });

  // Order ↔ Shipment
  Order.hasOne(Shipment, { foreignKey: 'orderId', as: 'shipment' });
  Shipment.belongsTo(Order, { foreignKey: 'orderId' });

  // Shipment ↔ TrackingEvents
  Shipment.hasMany(TrackingEvent, { foreignKey: 'shipmentId', as: 'events' });
  TrackingEvent.belongsTo(Shipment, { foreignKey: 'shipmentId' });

  // SupportTicket ↔ ChatMessages
  SupportTicket.hasMany(ChatMessage, { foreignKey: 'ticketId', as: 'messages' });
  ChatMessage.belongsTo(SupportTicket, { foreignKey: 'ticketId' });

  // AdminGroup ↔ Members / Messages
  AdminGroup.hasMany(AdminGroupMember, { foreignKey: 'groupId', as: 'members' });
  AdminGroup.hasMany(AdminGroupMessage, { foreignKey: 'groupId', as: 'messages' });
  AdminGroupMember.belongsTo(AdminGroup, { foreignKey: 'groupId' });
  AdminGroupMessage.belongsTo(AdminGroup, { foreignKey: 'groupId' });

  // User ↔ FcmTokens / Notifications
  User.hasMany(FcmToken, { foreignKey: 'userId', as: 'fcmTokens' });
  User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications' });
  FcmToken.belongsTo(User, { foreignKey: 'userId' });
  Notification.belongsTo(User, { foreignKey: 'userId' });
}
