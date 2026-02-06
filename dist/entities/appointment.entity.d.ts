import { Doctor } from './doctor.entity';
import { Patient } from './patient.entity';
export declare class Appointment {
    id: number;
    doctor: Doctor;
    patient: Patient;
    treatment: string;
    appointment_date: Date;
    status: string;
}
