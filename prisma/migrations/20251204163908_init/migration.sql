-- CreateTable
CREATE TABLE `template_type` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(50) NOT NULL,

    UNIQUE INDEX `template_type_name_unique`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `template` (
    `id` VARCHAR(36) NOT NULL,
    `name` VARCHAR(255) NOT NULL,
    `description` TEXT NULL,
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updated_at` TIMESTAMP(0) NULL,
    `template_settings` JSON NULL,
    `status` BOOLEAN NOT NULL,
    `typeId` VARCHAR(36) NOT NULL,

    UNIQUE INDEX `template_nombre_unique`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `template_component` (
    `id` VARCHAR(36) NOT NULL,
    `id_template` VARCHAR(36) NOT NULL,
    `component` VARCHAR(255) NOT NULL,
    `template_settings` JSON NULL,
    `component_order_home` BOOLEAN NOT NULL,
    `status` BOOLEAN NOT NULL,
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updated_at` TIMESTAMP(0) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `template` ADD CONSTRAINT `template_typeId_fkey` FOREIGN KEY (`typeId`) REFERENCES `template_type`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `template_component` ADD CONSTRAINT `template_component_id_template_fkey` FOREIGN KEY (`id_template`) REFERENCES `template`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
