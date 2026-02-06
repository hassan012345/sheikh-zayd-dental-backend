"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AppointmentModule = void 0;
var common_1 = require("@nestjs/common");
var appointment_service_1 = require("./appointment.service");
var appointment_controller_1 = require("./appointment.controller");
var typeorm_1 = require("@nestjs/typeorm");
var appointment_entity_1 = require("../../entities/appointment.entity");
var doctor_module_1 = require("../doctor/doctor.module");
var patient_module_1 = require("../patient/patient.module");
var AppointmentModule = /** @class */ (function () {
    function AppointmentModule() {
    }
    AppointmentModule = __decorate([
        common_1.Module({
            imports: [typeorm_1.TypeOrmModule.forFeature([appointment_entity_1.Appointment]), doctor_module_1.DoctorModule, patient_module_1.PatientModule],
            controllers: [appointment_controller_1.AppointmentController],
            providers: [appointment_service_1.AppointmentService]
        })
    ], AppointmentModule);
    return AppointmentModule;
}());
exports.AppointmentModule = AppointmentModule;
