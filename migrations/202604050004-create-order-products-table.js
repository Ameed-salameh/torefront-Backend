'use strict';

exports.up = function (db, callback) {
  db.createTable(
    'order_products',
    {
      id: { type: 'int', primaryKey: true, autoIncrement: true },
      order_id: {
        type: 'int',
        notNull: true,
        foreignKey: {
          name: 'order_products_order_id_fk',
          table: 'orders',
          rules: {
            onDelete: 'CASCADE',
            onUpdate: 'RESTRICT'
          },
          mapping: 'id'
        }
      },
      product_id: {
        type: 'int',
        notNull: true,
        foreignKey: {
          name: 'order_products_product_id_fk',
          table: 'products',
          rules: {
            onDelete: 'CASCADE',
            onUpdate: 'RESTRICT'
          },
          mapping: 'id'
        }
      },
      quantity: { type: 'int', notNull: true }
    },
    callback
  );
};

exports.down = function (db, callback) {
  db.dropTable('order_products', callback);
};

exports._meta = {
  version: 1
};
