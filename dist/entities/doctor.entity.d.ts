import { Appointment } from './appointment.entity';
export declare class Doctor {
    id: number;
    first_name: string;
    last_name: string;
    specialization: string;
    start_date: Date;
    end_date: Date | null;
    appointments: Appointment[];
}
