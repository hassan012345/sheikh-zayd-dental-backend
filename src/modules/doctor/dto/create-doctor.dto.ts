// import { IsString, IsDate, IsOptional } from 'class-validator';

export class CreateDoctorDto {
  
  firstName: string;

  
  lastName: string;

  
  specialization: string;

  
  startDate: Date;

 
  endDate?: Date;
}