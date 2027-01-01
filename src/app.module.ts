import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { TemplatesModule } from './templates/templates.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [UsersModule, TemplatesModule, NotificationsModule],
  controllers: [],
})
export class AppModule { }
