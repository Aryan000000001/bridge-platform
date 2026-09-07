import { Injectable, Logger } from '@nestjs/common';
import { EmailProvider, SendEmailOptions } from './email-provider.interface';

/** Dev/test fallback used automatically when SMTP_HOST isn't configured. Never used in production. */
@Injectable()
export class ConsoleEmailProvider implements EmailProvider {
  private readonly logger = new Logger('EmailProvider(console)');

  async send(options: SendEmailOptions): Promise<void> {
    this.logger.warn(
      `[DEV EMAIL] to=${options.to} subject="${options.subject}" (SMTP_HOST not set — not actually sent)`,
    );
  }
}
