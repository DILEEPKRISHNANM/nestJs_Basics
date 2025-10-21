import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { DatabaseService } from 'src/database/database.service';


@Injectable()
export class EmployeesService {
  private db
  constructor(private readonly dbService :DatabaseService) {
     this.db  = this.dbService.employee;
  }
  async create(createEmployeeDto: Prisma.EmployeeCreateInput) {
    return this.db.create({
      data:createEmployeeDto
    });
  }

  async findAll(role?: 'intern' | 'admin') {
    const data = role ?  this.db.findMany({where:{role,}}) :  this.db.findMany();
    return data ;
  }

  async findOne(id: number) {
    return this.db.findUnique({where:{id,}});
  }

  async update(id: number, updateEmployeeDto:  Prisma.EmployeeUpdateInput) {
    return this.db.update({
      where :{id,},
      data :updateEmployeeDto,
    })
  }

  async remove(id: number) {
    return this.db.delete({where:{id,}});
  }
}
