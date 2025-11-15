import { Response } from 'express';
import { ProductModel } from '../models/Product';
import { AuthRequest, ProductInput } from '../types';

export const getAllProducts = (req: AuthRequest, res: Response) => {
  try {
    const products = ProductModel.findAll();
    res.json({ products });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ error: 'Server error fetching products' });
  }
};

export const getProductById = (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const product = ProductModel.findById(parseInt(id));

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ product });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ error: 'Server error fetching product' });
  }
};

export const getUserProducts = (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const products = ProductModel.findByUserId(req.user.id);
    res.json({ products });
  } catch (error) {
    console.error('Get user products error:', error);
    res.status(500).json({ error: 'Server error fetching user products' });
  }
};

export const createProduct = (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { name, description, price, quantity }: ProductInput = req.body;

    if (!name || price === undefined || quantity === undefined) {
      return res.status(400).json({ error: 'Name, price, and quantity are required' });
    }

    if (price < 0 || quantity < 0) {
      return res.status(400).json({ error: 'Price and quantity must be non-negative' });
    }

    const product = ProductModel.create({ name, description, price, quantity }, req.user.id);
    res.status(201).json({ message: 'Product created successfully', product });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ error: 'Server error creating product' });
  }
};

export const updateProduct = (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { id } = req.params;
    const productData: Partial<ProductInput> = req.body;

    const existingProduct = ProductModel.findById(parseInt(id));
    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (existingProduct.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to update this product' });
    }

    if (productData.price !== undefined && productData.price < 0) {
      return res.status(400).json({ error: 'Price must be non-negative' });
    }

    if (productData.quantity !== undefined && productData.quantity < 0) {
      return res.status(400).json({ error: 'Quantity must be non-negative' });
    }

    const product = ProductModel.update(parseInt(id), productData);
    res.json({ message: 'Product updated successfully', product });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ error: 'Server error updating product' });
  }
};

export const deleteProduct = (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { id } = req.params;
    const existingProduct = ProductModel.findById(parseInt(id));

    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (existingProduct.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to delete this product' });
    }

    const deleted = ProductModel.delete(parseInt(id));
    if (deleted) {
      res.json({ message: 'Product deleted successfully' });
    } else {
      res.status(500).json({ error: 'Failed to delete product' });
    }
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ error: 'Server error deleting product' });
  }
};
