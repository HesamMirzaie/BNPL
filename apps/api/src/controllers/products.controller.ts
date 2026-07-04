import { Request, Response } from 'express';
import * as productService from '../services/products.service';

export const getProducts = (req: Request, res: Response) => {
  const products = productService.getProducts();
  res.status(200).json(products);
};

export const getProductById = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const product = productService.getProductById(id);

  if (!product) {
    return res.status(404).json({
      message: 'Product not found',
    });
  }

  res.json(product);
};
