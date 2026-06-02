// Update with your config settings.

/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */
module.exports = {
    client: 'sqlite3',
    connection: {
        filename: './src/database/db.sqlite3'
    },
    migrations: {
        directory: './src/database/migrations',
        tableName: 'migrations'
    },
    useNullAsDefault: true
};
