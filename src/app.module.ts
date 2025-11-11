import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CardsModule } from './cards/cards.module';
import { UsersModule } from './users/users.module';
import { TrustGroupsModule } from './trust-groups/trust-groups.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5433,
      username: 'postgres',
      password: '12345',
      database: 'my_backend_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // solo en dev, genera tablas automáticamente
    }),
    CardsModule,
    UsersModule,
    TrustGroupsModule,
  ],
})   
export class AppModule {}
