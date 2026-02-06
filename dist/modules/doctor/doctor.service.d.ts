import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
import { Doctor } from 'src/entities/doctor.entity';
import { Repository } from 'typeorm';
export declare class DoctorService {
    private doctorRepository;
    constructor(doctorRepository: Repository<Doctor>);
    create(createDoctorDto: CreateDoctorDto): Promise<CreateDoctorDto & Doctor>;
    findAll(): Promise<Doctor[]>;
    findOne(id: number): Promise<Doctor | null>;
    update(id: number, updateDoctorDto: UpdateDoctorDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
