import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { URLSearchParams } from 'node:url';
import { appConfig } from '../config/app.config';

@Injectable()
export class OtpSmsService {
  private readonly logger = new Logger(OtpSmsService.name);

  async send(to: string, code: string) {
    if (!appConfig.smsProvider) return;
    if (!appConfig.smsAccountSid || !appConfig.smsAuthToken || !appConfig.smsFrom) {
      if (appConfig.isProduction)
        throw new ServiceUnavailableException('Unable to send verification SMS');
      this.logger.warn('SMS delivery is skipped because Twilio is not fully configured.');
      return;
    }
    const authorization = Buffer.from(
      `${appConfig.smsAccountSid}:${appConfig.smsAuthToken}`,
    ).toString('base64');
    const form = new URLSearchParams({
      To: to,
      From: appConfig.smsFrom ?? '',
      Body: `Your BRidge verification code is ${code}. It expires in 10 minutes.`,
    });
    try {
      const response = await globalThis.fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${appConfig.smsAccountSid}/Messages.json`,
        {
          method: 'POST',
          headers: {
            Authorization: `Basic ${authorization}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: form,
        },
      );
      if (!response.ok) throw new Error(`Twilio returned ${response.status}`);
    } catch (error) {
      if (appConfig.isProduction)
        throw new ServiceUnavailableException('Unable to send verification SMS');
      this.logger.warn(
        `SMS delivery is skipped in development: ${error instanceof Error ? error.message : 'unknown error'}`,
      );
    }
  }
}
