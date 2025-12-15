import { Injectable, UnauthorizedException, ConflictException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import { LoginResponse, RegisterResponse, JwtPayload } from './interfaces/auth.interface';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto): Promise<RegisterResponse> {
    try {
      const { name, email, password } = registerDto;
      
      await this.validateUserDoesNotExist(email);
      const user = await this.usersService.create(name, email, password);
      
      this.logger.log(`User registered successfully: ${email}`);
      return { message: 'User registered successfully', userId: user._id.toString() };
    } catch (error) {
      this.logger.error(`Registration failed: ${error.message}`);
      throw error;
    }
  }

  async login(loginDto: LoginDto): Promise<LoginResponse> {
    try {
      const { email, password } = loginDto;
      
      const user = await this.validateUserCredentials(email, password);
      const token = await this.generateToken(user);
      
      this.logger.log(`User logged in successfully: ${email}`);
      return {
        token,
        user: { id: user._id.toString(), name: user.name, email: user.email },
      };
    } catch (error) {
      this.logger.error(`Login failed: ${error.message}`);
      throw error;
    }
  }

  private async validateUserDoesNotExist(email: string): Promise<void> {
    const existingUser = await this.usersService.findByEmail(email);
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }
  }

  private async validateUserCredentials(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await this.usersService.validatePassword(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return user;
  }

  private async generateToken(user: any): Promise<string> {
    const payload: JwtPayload = { 
      sub: user._id.toString(), 
      email: user.email, 
      name: user.name 
    };
    return this.jwtService.signAsync(payload);
  }
}