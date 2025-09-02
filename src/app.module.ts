import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApplicationsModule } from './applications/applications.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => {
        const url = cfg.get<string>('DATABASE_URL');
        if (url) {
          return {
            type: 'postgres',
            url,
            autoLoadEntities: true,
            synchronize: true,
            ssl: { rejectUnauthorized: false }, 
          };
        }
        return {
          type: 'postgres',
          host: cfg.get<string>('DB_HOST', '127.0.0.1'),
          port: parseInt(cfg.get<string>('DB_PORT', '5432'), 10),
          database: cfg.get<string>('DB_NAME'),
          username: cfg.get<string>('DB_USER'),
          password: cfg.get<string>('DB_PASS'),
          autoLoadEntities: true,
          synchronize: true,
        };
      },
    }),
    AuthModule,
    UsersModule,
    ApplicationsModule,
  ],
})
export class AppModule {}
