import { Injectable, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy {
    private readonly client: Redis;

    constructor() {
        this.client = new Redis({
            host: process.env.REDIS_HOST || 'localhost',
            port: parseInt(process.env.REDIS_PORT, 10) || 6379,
            password: process.env.REDIS_PASSWORD || undefined,
        });

        this.client.on('connect', () => {
            console.log('Redis conectado exitosamente.');
        });

        this.client.on('error', (error) => {
            console.error('Error en Redis:', error);
        });
    }

    async get(key: string): Promise<string | null> {
        return this.client.get(key);
    }

    async set(key: string, value: any, ttl?: number): Promise<void> {
        if (ttl) {
            await this.client.set(key, JSON.stringify(value), 'EX', ttl);
        } else {
            await this.client.set(key, JSON.stringify(value));
        }
    }

    async delete(key: string): Promise<void> {
        await this.client.del(key);
    }

    async exists(key: string): Promise<boolean> {
        const result = await this.client.exists(key);
        return result > 0;
    }

    onModuleDestroy() {
        this.client.quit();
    }
}
