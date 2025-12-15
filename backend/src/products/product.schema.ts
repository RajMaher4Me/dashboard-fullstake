import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Product extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  category: string;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  stock: number;

  @Prop({ required: true, enum: ['In Stock', 'Low Stock', 'Out of Stock'] })
  status: string;

  @Prop()
  description?: string;

  @Prop()
  image?: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);