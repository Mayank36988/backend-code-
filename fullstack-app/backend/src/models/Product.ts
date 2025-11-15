import db from '../config/database';
import { Product, ProductInput } from '../types';

export class ProductModel {
  static create(productData: ProductInput, userId: number): Product {
    const stmt = db.prepare(
      'INSERT INTO products (name, description, price, quantity, user_id) VALUES (?, ?, ?, ?, ?)'
    );
    const result = stmt.run(
      productData.name,
      productData.description || '',
      productData.price,
      productData.quantity,
      userId
    );
    
    const product = db.prepare('SELECT * FROM products WHERE id = ?').get(result.lastInsertRowid) as Product;
    return product;
  }

  static findAll(): Product[] {
    const stmt = db.prepare('SELECT * FROM products ORDER BY created_at DESC');
    return stmt.all() as Product[];
  }

  static findById(id: number): Product | undefined {
    const stmt = db.prepare('SELECT * FROM products WHERE id = ?');
    return stmt.get(id) as Product | undefined;
  }

  static findByUserId(userId: number): Product[] {
    const stmt = db.prepare('SELECT * FROM products WHERE user_id = ? ORDER BY created_at DESC');
    return stmt.all(userId) as Product[];
  }

  static update(id: number, productData: Partial<ProductInput>): Product | undefined {
    const fields: string[] = [];
    const values: any[] = [];

    if (productData.name !== undefined) {
      fields.push('name = ?');
      values.push(productData.name);
    }
    if (productData.description !== undefined) {
      fields.push('description = ?');
      values.push(productData.description);
    }
    if (productData.price !== undefined) {
      fields.push('price = ?');
      values.push(productData.price);
    }
    if (productData.quantity !== undefined) {
      fields.push('quantity = ?');
      values.push(productData.quantity);
    }

    if (fields.length === 0) return this.findById(id);

    values.push(id);
    const stmt = db.prepare(`UPDATE products SET ${fields.join(', ')} WHERE id = ?`);
    stmt.run(...values);

    return this.findById(id);
  }

  static delete(id: number): boolean {
    const stmt = db.prepare('DELETE FROM products WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }
}
