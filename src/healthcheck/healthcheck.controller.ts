import { Controller, Get } from '@nestjs/common';
import { HealthCheck, HealthCheckService } from '@nestjs/terminus';

@Controller('healthcheck')
export class HealthcheckController {
    constructor(private readonly healthCheck: HealthCheckService) {}

    @Get()
    @HealthCheck()
    check() {
        this.healthCheck.check([
            // Add health check indicators here, e.g., database, memory, etc.
        ]);
    }
}
