import { Injectable, Logger, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './user.schema';
import { CreateUserData } from './interfaces/user.interface';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);
  private readonly saltRounds = 12;

  constructor(@InjectModel(User.name) private readonly userModel: Model<User>) {}

  async create(name: string, email: string, password: string): Promise<User> {
    try {
      const hashedPassword = await this.hashPassword(password);
      const userData: CreateUserData = { name, email, password: hashedPassword };
      
      const user = new this.userModel(userData);
      const savedUser = await user.save();
      
      this.logger.log(`User created successfully: ${email}`);
      return savedUser;
    } catch (error) {
      if (error.code === 11000) {
        throw new ConflictException('User with this email already exists');
      }
      this.logger.error(`Failed to create user: ${error.message}`);
      throw error;
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    try {
      return await this.userModel.findOne({ email }).exec();
    } catch (error) {
      this.logger.error(`Failed to find user by email: ${error.message}`);
      throw error;
    }
  }

  async findById(id: string): Promise<User | null> {
    try {
      return await this.userModel.findById(id).select('-password').exec();
    } catch (error) {
      this.logger.error(`Failed to find user by ID: ${error.message}`);
      throw error;
    }
  }

  async validatePassword(password: string, hashedPassword: string): Promise<boolean> {
    try {
      return await bcrypt.compare(password, hashedPassword);
    } catch (error) {
      this.logger.error(`Password validation failed: ${error.message}`);
      return false;
    }
  }

  private async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, this.saltRounds);
  }
}