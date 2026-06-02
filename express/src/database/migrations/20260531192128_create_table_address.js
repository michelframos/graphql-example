/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.createTable('address', function (table) {
        table.increments('id').primary();
        table.integer('contact_id').references('id').inTable('contacts').onDelete('CASCADE');
        table.string('street');
        table.string('state');
        table.string('city');
        table.string('zipCode');
        table.timestamps(true, true);
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.dropTable('address');
};
