import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost) {
        const response = host.switchToHttp().getResponse();

        if (exception instanceof HttpException) {
            return response.status(exception.getStatus()).json(exception.getResponse());
        }

        if (exception instanceof Prisma.PrismaClientKnownRequestError) {
            if (exception.code === 'P2002') {
                return response.status(HttpStatus.CONFLICT).json({ statusCode: 409, message: 'Такий запис вже існує' });
            }
            if (exception.code === 'P2025') {
                return response.status(HttpStatus.NOT_FOUND).json({ statusCode: 404, message: 'Запис не знайдено' });
            }
        }

        console.error('Необроблена помилка:', exception);
        return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({ statusCode: 500, message: 'Внутрішня помилка сервера' });
    }
}
