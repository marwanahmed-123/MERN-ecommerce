export enum PaymentStatus {
  PENDING = "PENDING", // Waiting for user action
  PAID = "PAID", // Funds successfully captured
  FAILED = "FAILED", // Card declined, insufficient funds
  REFUNDED = "REFUNDED", // 100% of the money sent back
}
