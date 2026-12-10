ALTER TABLE `Capital`
    DROP INDEX `capital_numero_serie_unique`,
    MODIFY `nota_fiscal` VARCHAR(191) NULL,
    MODIFY `numero_serie` VARCHAR(191) NULL;
