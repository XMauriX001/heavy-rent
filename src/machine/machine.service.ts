import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Machine } from './machine.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class MachineService {
    constructor(
        @InjectRepository(Machine)
        private readonly machineRepository: Repository<Machine>,
    ) { }

    async findAll(): Promise<Machine[]> {
        return this.machineRepository.find();
    }

    async findAvailable(): Promise<Machine[]> {
        return this.machineRepository.find({ where: { available: true } });
    }

    async findOne(id: number): Promise<Machine> {
        const machine = await this.machineRepository.findOne({ where: { id } });
        if (!machine) throw new NotFoundException(`Machine #${id} not found`);
        return machine;
    }

    async create(data: { name: string; description: string; createdBy: { id: number } }): Promise<Machine> {
        const machine = this.machineRepository.create(data);
        return this.machineRepository.save(machine);
    }

    async update(id: number, data: Partial<Machine>): Promise<Machine> {
        const machine = await this.findOne(id);
        return this.machineRepository.save({ ...machine, ...data });
    }

    async remove(id: number): Promise<void> {
        await this.findOne(id);
        await this.machineRepository.delete(id);
    }
}
