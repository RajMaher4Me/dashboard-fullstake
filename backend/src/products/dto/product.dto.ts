import { IsNotEmpty, IsNumber, IsOptional, IsEnum } from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  category: string;

  @IsNumber()
  price: number;

  @IsNumber()
  stock: number;

  @IsEnum(['In Stock', 'Low Stock', 'Out of Stock'])
  status: string;

  @IsOptional()
  description?: string;

  @IsOptional()
  image?: string;
}

export class UpdateProductDto {
  @IsOptional()
  name?: string;

  @IsOptional()
  category?: string;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsOptional()
  @IsNumber()
  stock?: number;

  @IsOptional()
  @IsEnum(['In Stock', 'Low Stock', 'Out of Stock'])
  status?: string;

  @IsOptional()
  description?: string;

  @IsOptional()
  image?: string;
}