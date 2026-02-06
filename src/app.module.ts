import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { User } from './user.entity';
import { UsersModule } from './user/user.module';
import { Doctor } from './entities/doctor.entity';
import { DoctorModule } from './modules/doctor/doctor.module';
import { Patient } from './entities/patient.entity';
import { PatientModule } from './modules/patient/patient.module';
import { Appointment } from './entities/appointment.entity';
import { AppointmentModule } from './modules/appointment/appointment.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'hassan',
      password: 'hassan123456',
      database: 'sheikh_zayd_dental',
      entities: [User, Doctor, Patient, Appointment],
      synchronize: true,
    }),
    UsersModule,
    DoctorModule,
    PatientModule,
    AppointmentModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
