import { Injectable, NotFoundException, Logger, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './product.schema';
import { CreateProductDto, UpdateProductDto } from './dto/product.dto';
import { ProductResponse, ProductStats, ProductStatus } from './interfaces/product.interface';

@Injectable()
export class ProductsService {
  private readonly logger = new Logger(ProductsService.name);

  constructor(@InjectModel(Product.name) private readonly productModel: Model<Product>) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    try {
      const productData = {
        ...createProductDto,
        status: this.calculateStatus(createProductDto.stock),
      };
      
      const product = new this.productModel(productData);
      const savedProduct = await product.save();
      
      this.logger.log(`Product created: ${savedProduct.name}`);
      return savedProduct;
    } catch (error) {
      this.logger.error(`Failed to create product: ${error.message}`);
      throw new BadRequestException('Failed to create product');
    }
  }

  async findAll(): Promise<Product[]> {
    try {
      return await this.productModel.find().sort({ createdAt: -1 }).exec();
    } catch (error) {
      this.logger.error(`Failed to fetch products: ${error.message}`);
      throw error;
    }
  }

  async findOne(id: string): Promise<Product> {
    try {
      const product = await this.productModel.findById(id).exec();
      if (!product) {
        throw new NotFoundException(`Product with ID ${id} not found`);
      }
      return product;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      this.logger.error(`Failed to find product: ${error.message}`);
      throw new BadRequestException('Invalid product ID');
    }
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    try {
      const updateData = { ...updateProductDto };
      
      if (updateProductDto.stock !== undefined) {
        updateData.status = this.calculateStatus(updateProductDto.stock);
      }
      
      const product = await this.productModel
        .findByIdAndUpdate(id, updateData, { new: true })
        .exec();
        
      if (!product) {
        throw new NotFoundException(`Product with ID ${id} not found`);
      }
      
      this.logger.log(`Product updated: ${product.name}`);
      return product;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      this.logger.error(`Failed to update product: ${error.message}`);
      throw new BadRequestException('Failed to update product');
    }
  }

  async remove(id: string): Promise<void> {
    try {
      const result = await this.productModel.findByIdAndDelete(id).exec();
      if (!result) {
        throw new NotFoundException(`Product with ID ${id} not found`);
      }
      
      this.logger.log(`Product deleted: ${result.name}`);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      this.logger.error(`Failed to delete product: ${error.message}`);
      throw new BadRequestException('Failed to delete product');
    }
  }

  async getStats(): Promise<ProductStats> {
    try {
      const [total, inStock, lowStock, outOfStock] = await Promise.all([
        this.productModel.countDocuments(),
        this.productModel.countDocuments({ status: ProductStatus.IN_STOCK }),
        this.productModel.countDocuments({ status: ProductStatus.LOW_STOCK }),
        this.productModel.countDocuments({ status: ProductStatus.OUT_OF_STOCK }),
      ]);
      
      return { total, inStock, lowStock, outOfStock };
    } catch (error) {
      this.logger.error(`Failed to get product stats: ${error.message}`);
      throw error;
    }
  }

  async seedProducts(): Promise<{ message: string; count: number }> {
    try {
      const count = await this.productModel.countDocuments();
      if (count > 0) {
        return { message: 'Products already exist', count };
      }
      
      const seedData = this.getSeedData();
      const products = await this.productModel.insertMany(seedData);
      
      this.logger.log(`Seeded ${products.length} products`);
      return { message: 'Products seeded successfully', count: products.length };
    } catch (error) {
      this.logger.error(`Failed to seed products: ${error.message}`);
      throw error;
    }
  }

  private calculateStatus(stock: number): string {
    if (stock === 0) return ProductStatus.OUT_OF_STOCK;
    if (stock <= 5) return ProductStatus.LOW_STOCK;
    return ProductStatus.IN_STOCK;
  }

  private getSeedData() {
    return [
      {
        name: "iPhone 15 Pro",
        category: "Smartphone",
        price: 129999,
        stock: 12,
        status: ProductStatus.IN_STOCK,
        description: "Latest iPhone with Pro features",
        image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-blue-titanium",
      },
      {
        name: "MacBook Air M3",
        category: "Laptop",
        price: 149999,
        stock: 5,
        status: ProductStatus.LOW_STOCK,
        description: "Powerful laptop with M3 chip",
        image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-m3",
      },
      {
        name: "Sony WH-1000XM5",
        category: "Headphones",
        price: 29999,
        stock: 0,
        status: ProductStatus.OUT_OF_STOCK,
        description: "Premium noise-canceling headphones",
        image: "https://m.media-amazon.com/images/I/41V5E6x3HVL._SL500_.jpg",
      }
    ];
  }
}