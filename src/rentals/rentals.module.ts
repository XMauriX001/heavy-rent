import { Module } from '@nestjs/common';
import { RentalsService } from './rentals.service';
import { RentalsController } from './rentals.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Rentals } from './rentals-request.entity';


@Module({
  imports: [TypeOrmModule.forFeature([Rentals])],
  providers: [RentalsService],
  controllers: [RentalsController]
})
export class RentalsModule {}