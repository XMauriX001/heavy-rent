import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rentals, RentalsStatus } from './rentals-request.entity';

@Injectable()
@Injectable()
export class RentalsService {
    constructor(
        @InjectRepository(Rentals)
        private readonly rentalsRepository: Repository<Rentals>,
    ) { }

    async findAll(): Promise<Rentals[]> {
        return this.rentalsRepository.find({
            relations: { user: true, machine: true },
        });
    }

    async findByUser(userId: number): Promise<Rentals[]> {
        return this.rentalsRepository.find({
            where: { user: { id: userId } },
            relations: { machine: true },
        });
    }

    async create(data: { machineId: number; userId: number; startDate: Date; endDate: Date }): Promise<Rentals> {
        
        const rental = this.rentalsRepository.create({
            startDate: data.startDate,
            endDate: data.endDate,
            status: RentalsStatus.PENDING,
            user: { id: data.userId },
            machine: { id: data.machineId }
        });

        return this.rentalsRepository.save(rental);
    }

    async updateStatus(id: number, status: string): Promise<Rentals> {
        await this.rentalsRepository.update(id, { status: status as any });
        const rental = await this.rentalsRepository.findOne({ where: { id }, relations: { machine: true, user: true } });
        if (!rental) throw new NotFoundException(`Rental #${id} not found`);
        return rental;
    }
}
