import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EMAIL_PROVIDER } from './email-provider.interface';
import { SmtpEmailProvider } from './smtp-email.provider';
import { ConsoleEmailProvider } from './console-email.provider';
import { appConfig } from '../../../config/app.config';

@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: EMAIL_PROVIDER,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        if (config.get<string>('SMTP_HOST')) return new SmtpEmailProvider(config);
        if (appConfig.isProduction) throw new Error('SMTP_HOST must be configured in production');
        return new ConsoleEmailProvider();
      },
    },
  ],
  exports: [EMAIL_PROVIDER],
})
export class EmailModule {}
