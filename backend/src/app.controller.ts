import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('app')
@Controller()
export class AppController {
    constructor(private readonly appService: AppService) { }

    @Get()
    @ApiOperation({ summary: 'Get welcome message' })
    @ApiResponse({ status: 200, description: 'Returns welcome message' })
    getHello(): object {
        return this.appService.getHello();
    }

    @Get('status')
    @ApiOperation({ summary: 'Get application status' })
    @ApiResponse({ status: 200, description: 'Returns application status' })
    getStatus(): object {
        return this.appService.getStatus();
    }
}
