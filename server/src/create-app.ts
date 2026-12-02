import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './filters/all-exceptions.filter';

export async function createApp() {
    const app = await NestFactory.create(AppModule);

    app.setGlobalPrefix('api');
    app.enableShutdownHooks();

    app.enableCors({
        origin: process.env.CLIENT_URL || true,
    });

    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            transform: true,
        }),
    );

    app.useGlobalFilters(new AllExceptionsFilter());

    return app;
}
