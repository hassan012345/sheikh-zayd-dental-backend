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
exports.DoctorService = void 0;
var common_1 = require("@nestjs/common");
var typeorm_1 = require("@nestjs/typeorm");
var doctor_entity_1 = require("src/entities/doctor.entity");
var DoctorService = /** @class */ (function () {
    function DoctorService(doctorRepository) {
        this.doctorRepository = doctorRepository;
    }
    DoctorService.prototype.create = function (createDoctorDto) {
        return this.doctorRepository.save(createDoctorDto);
    };
    DoctorService.prototype.findAll = function () {
        return this.doctorRepository.find();
    };
    DoctorService.prototype.findOne = function (id) {
        return this.doctorRepository.findOne({ where: { id: id } });
    };
    DoctorService.prototype.update = function (id, updateDoctorDto) {
        return this.doctorRepository.update(id, updateDoctorDto);
    };
    DoctorService.prototype.remove = function (id) {
        return this.doctorRepository["delete"](id);
    };
    DoctorService = __decorate([
        common_1.Injectable(),
        __param(0, typeorm_1.InjectRepository(doctor_entity_1.Doctor))
    ], DoctorService);
    return DoctorService;
}());
exports.DoctorService = DoctorService;
