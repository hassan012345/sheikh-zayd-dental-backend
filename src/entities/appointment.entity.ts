import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Doctor } from './doctor.entity';
import { Patient } from './patient.entity';

enum AppointmentStatus {
  SCHEDULED= 'SCHEDULED',
  COMPLETED='COMPLETED',
  CANCELLED='CANCELLED'
}

enum Day {
  MONDAY= 'MONDAY',
  TUESDAY= 'TUESDAY',
  WEDNESDAY='WEDNESDAY',
  THURSDAY= 'THURSDAY',
  FRIDAY= 'FRIDAY',
  SATURDAY= 'SATURDAY',
  SUNDAY= 'SUNDAY',
}

@Entity()
export class Appointment {
  
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne((type) => Doctor, (doctor) => doctor.appointments)
  @JoinColumn({ name: 'doctor_id' })
  doctor: Doctor;

  @ManyToOne((type) => Patient, (patient) => patient.appointments)
  @JoinColumn({ name: 'patient_id' })
  patient: Patient;

  @Column()
  treatment: string;

  @Column({ type: 'datetime' })
  appointment_date: Date;

  @Column({type:'enum', enum: AppointmentStatus})
  status: string

}
