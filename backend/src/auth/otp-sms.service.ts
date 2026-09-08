import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { URLSearchParams } from 'node:url';
import { appConfig } from '../config/app.config';

@Injectable()
export class OtpSmsService {
  async send(to: string, code: string) {
    if (!appConfig.smsProvider) return;
    const authorization = Buffer.from(
      `${appConfig.smsAccountSid}:${appConfig.smsAuthToken}`,
    ).toString('base64');
    const form = new URLSearchParams({
      To: to,
      From: appConfig.smsFrom ?? '',
      Body: `Your BRidge verification code is ${code}. It expires in 10 minutes.`,
    });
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
    if (!response.ok) throw new ServiceUnavailableException('Unable to send verification SMS');
  }
}
