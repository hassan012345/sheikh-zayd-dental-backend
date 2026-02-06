"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.Appointment = void 0;
var typeorm_1 = require("typeorm");
var doctor_entity_1 = require("./doctor.entity");
var patient_entity_1 = require("./patient.entity");
var AppointmentStatus;
(function (AppointmentStatus) {
    AppointmentStatus["SCHEDULED"] = "SCHEDULED";
    AppointmentStatus["COMPLETED"] = "COMPLETED";
    AppointmentStatus["CANCELLED"] = "CANCELLED";
})(AppointmentStatus || (AppointmentStatus = {}));
var Day;
(function (Day) {
    Day["MONDAY"] = "MONDAY";
    Day["TUESDAY"] = "TUESDAY";
    Day["WEDNESDAY"] = "WEDNESDAY";
    Day["THURSDAY"] = "THURSDAY";
    Day["FRIDAY"] = "FRIDAY";
    Day["SATURDAY"] = "SATURDAY";
    Day["SUNDAY"] = "SUNDAY";
})(Day || (Day = {}));
var Appointment = /** @class */ (function () {
    function Appointment() {
    }
    __decorate([
        typeorm_1.PrimaryGeneratedColumn()
    ], Appointment.prototype, "id");
    __decorate([
        typeorm_1.ManyToOne(function (type) { return doctor_entity_1.Doctor; }, function (doctor) { return doctor.appointments; }),
        typeorm_1.JoinColumn({ name: 'doctor_id' })
    ], Appointment.prototype, "doctor");
    __decorate([
        typeorm_1.ManyToOne(function (type) { return patient_entity_1.Patient; }, function (patient) { return patient.appointments; }),
        typeorm_1.JoinColumn({ name: 'patient_id' })
    ], Appointment.prototype, "patient");
    __decorate([
        typeorm_1.Column()
    ], Appointment.prototype, "treatment");
    __decorate([
        typeorm_1.Column({ type: 'datetime' })
    ], Appointment.prototype, "appointment_date");
    __decorate([
        typeorm_1.Column({ type: 'enum', "enum": AppointmentStatus })
    ], Appointment.prototype, "status");
    Appointment = __decorate([
        typeorm_1.Entity()
    ], Appointment);
    return Appointment;
}());
exports.Appointment = Appointment;
