"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.AppModule = void 0;
var common_1 = require("@nestjs/common");
var typeorm_1 = require("@nestjs/typeorm");
var app_controller_1 = require("./app.controller");
var app_service_1 = require("./app.service");
var user_entity_1 = require("./user.entity");
var user_module_1 = require("./user/user.module");
var doctor_entity_1 = require("./entities/doctor.entity");
var doctor_module_1 = require("./modules/doctor/doctor.module");
var patient_entity_1 = require("./entities/patient.entity");
var patient_module_1 = require("./modules/patient/patient.module");
var appointment_entity_1 = require("./entities/appointment.entity");
var appointment_module_1 = require("./modules/appointment/appointment.module");
var AppModule = /** @class */ (function () {
    function AppModule() {
    }
    AppModule = __decorate([
        common_1.Module({
            imports: [
                typeorm_1.TypeOrmModule.forRoot({
                    type: 'mysql',
                    host: 'localhost',
                    port: 3306,
                    username: 'hassan',
                    password: 'hassan123456',
                    database: 'sheikh_zayd_dental',
                    entities: [user_entity_1.User, doctor_entity_1.Doctor, patient_entity_1.Patient, appointment_entity_1.Appointment],
                    synchronize: true
                }),
                user_module_1.UsersModule,
                doctor_module_1.DoctorModule,
                patient_module_1.PatientModule,
                appointment_module_1.AppointmentModule
            ],
            controllers: [app_controller_1.AppController],
            providers: [app_service_1.AppService]
        })
    ], AppModule);
    return AppModule;
}());
exports.AppModule = AppModule;
