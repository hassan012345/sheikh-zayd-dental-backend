"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentService = void 0;
const common_1 = require("@nestjs/common");
const appointment_entity_1 = require("../../entities/appointment.entity");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const doctor_service_1 = require("../doctor/doctor.service");
const patient_service_1 = require("../patient/patient.service");
let AppointmentService = class AppointmentService {
    appointmentRepository;
    doctorService;
    patientService;
    constructor(appointmentRepository, doctorService, patientService) {
        this.appointmentRepository = appointmentRepository;
        this.doctorService = doctorService;
        this.patientService = patientService;
    }
    async create(createAppointmentDto) {
        const { patient_id, doctor_id } = createAppointmentDto;
        const [patient, doctor] = await Promise.all([
            this.patientService.findOne(patient_id),
            this.doctorService.findOne(doctor_id),
        ]);
        if (!patient || !doctor) {
            throw new Error('Patient or Doctor not found');
        }
        const appointment = new appointment_entity_1.Appointment();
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
    findOne(id) {
        return this.appointmentRepository.findOne({ where: { id } });
    }
    update(id, updateAppointmentDto) {
        return this.appointmentRepository.update(id, updateAppointmentDto);
    }
    remove(id) {
        return this.appointmentRepository.delete(id);
    }
};
exports.AppointmentService = AppointmentService;
exports.AppointmentService = AppointmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(appointment_entity_1.Appointment)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        doctor_service_1.DoctorService,
        patient_service_1.PatientService])
], AppointmentService);
//# sourceMappingURL=appointment.service.js.map