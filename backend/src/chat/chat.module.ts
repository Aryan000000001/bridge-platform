import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { appConfig } from '../config/app.config';
import { ChatController } from './chat.controller';
import { ChatGateway } from './chat.gateway';
import { ChatService } from './chat.service';
@Module({
  imports: [JwtModule.register({ secret: appConfig.jwtSecret })],
  controllers: [ChatController],
  providers: [ChatGateway, ChatService],
})
export class ChatModule {}
