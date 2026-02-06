"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
exports.__esModule = true;
exports.PatientService = void 0;
var common_1 = require("@nestjs/common");
var typeorm_1 = require("@nestjs/typeorm");
var patient_entity_1 = require("src/entities/patient.entity");
var PatientService = /** @class */ (function () {
    function PatientService(patientRepository) {
        this.patientRepository = patientRepository;
    }
    PatientService.prototype.create = function (createPatientDto) {
        return this.patientRepository.save(createPatientDto);
    };
    PatientService.prototype.findAll = function () {
        return this.patientRepository.find();
    };
    PatientService.prototype.findOne = function (id) {
        return this.patientRepository.findOne({ where: { id: id } });
    };
    PatientService.prototype.update = function (id, updatePatientDto) {
        return this.patientRepository.update(id, updatePatientDto);
    };
    PatientService.prototype.remove = function (id) {
        return this.patientRepository["delete"](id);
    };
    PatientService = __decorate([
        common_1.Injectable(),
        __param(0, typeorm_1.InjectRepository(patient_entity_1.Patient))
    ], PatientService);
    return PatientService;
}());
exports.PatientService = PatientService;
