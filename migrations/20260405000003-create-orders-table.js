'use strict';

exports.up = function (db, callback) {
  db.createTable(
    'orders',
    {
      id: { type: 'int', primaryKey: true, autoIncrement: true },
      user_id: {
        type: 'int',
        notNull: true,
        foreignKey: {
          name: 'orders_user_id_fk',
          table: 'users',
          rules: {
            onDelete: 'CASCADE',
            onUpdate: 'RESTRICT'
          },
          mapping: 'id'
        }
      },
      status: { type: 'string', length: 20, notNull: true, defaultValue: 'active' }
    },
    callback
  );
};

exports.down = function (db, callback) {
  db.dropTable('orders', callback);
};

exports._meta = {
  version: 1
};
