import { Entity, PrimaryGeneratedColumn, Column, JoinColumn, ManyToOne } from 'typeorm';
import { User } from 'src/users/users.entity';
import { Machine } from 'src/machine/machine.entity';

export enum RentalsStatus {
    PENDING = 'pending',
    APPROVED = 'approved',
    REJECTED = 'rejected',
}

@Entity()
export class Rentals {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Machine)
    @JoinColumn({ name: 'machineId' }) 
    machine: Machine;

    @ManyToOne(() => User, (user) => user.rentals)
    @JoinColumn()
    user: User;

    @Column()
    startDate: Date;

    @Column()
    endDate: Date;

    @Column({
        type: 'enum',
        enum: RentalsStatus,
        default: RentalsStatus.PENDING,
    })
    status: RentalsStatus;
}