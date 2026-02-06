import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { Patient } from 'src/entities/patient.entity';
import { Repository } from 'typeorm';
export declare class PatientService {
    private patientRepository;
    constructor(patientRepository: Repository<Patient>);
    create(createPatientDto: CreatePatientDto): Promise<CreatePatientDto & Patient>;
    findAll(): Promise<Patient[]>;
    findOne(id: number): Promise<Patient | null>;
    update(id: number, updatePatientDto: UpdatePatientDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
