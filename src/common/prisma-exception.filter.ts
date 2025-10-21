import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  BadRequestException,
  NotFoundException,
  InternalServerErrorException,
  HttpStatus,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { Response } from 'express';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let message = 'Database error occurred';
    let status = HttpStatus.BAD_REQUEST;

    switch (exception.code) {
      case 'P2002': // Unique constraint failed
        message = `Duplicate value for a unique field.`;
        break;

      case 'P2025': // Record not found
        message = `Record not found.`;
        status = HttpStatus.NOT_FOUND;
        break;

      case 'P2003': // Foreign key constraint failed
        message = `Invalid relation reference.`;
        break;

      case 'P2014': // Relation violation
        message = `Invalid nested relation.`;
        break;

      default:
        status = HttpStatus.INTERNAL_SERVER_ERROR;
        message = `Unexpected database error: ${exception.message}`;
        break;
    }

    response.status(status).json({
      statusCode: status,
      error: 'Database Error',
      message,
    });
  }
}
