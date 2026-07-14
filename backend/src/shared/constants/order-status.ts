export enum OrderStatus {
  PENDING = "PENDING",               // Order received, waiting for payment/vendor acceptance
  PROCESSING = "PROCESSING",         // Vendor is picking and packing
  SHIPPED = "SHIPPED",               // Handed off to logistics
  DELIVERED = "DELIVERED",           // Customer has the item
  CANCELLED = "CANCELLED",           // Cancelled BEFORE shipping
  RETURNED = "RETURNED",             // Sent back AFTER delivery (Replaces REFUNDED)
}