-- Safe migration: adds only the wishlistitem table without modifying existing tables.
CREATE TABLE IF NOT EXISTS `wishlistitem` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `productId` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `wishlistitem_userId_productId_key`(`userId`, `productId`),
    INDEX `wishlistitem_userId_idx`(`userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
