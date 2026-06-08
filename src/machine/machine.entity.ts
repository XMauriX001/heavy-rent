import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { User } from "src/users/users.entity";

@Entity()
export class Machine {
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    name: string;

    @Column()
    description: string;

    @Column({default: true})
    available: boolean;

    @ManyToOne(() => User)
    @JoinColumn({name: 'createdBy'})
    createdBy: User;
}