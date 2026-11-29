CREATE TABLE "Url" (
  "id" BIGSERIAL NOT NULL,
  "shortCode" TEXT,
  "originalUrl" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "expiresAt" TIMESTAMP(3),
  CONSTRAINT "Url_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Url_shortCode_key" ON "Url"("shortCode");
