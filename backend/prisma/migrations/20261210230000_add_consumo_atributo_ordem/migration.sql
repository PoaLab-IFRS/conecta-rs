-- AlterTable
ALTER TABLE `CONSUMO_ATRIBUTO` ADD COLUMN `ordem` INTEGER NOT NULL DEFAULT 0;

-- Backfill existing rows with stable order per consumo
UPDATE `CONSUMO_ATRIBUTO` AS `ca`
JOIN (
  SELECT
    `id`,
    ROW_NUMBER() OVER (PARTITION BY `consumo_id` ORDER BY `id` ASC) - 1 AS `new_ordem`
  FROM `CONSUMO_ATRIBUTO`
) AS `ranked` ON `ca`.`id` = `ranked`.`id`
SET `ca`.`ordem` = `ranked`.`new_ordem`;

-- CreateIndex
CREATE INDEX `CONSUMO_ATRIBUTO_consumo_id_ordem_idx` ON `CONSUMO_ATRIBUTO`(`consumo_id`, `ordem`);
