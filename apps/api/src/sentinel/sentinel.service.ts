import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { SupabaseService } from '../supabase/supabase.service';

@Injectable()
export class SentinelService {
    private readonly logger = new Logger(SentinelService.name);

    constructor(private readonly supabaseService: SupabaseService) { }

    async recordHeartbeat(userId: string) {
        const client = this.supabaseService.getClient();

        // Upsert sentinel config logic
        const { data, error } = await client
            .from('sentinel_config')
            .upsert(
                {
                    user_id: userId,
                    last_active_at: new Date().toISOString(),
                    status: 'active'
                },
                { onConflict: 'user_id' }
            )
            .select();

        if (error) {
            this.logger.error(`Failed to record heartbeat for ${userId}: ${error.message}`);
            throw new Error(error.message);
        }

        this.logger.log(`Heartbeat recorded for user ${userId}`);
        return data;
    }

    @Cron(CronExpression.EVERY_MINUTE)
    async checkInactivity() {
        this.logger.debug('Running Sentinel Inactivity Check...');

        const client = this.supabaseService.getClient();
        const now = new Date();

        // 1. Identify users who need a WARNING
        // warning_threshold_days passed since last_active
        const { data: warnings, error: warnError } = await client
            .from('sentinel_config')
            .select('*')
            .eq('status', 'active')
            .lt('last_active_at', new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString()); // Hardcoded 5 days for now, ideally use col value

        if (warnings && warnings.length > 0) {
            for (const config of warnings) {
                this.logger.warn(`User ${config.user_id} is inactive. Status -> WARNING.`);
                // Update status
                await client
                    .from('sentinel_config')
                    .update({ status: 'warning' })
                    .eq('user_id', config.user_id);

                // TODO: Send Email via Resend
                this.logger.log(`[MOCK] Sending 'Are you ok?' email to user ${config.user_id}`);
            }
        }

        // 2. Identify users for RELEASE
        // critical_threshold (e.g. 7 days) passed
        const { data: releases, error: relError } = await client
            .from('sentinel_config')
            .select('*')
            .eq('status', 'warning')
            .lt('last_active_at', new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString()); // Hardcoded 7 days

        if (releases && releases.length > 0) {
            for (const config of releases) {
                this.logger.error(`User ${config.user_id} CRITICAL TIMEOUT. Status -> RELEASED.`);

                // Update status
                await client
                    .from('sentinel_config')
                    .update({ status: 'released' })
                    .eq('user_id', config.user_id);

                this.logger.warn(`[MOCK] EXECUTE RELEASE PROTOCOL for ${config.user_id}`);
                // Logic: Fetch beneficiaries, email them the access link/key parts
            }
        }
    }
}
