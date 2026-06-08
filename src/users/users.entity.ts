import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Rentals } from "src/rentals/rentals-request.entity";

export enum UserRole {
    ADMIN = 'admin', 
    CUSTOMER = 'customer'
}

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    email: string;

    @Column()
    name: string;

    @Column({type: 'enum', enum: UserRole, default: UserRole.CUSTOMER})
    role: UserRole;

    @OneToMany(() => Rentals, (rental) => rental.user)
    rentals: Rentals[];
}