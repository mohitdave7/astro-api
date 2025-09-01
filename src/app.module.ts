import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PostsModule } from './posts/posts.module';
import { UsersModule } from './users/users.module';
import { RashisController } from './rashis/rashis.controller';
import { HoroscopeController } from './horoscope/horoscope.controller';

@Module({
  imports: [PostsModule, UsersModule],
  controllers: [AppController, RashisController, HoroscopeController],
  providers: [AppService],
})
export class AppModule {}
