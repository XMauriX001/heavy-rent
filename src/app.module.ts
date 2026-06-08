import { Module } from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersController } from './users/users.controller';
import { UsersService } from './users/users.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { MachineModule } from './machine/machine.module';
import { RentalsModule } from './rentals/rentals.module';
import { Machine } from './machine/machine.entity';
import { User } from './users/users.entity';
import { Rentals } from './rentals/rentals-request.entity';
import {ConfigModule} from '@nestjs/config'

@Module({
  imports: [UsersModule, AuthModule, MachineModule, RentalsModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [Machine, User, Rentals],
      synchronize: true,
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
