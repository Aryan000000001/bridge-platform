CREATE INDEX "Booking_createdAt_status_idx" ON "Booking"("createdAt", "status");
CREATE INDEX "Payment_createdAt_status_idx" ON "Payment"("createdAt", "status");
CREATE INDEX "Review_createdAt_reportedAt_idx" ON "Review"("createdAt", "reportedAt");
CREATE INDEX "User_role_createdAt_idx" ON "User"("role", "createdAt");
