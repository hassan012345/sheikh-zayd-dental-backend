"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const user_entity_1 = require("./user.entity");
const user_module_1 = require("./user/user.module");
const doctor_entity_1 = require("./entities/doctor.entity");
const doctor_module_1 = require("./modules/doctor/doctor.module");
const patient_entity_1 = require("./entities/patient.entity");
const patient_module_1 = require("./modules/patient/patient.module");
const appointment_entity_1 = require("./entities/appointment.entity");
const appointment_module_1 = require("./modules/appointment/appointment.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: 'mysql',
                host: 'localhost',
                port: 3306,
                username: 'hassan',
                password: 'hassan123456',
                database: 'sheikh_zayd_dental',
                entities: [user_entity_1.User, doctor_entity_1.Doctor, patient_entity_1.Patient, appointment_entity_1.Appointment],
                synchronize: true,
            }),
            user_module_1.UsersModule,
            doctor_module_1.DoctorModule,
            patient_module_1.PatientModule,
            appointment_module_1.AppointmentModule
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map