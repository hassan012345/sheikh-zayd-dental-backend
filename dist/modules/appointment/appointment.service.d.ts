import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { Appointment } from 'src/entities/appointment.entity';
import { Repository } from 'typeorm';
import { DoctorService } from '../doctor/doctor.service';
import { PatientService } from '../patient/patient.service';
export declare class AppointmentService {
    private appointmentRepository;
    private doctorService;
    private patientService;
    constructor(appointmentRepository: Repository<Appointment>, doctorService: DoctorService, patientService: PatientService);
    create(createAppointmentDto: CreateAppointmentDto): Promise<Appointment>;
    findAll(): Promise<Appointment[]>;
    findOne(id: number): Promise<Appointment | null>;
    update(id: number, updateAppointmentDto: UpdateAppointmentDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
