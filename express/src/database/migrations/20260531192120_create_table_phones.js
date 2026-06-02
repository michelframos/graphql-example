/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.createTable('phones', function (table) {
        table.increments('id').primary();
        table.integer('contact_id').references('id').inTable('contacts').onDelete('CASCADE');
        table.string('type');
        table.string('number');
        table.timestamps(true, true);
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.dropTable('phones');
};
