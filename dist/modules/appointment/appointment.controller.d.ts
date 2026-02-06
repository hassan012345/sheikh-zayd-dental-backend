import { AppointmentService } from './appointment.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
export declare class AppointmentController {
    private readonly appointmentService;
    constructor(appointmentService: AppointmentService);
    create(createAppointmentDto: CreateAppointmentDto): Promise<import("../../entities/appointment.entity").Appointment>;
    findAll(): Promise<import("../../entities/appointment.entity").Appointment[]>;
    findOne(id: string): Promise<import("../../entities/appointment.entity").Appointment | null>;
    update(id: string, updateAppointmentDto: UpdateAppointmentDto): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}
