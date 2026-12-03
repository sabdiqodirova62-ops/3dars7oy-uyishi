import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module.js';
import { StudentsModule } from './students/students.module.js';
import { TeachersModule } from './teachers/teacher.module.js';


@Module({
  imports: [
    UsersModule,
    StudentsModule,
    TeachersModule
  ]
})
export class AppModule {}
