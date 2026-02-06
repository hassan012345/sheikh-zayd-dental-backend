import { Appointment } from './appointment.entity';
export declare class Patient {
    id: number;
    first_name: string;
    son_of: string;
    last_name: string;
    age: number;
    pre_conditions: string;
    appointments: Appointment[];
}
