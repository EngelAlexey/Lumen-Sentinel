import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { SentinelService } from './sentinel.service';
// import { AuthGuard } from '@nestjs/passport'; // TODO: Implement AuthGuard with Supabase

@Controller('sentinel')
export class SentinelController {
    constructor(private readonly sentinelService: SentinelService) { }

    @Post('heartbeat')
    async heartbeat(@Body('userId') userId: string) {
        // In production, get userId from JWT Guard
        return this.sentinelService.recordHeartbeat(userId);
    }
}
