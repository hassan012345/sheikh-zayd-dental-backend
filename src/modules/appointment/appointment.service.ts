import { Injectable } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { Appointment } from 'src/entities/appointment.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DoctorService } from '../doctor/doctor.service';
import { PatientService } from '../patient/patient.service';

@Injectable()
export class AppointmentService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentRepository: Repository<Appointment>,
    private doctorService: DoctorService,
    private patientService: PatientService,
  ) {}
  async create(createAppointmentDto: CreateAppointmentDto) {
    const { patient_id, doctor_id } = createAppointmentDto;

    const [patient, doctor] = await Promise.all([
      this.patientService.findOne(patient_id),
      this.doctorService.findOne(doctor_id),
    ]);

    if (!patient || !doctor) {
      throw new Error('Patient or Doctor not found');
    }

    const appointment = new Appointment();
    appointment.patient = patient;
    appointment.doctor = doctor;
    appointment.appointment_date = createAppointmentDto.appointment_date;
    appointment.status = createAppointmentDto.status;
    appointment.treatment = createAppointmentDto.treatment;

    return this.appointmentRepository.save(appointment);
  }

  findAll() {
    return this.appointmentRepository.find({
      relations: ['doctor', 'patient'],
    });
  }

  findOne(id: number) {
    return this.appointmentRepository.findOne({ where: { id } });
  }

  update(id: number, updateAppointmentDto: UpdateAppointmentDto) {
    return this.appointmentRepository.update(id, updateAppointmentDto);
  }

  remove(id: number) {
    return this.appointmentRepository.delete(id);
  }
}
